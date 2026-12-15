import hashlib
import json
from pathlib import Path

from core.config import DATA_DIR, EMBED_MODEL


def fingerprint():
    digest = hashlib.sha256()
    digest.update(EMBED_MODEL.encode())
    for path in sorted(DATA_DIR.iterdir()):
        if path.suffix.lower() in {".xlsx", ".pdf"}:
            digest.update(path.name.encode())
            digest.update(hashlib.sha256(path.read_bytes()).digest())
    return digest.hexdigest()


def save_index(retriever, directory):
    import numpy as np
    from scipy.sparse import save_npz

    directory = Path(directory)
    directory.mkdir(parents=True, exist_ok=True)
    (directory / "chunks.json").write_text(json.dumps(retriever.chunks, ensure_ascii=False), encoding="utf-8")
    for name in ("char", "word"):
        vectorizer = getattr(retriever, name)
        (directory / f"{name}-vocab.json").write_text(json.dumps(vectorizer.vocabulary_), encoding="utf-8")
        np.save(directory / f"{name}-idf.npy", vectorizer.idf_, allow_pickle=False)
    save_npz(directory / "char.npz", retriever.Xc)
    save_npz(directory / "word.npz", retriever.Xw)
    np.save(directory / "dense.npy", retriever.D, allow_pickle=False)
    (directory / "manifest.json").write_text(json.dumps({"version": 1, "fingerprint": fingerprint()}), encoding="utf-8")


def load_index(directory):
    import numpy as np
    from scipy.sparse import load_npz
    from sklearn.feature_extraction.text import TfidfVectorizer

    directory = Path(directory)
    manifest = json.loads((directory / "manifest.json").read_text(encoding="utf-8"))
    if manifest != {"version": 1, "fingerprint": fingerprint()}:
        raise RuntimeError("Search index is stale. Run python -m scripts.build_search_index.")
    chunks = json.loads((directory / "chunks.json").read_text(encoding="utf-8"))
    vectors = []
    for name, options in (
        ("char", {"analyzer": "char_wb", "ngram_range": (3, 5)}),
        ("word", {"ngram_range": (1, 2), "stop_words": "english"}),
    ):
        vocab = json.loads((directory / f"{name}-vocab.json").read_text(encoding="utf-8"))
        vectorizer = TfidfVectorizer(vocabulary=vocab, sublinear_tf=True, **options)
        vectorizer.idf_ = np.load(directory / f"{name}-idf.npy", allow_pickle=False)
        vectors.append(vectorizer)
    dense = np.load(directory / "dense.npy", allow_pickle=False, mmap_mode="r")
    return (chunks, *vectors, load_npz(directory / "char.npz"), load_npz(directory / "word.npz"), dense)
