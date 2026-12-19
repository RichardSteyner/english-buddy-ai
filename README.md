# English Buddy AI

AI-powered conversational English tutor built with NestJS, TypeScript, and Node.js. The goal is to practice spoken English with speech recognition, intelligent feedback, voice synthesis, and interactive voice device integration.

## Architecture

A modular monolith with NestJS and the default Express adapter. The initial implementation provides a health endpoint; speech and AI integrations are planned, not yet implemented.

```text
src/
├── main.ts
├── app.module.ts
└── modules/
    └── health/
        ├── health.module.ts
        ├── health.controller.ts
        └── health.controller.spec.ts
```

Planned modules: speech-to-text (STT), English coaching (LLM), text-to-speech (TTS), conversation management, and persistence (PostgreSQL with Prisma). Keep provider-specific implementations behind interfaces as integrations are added. A browser client and later an M5Stack voice device can consume the API.

## Requirements

- Node.js 22 (see `.nvmrc`)
- npm

## Getting started

```bash
npm install
cp .env.example .env
npm run start:dev
```

On Windows PowerShell, use `Copy-Item .env.example .env` instead of `cp`.

The server listens on port 3000 by default. Set `PORT` in `.env` to change it.

```bash
curl http://localhost:3000/health
```

Expected response: `{"status":"ok"}`.

## Commands

| Command | Description |
| --- | --- |
| `npm run start:dev` | Development server with watch mode |
| `npm run build` | Compile TypeScript |
| `npm run start:prod` | Run compiled application |
| `npm test` | Run unit tests |
| `npm run test:watch` | Watch unit tests |
| `npm run test:cov` | Generate coverage |

## Configuration

Copy `.env.example` to `.env`. Never commit credentials or API keys. Environment files are ignored except for the example. Provider credentials and database configuration will be added when those integrations are implemented.

## Next steps

1. Add conversation and provider interfaces.
2. Integrate speech recognition, coaching and voice synthesis.
3. Build a browser-based voice prototype.
4. Add PostgreSQL persistence and a voice-device client.
