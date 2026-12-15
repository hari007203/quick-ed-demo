# Search index and memory

The API loads the checked-in search index and warms one CPU embedding model.
The Docker build rebuilds the index and caches the model in the image. Runtime
uses one worker, one ONNX thread and one concurrent embedding operation.
The index retains the original character, word and semantic ranking weights.

After changing knowledge files or EMBED_MODEL, run from `backend`:

```sh
python -m scripts.build_search_index
python -m scripts.check_index
python -m scripts.smoke_test
python -m scripts.profile_memory
```

Commit the generated `search-index` files with knowledge changes for local
runs. A stale index fails startup explicitly. For a custom model, ensure the
same model is available at build and runtime. Set `FASTEMBED_CACHE_PATH` to
a writable cache for local runs. Production requires the existing proxy
secret and Groq key as described in the deployment guide.

The smoke test starts a temporary localhost server on port 8295 and uses
retrieval-only responses. The profiler reports process memory, using peak
RSS on Linux and peak working set on Windows. Railway's container memory
includes other charges and must be checked on the actual service.
