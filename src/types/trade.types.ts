export interface TradeSignal {
  marketId: string;
  side: 'buy' | 'sell';
  size: number;
  confidence: number; // 0..1
}
