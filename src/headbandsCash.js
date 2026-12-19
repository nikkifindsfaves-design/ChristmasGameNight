export const HEADBANDS_ROUND_CASH = [
  { rounds: "1–2", amount: 500 },
  { rounds: "3–4", amount: 400 },
  { rounds: "5–6", amount: 300 },
  { rounds: "7–8", amount: 200 },
  { rounds: "9–10", amount: 100 },
];

export const HEADBANDS_MAX_ROUND = 10;

export function headbandsCashForRound(round) {
  const r = Math.max(1, Math.min(HEADBANDS_MAX_ROUND, Math.floor(round)));
  for (const row of HEADBANDS_ROUND_CASH) {
    const [lo, hi] = row.rounds.split(/[–-]/).map((n) => Number.parseInt(n.trim(), 10));
    if (r >= lo && r <= hi) return row.amount;
  }
  return 100;
}