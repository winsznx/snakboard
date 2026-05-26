export type StacksNetwork = "mainnet" | "testnet";

const HOSTS: Record<StacksNetwork, string> = {
  mainnet: "https://api.hiro.so",
  testnet: "https://api.testnet.hiro.so",
};

export async function fetchStxBalance(
  address: string,
  network: StacksNetwork = "mainnet",
): Promise<{ balance: bigint; locked: bigint }> {
  const res = await fetch(`${HOSTS[network]}/extended/v2/addresses/${address}/balances/stx`);
  if (!res.ok) throw new Error(`hiro v2 balances/stx ${res.status}`);
  const json = (await res.json()) as { balance?: string; locked?: string };
  return { balance: BigInt(json.balance ?? "0"), locked: BigInt(json.locked ?? "0") };
}

export function explorerContract(contractId: string, network: StacksNetwork = "mainnet"): string {
  return `https://explorer.hiro.so/txid/${contractId}?chain=${network}`;
}
