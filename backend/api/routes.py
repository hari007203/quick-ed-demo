import base64
import binascii
import re
import time
import hmac
from collections import defaultdict, deque
from functools import lru_cache
from typing import List
from fastapi import APIRouter, HTTPException, Request
from pydantic import BaseModel, Field
from core.config import INDEX_DIR, TOP_K, MIN_SCORE, RATE_LIMIT_PER_MIN, MAX_MESSAGE_CHARS, PROXY_SHARED_SECRET
from rag.retriever import Retriever
from rag.generator import generate, NOT_FOUND

TOPIC = re.compile(
    r"\b(fees?|cost|price|charges?|batch|timing|time|seats?|trainer|teach\w*|refund|cancel\w*|"
    r"placement|jobs?|projects?|demo|certificate|admission|attendance|location|contact|duration|syllabus|owner|"
    r"hostel|courses?|programs?|programmes?|training|curriculum)\b",
    re.I,
)
PRONOUN = re.compile(r"\b(it|its|that|this|them|those|there)\b", re.I)

router = APIRouter()
_hits = defaultdict(deque)


@lru_cache(maxsize=1)
def get_retriever():
    return Retriever.load(INDEX_DIR)


class Turn(BaseModel):
    role: str = Field(pattern="^(user|assistant)$")
    content: str = Field(max_length=2000)


class ChatIn(BaseModel):
    message: str = Field(min_length=1, max_length=MAX_MESSAGE_CHARS)
    history: List[Turn] = Field(default_factory=list, max_length=6)


def _limit(ip):
    if len(_hits) > 10000:
        cutoff = time.time() - 60
        for key, entries in list(_hits.items()):
            if not entries or entries[-1] < cutoff:
                _hits.pop(key, None)
    now, q = time.time(), _hits[ip]
    while q and now - q[0] > 60:
        q.popleft()
    if len(q) >= RATE_LIMIT_PER_MIN:
        raise HTTPException(429, "Too many requests. Please wait a minute.")
    q.append(now)


@router.post("/chat")
def chat(body: ChatIn, request: Request):
    if PROXY_SHARED_SECRET:
        supplied = request.headers.get("x-qe-proxy-secret", "")
        try:
            padding = "=" * (-len(supplied) % 4)
            supplied_bytes = base64.b64decode(supplied + padding, altchars=b"-_", validate=True)
        except (binascii.Error, ValueError):
            supplied_bytes = b""
        if not hmac.compare_digest(supplied_bytes, PROXY_SHARED_SECRET.encode("utf-8")):
            raise HTTPException(403, "Proxy authentication required.")
    client = request.headers.get("x-qe-client-ip") if PROXY_SHARED_SECRET else None
    _limit(client or (request.client.host if request.client else "x"))
    hist = [t.model_dump() for t in body.history]
    msg = body.message
    prev_user = [t["content"] for t in hist if t["role"] == "user"][-2:]
    # Only reword bare follow-ups; prefixing real questions buries the actual topic
    needs_context = len(msg.split()) < 5 and (PRONOUN.search(msg) or not TOPIC.search(msg))
    query = " ".join(prev_user + [msg]) if needs_context else msg
    hits = get_retriever().search(query, TOP_K)
    if not hits or max(h[2] for h in hits) < MIN_SCORE:
        return {"answer": NOT_FOUND, "sources": []}
    answer = generate(body.message, hist, hits)
    sources = sorted({h[0]["source"] for h in hits[:3]})
    return {"answer": answer, "sources": sources}
