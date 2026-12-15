"""Rebuild the trusted search index after changing knowledge files."""
from core.config import INDEX_DIR, DATA_DIR
from ingestion.indexer import build_chunks
from rag.retriever import Retriever
from rag.index_store import save_index

if __name__ == "__main__":
    retriever = Retriever(build_chunks(DATA_DIR))
    save_index(retriever, INDEX_DIR)
    print(f"Indexed {len(retriever.chunks)} chunks into {INDEX_DIR}")
