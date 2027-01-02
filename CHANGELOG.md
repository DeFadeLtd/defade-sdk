# Changelog

Every release of `defade` and its `defade-mcp` alias, newest first. Both packages are published together, at the same version.

## 0.5.6 (2027-01-02)

- The README and the example write the client as `new DEFADE(...)`, as the API docs do. The package's main export is the same class, so code that names it `DeFade` keeps working. No code changed.
- The licence's years read 2026-2027.

## 0.5.5 (2026-12-30)

- Ink joins the chains: `{ chain: 'ink' }` on any token method. The client already passed any chain name through, so only the types and the README changed.

## 0.5.4 (2026-12-23)

- The README says which plans the MCP server takes a key on (Starter and up, and the free 7-day trial key; a Lite key bought since 9 December 2026 and a pay-as-you-go key work on the REST API only), that `rugScore` and `stressTest` cost 5 units, and that the API has a free trial key where it said a free tier. Its rug report link names the report, not an old count.
- The types' comments say that every plan on sale covers every chain, and what `trending()`'s `viewed` list is ordered by. No code changed.

## 0.5.3 (2026-12-06)

- The client trims a base URL's trailing slashes with a loop, not a regular expression that backtracks on a long run of slashes; the result is the same on every input.
- Six of the hosted MCP server's tool descriptions (`get_token_scan`, `get_holders`, `get_liquidity`, `get_lookalike_clusters`, `get_dev_tracker`, `get_wallet_reputation`) say what their address must be and which arguments do not exist, without repeating the input schema. As before, api.defade.org serves the descriptions, so every version of `defade-mcp` lists them.

## 0.5.2 (2026-12-05)

- Six of the hosted MCP server's tool descriptions go back to their 0.5.0 text (`get_token_scan`, `get_holders`, `get_whales`, `get_liquidity`, `get_funding_sources`, `get_lookalike_clusters`); the other seven keep the shorter 0.5.1 text. As before, api.defade.org serves the descriptions, so every version of `defade-mcp` lists them.

## 0.5.1 (2026-12-05)

- The hosted MCP server's tool descriptions are shorter: thirteen of the fifteen keep their facts (cache times, result states, which keys reach them, cost) and no longer repeat what the input schema says. The advice to ask which chain a bare 0x address is on moved to the server's instructions. As before, api.defade.org serves the descriptions, so every version of `defade-mcp` lists them.

## 0.5.0 (2026-12-05)

- The hosted MCP server lists 15 tools: `get_trending` and `get_token_price` left it. Their REST endpoints, and the SDK's `trending()` and `tokenPrice()`, are unchanged. As before, api.defade.org serves the tool list, so every version of `defade-mcp` lists the 15.

## 0.4.6 (2026-12-05)

- The hosted MCP server's `get_trending` says how each list is ordered and how long it is cached (3 minutes on Solana, 5 on an EVM chain), and its `viewed` category is described as the tokens with the most paid promotion on the market feed. `get_holders` says how long a holder answer is cached. As before, api.defade.org serves the descriptions, so every version of `defade-mcp` lists them.

## 0.4.5 (2026-12-05)

- The hosted MCP server lets the Pro connector key use `get_trending` and `get_wallet_reputation`; until now it refused that key on both. Through that key a trending list costs no scan, and a wallet's record costs one scan per wallet per day.
- Each tool's description says which keys reach it: of the connector's tools, the 7-day trial key reaches only the scan, the rug score, holders, price and trending, and an older Starter key is refused by the wallet reputation, funding sources and fee fingerprint tools.

## 0.4.4 (2026-12-05)

- The hosted MCP server's tool descriptions are clearer about their arguments. Each one now says where an argument's value comes from and which inputs the tool sets itself, and no longer repeats what the input schema already says. The holder and wallet-link tools now open with the question each one answers. As in 0.4.3, api.defade.org serves the descriptions, so every version of `defade-mcp` lists them.

## 0.4.3 (2026-12-05)

- This changelog.
- The hosted MCP server's tool descriptions now say which keys reach each tool, its rate limits by plan, how long an answer is kept and where an argument's value comes from. api.defade.org serves them, so every version of `defade-mcp` lists them.

## 0.4.2 (2026-12-05)

- `defade-mcp` writes a reply longer than 64 KB whole before it exits. A client that closed stdin straight after its requests got `tools/list` cut at 65,536 bytes.

## 0.4.1 (2026-12-05)

- The README says which MCP tools take arguments other than a token address: `get_trending`, `get_wallet_reputation` and `get_usage`.

## 0.4.0 (2026-12-05)

- Seven API endpoints the SDK lacked: `deployerReputation`, `freshWallets`, `exitPlaybook`, `insiderPressure`, `stressTest`, `walletReputation` and `walletOverlap`.
- `trending()` takes a `category`.

## 0.3.1 (2026-12-05)

- The name is spelled DEFADE everywhere a reader sees it.
- A contributing guide, a security policy, a code of conduct and issue forms.
- The release workflow refuses a tag that `package.json` does not name, and says why npm refused a stage.

## 0.3.0 (2026-09-10)

- `defade-mcp` is published as its own package, so the documented `npx -y defade-mcp` command resolves.

Earlier versions are listed on the [releases page](https://github.com/DeFadeLtd/defade-sdk/releases).
