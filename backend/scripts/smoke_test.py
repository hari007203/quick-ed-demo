import json
import base64
import os
import subprocess
import sys
import time
import urllib.error
import urllib.request
from concurrent.futures import ThreadPoolExecutor

from scripts.profile_memory import report


def request(path, payload=None, secret=None):
    headers = {"Content-Type": "application/json"}
    if secret:
        headers["X-QE-Proxy-Secret"] = base64.urlsafe_b64encode(secret.encode("utf-8")).decode("ascii").rstrip("=")
    req = urllib.request.Request("http://127.0.0.1:8295" + path,
                                 data=json.dumps(payload).encode() if payload else None,
                                 headers=headers)
    with urllib.request.urlopen(req, timeout=65) as response:
        return json.load(response)


if __name__ == "__main__":
    secret = "local-test–secret-12345678901234567890"
    env = {**os.environ, "PROXY_SHARED_SECRET": secret}
    env.pop("GROQ_API_KEY", None)  # No external requests in the smoke test.
    server = subprocess.Popen([sys.executable, "-m", "uvicorn", "main:app",
                               "--host", "127.0.0.1", "--port", "8295"], env=env)
    try:
        for _ in range(300):
            if server.poll() is not None:
                raise RuntimeError("Server exited during startup")
            try:
                health = request("/health")
                break
            except (OSError, urllib.error.URLError):
                time.sleep(0.2)
        else:
            raise RuntimeError("Startup timed out")
        assert health["status"] == "ok" and health["chunks"] > 0
        try:
            request("/api/chat", {"message": "courses"})
            raise AssertionError("Unauthenticated request accepted")
        except urllib.error.HTTPError as exc:
            assert exc.code == 403
        questions = ["What courses do you offer?", "Tell me about Java full stack",
                     "What tools are used for cybersecurity?", "What is the Python syllabus?"]
        def chat(question):
            response = request("/api/chat", {"message": question, "history": []}, secret)
            assert response["answer"] and isinstance(response["sources"], list)
        with ThreadPoolExecutor(max_workers=4) as pool:
            list(pool.map(chat, questions))
        print(f"HTTP smoke passed: {health['chunks']} chunks, auth and 4 concurrent chats")
    finally:
        server.terminate()
        server.wait(timeout=15)
