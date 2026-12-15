# Ask Karmin

A portfolio chat that answers on the **visitor's own AI account**, built with
[TensorPass AI Connect](https://github.com/tensorpass/aiconnect). The site holds no
provider key and pays nothing per answer.

**Live:** https://ask-karmin.vercel.app

## How it works

- `index.html` — one script tag loads the AI Connect Web Components from jsDelivr.
  Two modules share the same MCP server and visitor account:
  `<aiconnect-search mcp="/api/mcp">` for short grounded answers, and
  `<aiconnect-chat variant="inline" mcp="/api/mcp">` for the full conversation.
- `api/mcp.mjs` — a stateless Streamable HTTP MCP server (one server and transport per
  request) exposing three read-only tools: `get_profile`, `search_projects`, `list_skills`.
- `lib/data.mjs` — the public portfolio facts behind those tools, plus the tool schemas.
  The system prompt tells the model to call a tool before answering and to state only
  facts the tools returned, so answers stay grounded.

The visitor connects their ChatGPT, Claude or Gemini account in AI Wallet; the wallet
sends each request to their provider and streams the answer back to the page. Tool calls
come back to `/api/mcp`, and the loop continues until the model answers in plain text.

## Verified

- Live page returns HTTP 200 and contains both AI Connect modules.
- Live `/api/mcp` answers `tools/list` with `get_profile`, `search_projects`
  and `list_skills`.
- Tool logic tests pass locally (`npm test`).
- The same three tools were exercised through a real model tool-calling loop:
  the model called `search_projects` and `get_profile`, then answered from the
  returned facts. The visitor AI Wallet connect flow itself still needs a
  browser with AI Wallet installed to test end to end.

## Run it

```bash
npm install
npm test          # tool logic tests
npx vercel dev    # page + /api/mcp locally
```

## Why

Built while applying to TensorPass, after their email suggested standing out with a
project that uses AI Connect. Companion contributions:
[issue #580](https://github.com/tensorpass/aiconnect/issues/580) /
[PR #581](https://github.com/tensorpass/aiconnect/pull/581) and
[issue #582](https://github.com/tensorpass/aiconnect/issues/582) /
[PR #583](https://github.com/tensorpass/aiconnect/pull/583).
