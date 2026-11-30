const SIGNED_INTEGER = /^[+-]?\d+$/

export function parseTreasuryAmount(raw) {
  const normalized = String(raw ?? '')
    .replace(/−/g, '-')
    .replace(/\s+/g, '')

  if (!SIGNED_INTEGER.test(normalized)) return null

  const amount = Number(normalized)
  if (!Number.isSafeInteger(amount) || amount === 0) return null

  return amount
}
