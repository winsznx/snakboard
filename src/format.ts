import { formatUnits, parseUnits } from "viem";

const CUSD = 18;
const MICRO_STX = 6;

export function formatCusd(wei: bigint, maxDecimals = 2): string {
  const n = Number(formatUnits(wei, CUSD));
  if (!Number.isFinite(n)) return "0";
  return n.toLocaleString(undefined, {
    minimumFractionDigits: 0,
    maximumFractionDigits: maxDecimals,
  });
}

export function parseCusd(input: string): bigint {
  const cleaned = input.replace(/[\s,]/g, "");
  if (!cleaned || cleaned === "." || cleaned === "-") return 0n;
  try {
    return parseUnits(cleaned, CUSD);
  } catch {
    return 0n;
  }
}

export function formatStx(microStx: bigint, maxDecimals = 2): string {
  const n = Number(formatUnits(microStx, MICRO_STX));
  if (!Number.isFinite(n)) return "0";
  return n.toLocaleString(undefined, {
    minimumFractionDigits: 0,
    maximumFractionDigits: maxDecimals,
  });
}

export function shortAddress(address: string, head = 6, tail = 4): string {
  if (!address || address.length < head + tail + 1) return address;
  return `${address.slice(0, head)}…${address.slice(-tail)}`;
}
