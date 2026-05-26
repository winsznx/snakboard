export const CELO_CHAIN_ID = 42220 as const;
export const STACKS_NETWORK_ID = "mainnet" as const;

export const CELO_ADDRESSES = {
  snak: "0x5f134731bd668071a0bcebfd9ddfd243f63ce424",
  cUSD: "0x765DE816845861e75A25fCA122bb6898B8B1282a",
} as const;

export const STACKS_DEPLOYER =
  "SP31DP8F8CF2GXSZBHHHK5J6Y061744E1TNFGYWYV" as const;

export const STACKS_CONTRACTS = {
  snak: `${STACKS_DEPLOYER}.snak` as const,
  snakBadges: `${STACKS_DEPLOYER}.snak-badges` as const,
  snakStrike: `${STACKS_DEPLOYER}.snak-strike` as const,
  stxFaucet: `${STACKS_DEPLOYER}.stx-faucet` as const,
} as const;
