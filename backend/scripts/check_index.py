"""Compare the saved index against a freshly built reference on representative queries."""
from core.config import DATA_DIR, INDEX_DIR
from ingestion.indexer import build_chunks
from rag.retriever import Retriever

if __name__ == "__main__":
    reference = Retriever(build_chunks(DATA_DIR))
    loaded = Retriever.load(INDEX_DIR)
    assert reference.chunks == loaded.chunks
    questions = (
        "What courses do you offer?", "Tell me about Java full stack",
        "What tools are used for cybersecurity?", "Python course fees",
        "Who teaches software testing?", "What is the GenAI syllabus?",
        "What are the batch timings?", "How can I contact admissions?",
    )
    for question in questions:
        expected, actual = reference.search(question), loaded.search(question)
        assert [r[0]["id"] for r in expected] == [r[0]["id"] for r in actual], question
        assert all(abs(a[1] - b[1]) < 1e-5 for a, b in zip(expected, actual)), question
    print(f"Equivalent top results and scores for {len(questions)} queries")
