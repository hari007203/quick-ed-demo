from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from core.config import ALLOWED_ORIGINS
from api.routes import router, get_retriever
from rag.retriever import embed_query

app = FastAPI(title="Quick Ed Solutions Chatbot API", docs_url=None, redoc_url=None, openapi_url=None)
app.add_middleware(CORSMiddleware, allow_origins=ALLOWED_ORIGINS, allow_methods=["POST", "GET"], allow_headers=["Content-Type"])
app.include_router(router, prefix="/api")


@app.on_event("startup")
def warm():
    get_retriever()
    embed_query("startup readiness")


@app.get("/health")
def health():
    return {"status": "ok", "chunks": len(get_retriever().chunks)}
