/** Chain id accepted by every token endpoint. Omitted means "solana". */
export type Chain = 'solana' | 'ethereum' | 'base' | 'bsc' | 'robinhood' | 'arc' | 'hyperevm' | 'monad' | 'elysium' | 'ink' | (string & {});

export interface DeFadeOptions {
  /** DEFADE API key (df_…): https://defade.org/developers */
  apiKey: string;
  /** Override the API origin. Default: https://api.defade.org */
  baseUrl?: string;
  /** Per-request timeout in ms. Default 120000: full scans are not instant. */
  timeoutMs?: number;
  /** Injectable fetch implementation (testing). */
  fetch?: typeof fetch;
}

export interface TokenCallOptions {
  /** Target chain. Every plan on sale covers every chain. */
  chain?: Chain;
}

/** Candle size for tokenPrice(); it also sets how far back the window reaches. */
export type PriceTimeframe = '1m' | '5m' | '15m' | '30m' | '1H' | '4H' | '1D';

export interface TokenPriceOptions extends TokenCallOptions {
  /**
   * Candle size: 1m ≈ last 4 hours, 5m ≈ 20 hours, 15m ≈ 2.5 days (default),
   * 30m ≈ 5 days, 1H ≈ 10 days, 4H ≈ 40 days, 1D ≈ up to 365 days.
   * A token younger than the window returns candles from its first trade.
   */
  type?: PriceTimeframe;
}

export interface StressTestOptions extends TokenCallOptions {
  /** The buy to test, in US dollars: 1 to 10,000,000. Default 500. */
  size?: number;
}

/**
 * List for trending(). Every chain takes trending, new and gainers;
 * Solana also takes losers, traded (most volume) and viewed (most paid promotion on the market feed).
 */
export type TrendingCategory = 'trending' | 'new' | 'gainers' | 'losers' | 'traded' | 'viewed';

export interface TrendingOptions extends TokenCallOptions {
  /** Which list. Default: trending. */
  category?: TrendingCategory;
}

export interface WalletCallOptions {
  /** Whose record to read. Required for a 0x wallet: each EVM chain keeps its own. */
  chain?: Chain;
}

export declare class DeFadeError extends Error {
  name: 'DeFadeError';
  /** HTTP status, or 0 for network/timeout/client-side failures. */
  status: number;
  /** Parsed JSON error body when the API returned one. */
  body: unknown;
}

/**
 * Thin client for the DEFADE API. Responses are returned as parsed JSON
 * exactly as the API sends them; the API's own /v1 discovery document
 * (DeFade.discover()) is the source of truth for shapes and limits.
 */
export declare class DeFade {
  constructor(opts: DeFadeOptions);

  /** Raw GET against any /v1 path: escape hatch for endpoints newer than the SDK. */
  get(path: string, params?: Record<string, string | number | boolean | undefined>): Promise<any>;

  /**
   * Full token analysis. Returns a SAFETY score where 100 = clean.
   * Opposite direction from rugScore(). Do not mix the two scales.
   */
  analyze(mint: string, opts?: TokenCallOptions): Promise<any>;
  /** Rug pull probability 0-100 where HIGHER = MORE DANGEROUS. */
  rugScore(mint: string, opts?: TokenCallOptions): Promise<any>;

  /** Price, market data and OHLCV candles; `type: '1D'` returns up to a year of daily candles. */
  tokenPrice(mint: string, opts?: TokenPriceOptions): Promise<any>;
  holders(mint: string, opts?: TokenCallOptions): Promise<any>;
  liquidity(mint: string, opts?: TokenCallOptions): Promise<any>;
  socials(mint: string, opts?: TokenCallOptions): Promise<any>;

  whales(mint: string, opts?: TokenCallOptions): Promise<any>;
  bundles(mint: string, opts?: TokenCallOptions): Promise<any>;
  bundlesPro(mint: string, opts?: TokenCallOptions): Promise<any>;
  historicalBundles(mint: string, opts?: TokenCallOptions): Promise<any>;
  insiderNetwork(mint: string, opts?: TokenCallOptions): Promise<any>;
  smartMoney(mint: string, opts?: TokenCallOptions): Promise<any>;
  snipers(mint: string, opts?: TokenCallOptions): Promise<any>;
  devTracker(mint: string, opts?: TokenCallOptions): Promise<any>;
  copyTraders(mint: string, opts?: TokenCallOptions): Promise<any>;
  fundingOrigin(mint: string, opts?: TokenCallOptions): Promise<any>;
  fundingGraph(mint: string, opts?: TokenCallOptions): Promise<any>;
  sybilCluster(mint: string, opts?: TokenCallOptions): Promise<any>;
  feeFingerprint(mint: string, opts?: TokenCallOptions): Promise<any>;
  kol(mint: string, opts?: TokenCallOptions): Promise<any>;
  /** The token's deployer: its age, its earlier launches and how they ended. */
  deployerReputation(mint: string, opts?: TokenCallOptions): Promise<any>;
  /** Holders whose wallets were made shortly before or after the launch. */
  freshWallets(mint: string, opts?: TokenCallOptions): Promise<any>;

  /** How the insiders could exit: who holds what, and what a sale would do to the price. */
  exitPlaybook(mint: string, opts?: TokenCallOptions): Promise<any>;
  /** What the bundles and snipers paid, against today's market cap. */
  insiderPressure(mint: string, opts?: TokenCallOptions): Promise<any>;
  /** A buy of `size` dollars (default 500), sold after each insider group sells first. */
  stressTest(mint: string, opts?: StressTestOptions): Promise<any>;

  /** One wallet's record across every token DEFADE has scanned. Takes a wallet, never a token. */
  walletReputation(wallet: string, opts?: WalletCallOptions): Promise<any>;

  /** Shared holders across 2 or more tokens. */
  holderOverlap(mints: string[], opts?: TokenCallOptions): Promise<any>;
  /** Wallets that hold 2 or more of the tokens (2 to 3 addresses). */
  walletOverlap(mints: string[], opts?: TokenCallOptions): Promise<any>;
  /** Trending tokens, new launches or gainers on a chain. Market data only: no verdict. */
  trending(opts?: TrendingOptions): Promise<any>;
  /** Remaining units, rate limits and plan for this key. */
  usage(): Promise<any>;

  /** Live API self-description (endpoints, plans, chains, MCP). No key needed. */
  static discover(baseUrl?: string): Promise<any>;
}

export default DeFade;
