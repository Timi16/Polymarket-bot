export interface Market {
  id: string;
  name: string;
  probability: number; // 0..1
  liquidity: number;
}
