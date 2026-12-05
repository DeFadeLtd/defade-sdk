# Contributing to the DEFADE SDK

Thanks for helping. This repository holds the official JavaScript and
TypeScript client for the [DEFADE API](https://defade.org/api-docs), and
`defade-mcp`, the stdio MCP server that connects local MCP clients to the
hosted endpoint.

## What belongs here

- A bug in the client: a method that calls the wrong path, drops an option,
  types a response wrongly in `index.d.ts`, or hides a failure it should
  surface as a `DeFadeError`.
- A bug in `defade-mcp`: the server does not start, loses a message or
  mishandles a key.
- A method for an API endpoint the SDK does not wrap yet.

What a scan says about a token (a score, a module's finding) comes from the
API, not from this client. Email info@defade.org with the token's address
and chain, or open an issue here and it will be passed on.

## Reporting a bug

Open an issue with the SDK version (`npm ls defade`), your Node version, the
call you made and what came back. Never paste an API key: keys start with
`df_`, and one posted in an issue is public.

A security problem is not an issue: see [SECURITY.md](SECURITY.md).

## Making a change

1. Fork the repository and branch from `main`.
2. Keep the client thin. Responses are the API's JSON, unmodified, and the
   package has no dependencies; a change that adds one should say why.
3. Run the tests with `npm test` (Node 18 or later; CI runs Node 18, 20
   and 22).
4. Open a pull request that says what the change does and why.

## Releases

Maintainers release by tagging a version. The tag publishes a GitHub Release
and stages both npm packages, `defade` and `defade-mcp`, which go live once a
maintainer approves them on npm.
