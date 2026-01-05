// Calculate trade size

export function sizePosition(accountBalance: number, riskPercent: number): number {
  // TODO: implement position sizing logic
  return Math.max(1, Math.floor(accountBalance * (riskPercent / 100)));
}
