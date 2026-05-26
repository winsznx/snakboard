import {
  createPublicClient,
  createWalletClient,
  http,
  type Account,
  type Address,
  type Chain,
  type Hex,
  type PublicClient,
  type Transport,
  type WalletClient,
} from "viem";
import { celo, celoAlfajores } from "viem/chains";
import { privateKeyToAccount } from "viem/accounts";

export type ChainSelector = "mainnet" | "alfajores";

const CHAINS: Record<ChainSelector, Chain> = {
  mainnet: celo,
  alfajores: celoAlfajores,
};

const RPC: Record<ChainSelector, string> = {
  mainnet: "https://forno.celo.org",
  alfajores: "https://alfajores-forno.celo-testnet.org",
};

export type ClientOptions = { selector?: ChainSelector; rpcUrl?: string; retryCount?: number };

export function makePublicClient(opts: ClientOptions = {}): PublicClient {
  const sel = opts.selector ?? "mainnet";
  return createPublicClient({
    chain: CHAINS[sel],
    transport: http(opts.rpcUrl ?? RPC[sel], { retryCount: opts.retryCount ?? 4 }),
  });
}

export function makeWalletClient(
  privateKey: Hex,
  opts: ClientOptions = {},
): WalletClient<Transport, Chain, Account> {
  const sel = opts.selector ?? "mainnet";
  const account = privateKeyToAccount(privateKey);
  return createWalletClient({
    account,
    chain: CHAINS[sel],
    transport: http(opts.rpcUrl ?? RPC[sel], { retryCount: opts.retryCount ?? 4 }),
  });
}

export function deriveAddress(privateKey: Hex): Address {
  return privateKeyToAccount(privateKey).address;
}
