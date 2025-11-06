export function formatCurrency(amount: number, currency: string = 'GBP'): string {
  return new Intl.NumberFormat('en-GB', {
    style: 'currency',
    currency: currency,
  }).format(amount);
}

export function formatCurrencyShort(amount: number): string {
  if (amount >= 1000000) {
    return `£${(amount / 1000000).toFixed(1)}m`;
  }
  if (amount >= 1000) {
    return `£${(amount / 1000).toFixed(1)}k`;
  }
  return `£${amount}`;
}
