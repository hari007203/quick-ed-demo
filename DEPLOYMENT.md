# Railway deployment

No deployment is performed by this repository. Review and approve the service settings and legal copy before deploying.

## Services

Create two services from this repository in the same Railway environment. Use the Dockerfile builder with the following root directories.

| Service | Root | Dockerfile | Healthcheck |
| --- | --- | --- | --- |
| frontend | `/` | `Dockerfile` | `/healthz` |
| backend | `/backend` | `Dockerfile` | `/health` |

Enable public HTTPS networking for **frontend** only. Keep backend private in the same environment. Set the backend healthcheck timeout high enough for its first index build. Railway supplies `PORT` to both services.

## Variables

Set these in Railway's Variables panel. Generate a random secret of at least 32 characters and use the same value on both services. Store it as a secret, never in source control.

Frontend

- `API_INTERNAL_URL` = `http://backend.railway.internal:<backend PORT>`. Use the actual private service name and port. Set backend `PORT` explicitly if needed.
- `PROXY_SHARED_SECRET` = shared secret.
- `PUBLIC_ORIGINS` = comma-separated exact HTTPS origins of the frontend, including any custom domain. No trailing slash.

Backend

- `PROXY_SHARED_SECRET` = same secret.
- `GROQ_API_KEY` = your Groq key, stored only on the backend. An empty key uses retrieval-only mode.
- `GROQ_MODEL` = an available Groq model ID. Default is `llama-3.1-8b-instant`.
- `DATA_DIR` = `QuickEd_Knowledge_Base`.
- `ALLOWED_ORIGINS` can remain empty for private proxy access.
- Optional `RATE_LIMIT_PER_MIN` (default 20), `TOP_K` and `MIN_SCORE`.

The browser calls `/api/chat` on the frontend. The Node server forwards requests to the private backend, adding the shared secret and client IP. Railway's private network encrypts service traffic. The backend checks the secret for chat requests. Rate limits are held in memory per backend replica, so use one replica until a shared rate limiter is configured. The frontend requires an exact HTTPS origin allowlist and refuses to start on Railway without it.

Railway provides the edge client IP in `X-Real-IP`. The frontend uses that header only on Railway. If deploying behind another proxy, configure trusted client IP handling for that platform before relying on per-client rate limits.

## Local checks

Run `npm ci`, `npm run build` and `npm start`. The local server defaults to the backend at `http://127.0.0.1:8000`. Start the backend from `backend` with its Python dependencies installed and `uvicorn main:app --host 127.0.0.1 --port 8000`. The first start may download the embedding model. Vite's development and preview servers also proxy `/api` to port 8000.

## Legal review

The legal pages describe the observed website flows and published support information. The company must confirm its actual data retention, service providers, applicable jurisdiction and contractual terms before publication. No retention period, refund entitlement or legal entity registration has been assumed.


## Railway static frontend assessment

Railway Websites can serve Vite's `dist` output at no static hosting charge, with
no running frontend container. Set the fallback file to `index.html` for the
legal routes. This mode cannot run `server.mjs`: the current browser calls
`/api/chat`, and the server must add the private proxy secret before forwarding
to the private backend. A static site alone cannot perform this operation.
Do not put the secret in a Vite variable or expose the private backend.

The current supported configuration therefore uses the Node frontend proxy and
the Python backend. A static frontend would require an independently managed
same-origin server-side proxy that preserves origin checks, request limits,
security headers and trusted client IP handling. That is an additional component
and does not eliminate the need for a running proxy. An alternative is a reviewed
single-service implementation that serves the frontend and enforces the same
protections inside the backend. It is not configured here.

Railway Free includes limited monthly compute credit and sleeping services.
Backend model memory, cold starts and usage can exceed the free allocation.
Confirm actual memory, startup time and costs in the intended environment.
No Railway services have been deployed or verified remotely.

For new services, configure root directories and healthchecks in the Railway
dashboard. Config as Code is deprecated for new services. The Dockerfiles
are detected at each service's root. Set the frontend start command to its
Dockerfile default and leave the backend start command at its Dockerfile default.
Verify the backend's private DNS name and `PORT` before enabling public traffic.

References: [Railway Websites](https://docs.railway.com/websites),
[Free plan](https://docs.railway.com/pricing/free-plan),
[Private networking](https://docs.railway.com/networking/private-networking),
[Build configuration](https://docs.railway.com/builds/build-configuration).
