import ctypes
import base64
import json
import os
import time


def memory():
    if os.name == "nt":
        from ctypes import wintypes
        class Counters(ctypes.Structure):
            _fields_ = [("cb", wintypes.DWORD), ("faults", wintypes.DWORD)] + [
                (name, ctypes.c_size_t) for name in (
                    "peak_ws", "ws", "peak_paged", "paged", "peak_nonpaged",
                    "nonpaged", "pagefile", "peak_pagefile", "private"
                )
            ]
        counters = Counters()
        counters.cb = ctypes.sizeof(counters)
        ctypes.windll.psapi.GetProcessMemoryInfo(
            ctypes.c_void_p(ctypes.windll.kernel32.GetCurrentProcess()),
            ctypes.byref(counters), counters.cb,
        )
        return {"working_mib": round(counters.ws / 2**20, 1),
                "peak_working_mib": round(counters.peak_ws / 2**20, 1),
                "peak_private_mib": round(counters.peak_pagefile / 2**20, 1)}
    import resource
    return {"peak_rss_mib": round(resource.getrusage(resource.RUSAGE_SELF).ru_maxrss / 1024, 1)}


def report(stage):
    print(json.dumps({"stage": stage, **memory()}), flush=True)


if __name__ == "__main__":
    report("initial")
    from fastapi.testclient import TestClient
    from main import app
    from core.config import PROXY_SHARED_SECRET
    report("imports")
    with TestClient(app) as client:
        report("startup")
        assert client.get("/health").status_code == 200
        headers = {"X-QE-Proxy-Secret": base64.urlsafe_b64encode(PROXY_SHARED_SECRET.encode("utf-8")).decode("ascii").rstrip("=")}
        if PROXY_SHARED_SECRET:
            assert client.post("/api/chat", json={"message": "courses"}).status_code == 403
        for question in ("What courses do you offer?", "Tell me about Java full stack", "What tools are used for cybersecurity?"):
            result = client.post("/api/chat", headers=headers, json={"message": question})
            result.raise_for_status()
            assert result.json()["answer"]
        report("after_chat")
