# Polymarket Groq Bot

Starter project structure for a prediction market bot that uses Groq for LLM-style analysis and Polymarket for market data.

Project layout (high level):

- src/services — API clients and external integrations
- src/agents — autonomous agents that find and analyze opportunities
- src/trading — trade execution, sizing, and portfolio management
- src/prompts — prompt text used when interacting with LLMs
- src/types — shared TypeScript types
- src/utils — helpers (logger, parser, rate limiter)
- config — settings and parameters

Getting started:

1. Copy `.env.example` to `.env` and fill in keys.
2. npm install
3. npm run dev

License: MIT
