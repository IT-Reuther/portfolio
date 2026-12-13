# Portfolio – it-reuther.de

Start lokal:

    pnpm install && pnpm dev                # http://localhost:5173
    docker compose up --build               # Produktions-Image auf http://localhost:8080
    docker compose --profile dev up dev     # Hot Reload im Container

Texte stehen in `src/content.ts` (Platzhalter mit TODO).
Die CI baut bei jedem Push, auf `main` wird zusätzlich ein Image nach GHCR veröffentlicht.
