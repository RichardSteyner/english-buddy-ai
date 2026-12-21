# English Buddy AI

AI-powered conversational English tutor built with NestJS, TypeScript, and Node.js. The goal is to practice spoken English with speech recognition, intelligent feedback, voice synthesis, and interactive voice device integration.

## Technology stack

| Technology | Version |
| --- | --- |
| Node.js | 26.15.1 (LTS) |
| NestJS framework packages | 12.7.2 |
| Nest CLI | 12.0.15 |
| Nest schematics | 12.0.17 |
| Nest config | 12.1.1 |
| TypeScript | 6.x |
| Vitest | 5.1.2 |

Framework and tooling versions are pinned in `package.json`. Node.js is pinned in `.nvmrc`.

## Architecture

The application follows a modular monolith architecture with NestJS and the default Express adapter.

```text
src/
├── main.ts
├── app.module.ts
└── modules/
    ├── health/
    └── conversation/
        ├── controllers/
        ├── domain/
        ├── dto/
        ├── pipes/
        ├── repositories/
        └── services/
```

The Conversation module currently provides REST endpoints to create and manage conversations and store user messages. Its repository is an in-memory implementation behind an interface, so it can be replaced by a persistent implementation without changing the service or controller.

AI coaching, speech-to-text (STT), text-to-speech (TTS), WebSocket communication, and PostgreSQL persistence are planned; they are not part of this implementation yet.

## Requirements

- Node.js 26.15.1
- npm compatible with Node.js 26

Use a Node version manager such as nvm to install and select the version specified in `.nvmrc`.

## Getting started

```bash
nvm install
nvm use
npm install
cp .env.example .env
npm run start:dev
```

On Windows PowerShell, use `Copy-Item .env.example .env` instead of `cp`. If you use nvm-windows, install and select Node.js 26.15.1 with its equivalent commands.

The server listens on port 3000 by default. Set `PORT` in `.env` to change it.

Check the application health:

```bash
curl http://localhost:3000/health
```

Expected response:

```json
{ "status": "ok" }
```

## Conversation API

All endpoints are currently exposed under `/conversations`.

| Method | Endpoint | Description |
| --- | --- | --- |
| `POST` | `/conversations` | Create an active conversation |
| `GET` | `/conversations` | List conversations, most recently updated first |
| `GET` | `/conversations/:id` | Get conversation details |
| `POST` | `/conversations/:id/messages` | Store a user message |
| `GET` | `/conversations/:id/messages` | Get the conversation message history |
| `PATCH` | `/conversations/:id/close` | Close a conversation |

Conversation IDs are UUID v4 values.

### Example flow

Create a conversation:

```bash
curl -X POST http://localhost:3000/conversations
```

Send a user message using the ID returned by the previous request:

```bash
curl -X POST http://localhost:3000/conversations/CONVERSATION_ID/messages \
  -H "Content-Type: application/json" \
  -d '{"content":"Hello! I want to practice my English."}'
```

Get the message history:

```bash
curl http://localhost:3000/conversations/CONVERSATION_ID/messages
```

Close the conversation:

```bash
curl -X PATCH http://localhost:3000/conversations/CONVERSATION_ID/close
```

### Validation and behavior

- Message content must be a non-empty string after trimming.
- Messages are limited to 4,000 characters.
- Only active conversations accept new messages.
- Attempting to add a message to a closed conversation returns `409 Conflict`.
- Unknown conversation IDs return `404 Not Found`.
- Invalid UUID values and invalid message bodies return `400 Bad Request`.
- Closing an already closed conversation is idempotent.

The message endpoint currently stores messages with the `USER` role. It does not generate an assistant reply yet; that behavior will be added with the English Coach and LLM integrations.

**Important:** conversations and messages are stored in memory and are lost when the application restarts. PostgreSQL persistence will be introduced in a later phase.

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

1. Implement the English Coach module and define its conversational behavior.
2. Integrate the selected LLM provider behind an interface.
3. Add speech-to-text, text-to-speech, and real-time audio communication.
4. Replace the in-memory repository with PostgreSQL persistence.
5. Integrate the M5Stack voice device.
