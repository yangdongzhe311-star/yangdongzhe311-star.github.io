
export interface MarketTicker {
  symbol: string;
  priceChange: string;
  priceChangePercent: string;
  weightedAvgPrice: string;
  lastPrice: string;
  lastQty: string;
  openPrice: string;
  highPrice: string;
  lowPrice: string;
  volume: string;
  quoteVolume: string; // Volume in USDT
  openTime: number;
  closeTime: number;
  firstId: number;
  lastId: number;
  count: number;
}

export interface EnhancedMarketData extends MarketTicker {
  fundingRate?: string; // Derived or fetched separately
  predictedTrend?: 'LONG' | 'SHORT' | 'NEUTRAL';
  riskScore?: number;
  priorityScore: number; // 1 to 5 stars
  hasSpot: boolean;
  hasAlpha: boolean;
  oiPileup: string[]; // [Resistance, Average, Support]
}

export enum AnalysisStatus {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  STREAMING = 'STREAMING',
  COMPLETE = 'COMPLETE',
  ERROR = 'ERROR'
}

export interface TradeSetup {
  direction: 'LONG' | 'SHORT';
  entryZone: string;
  stopLoss: string;
  takeProfit: string;
  leverage: number;
  riskRewardRatio: number;
}

export interface QuantAnalysisResult {
  whalePosition: string; // (1) 庄的仓位多空性质
  costDistribution: string; // (2) 庄的仓位减仓成本价分布
  whaleIntent: string; // (3) 庄的意图分析
  macroStrategy: string; // (4) 跟随的操作宏观策略
  tradeSetup: TradeSetup; // (5) & (6) 交易点位
  winRate: number; // New: Comprehensive Win Rate
  technicalReasoning: string; // 综合分析
  reflection: string; // (7) 复盘结果
  timestamp: number;
}
