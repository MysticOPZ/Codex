# Tactical Breach Web

Original tactical multiplayer FPS web project scaffold with strict TypeScript, server-authoritative networking, and modular systems for movement, combat, operators, and destruction.

## Monorepo layout

- `client`: Vite + Three.js + Zustand front-end engine shell.
- `server`: Express + Socket.io authoritative match server.
- `shared`: Shared config and protocol-safe types.

## Quick start

1. Install deps: `npm install`
2. Start development: `npm run dev`
3. Typecheck all packages: `npm run typecheck`

## Key implementation principles

- Modular architecture (`core`, `gameplay`, `multiplayer`, `ui`, `maps`).
- Config-driven values from environment and JSON-like config objects.
- Server-authoritative gameplay decisions and packet validation.
- Strict TypeScript across all packages.
