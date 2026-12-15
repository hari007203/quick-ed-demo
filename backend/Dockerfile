FROM python:3.12-slim
WORKDIR /app
ENV PYTHONUNBUFFERED=1 PYTHONDONTWRITEBYTECODE=1 FASTEMBED_CACHE_PATH=/app/model-cache
COPY requirements.txt ./
RUN pip install --no-cache-dir -r requirements.txt
COPY . .
RUN python -c "from rag.retriever import get_model; get_model()" && useradd --create-home appuser && chown -R appuser:appuser /app
USER appuser
CMD ["sh", "-c", "exec uvicorn main:app --host :: --port ${PORT:-8000}"]
