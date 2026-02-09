
export interface UsdcData {
  totalSupply: number;
  change24h: number;
  changePercentage: number;
  marketCap: number;
  volume24h: number;
  lastUpdated: string;
  mintedLast24h: number;
  burnedLast24h: number;
  historicalSupply: { date: string; supply: number }[];
}

export interface Insight {
  summary: string;
  marketContext: string;
  regulatoryUpdates: string;
  sources: { title: string; uri: string }[];
}

export interface ApiResponse {
  data: UsdcData;
  insight: Insight;
}
