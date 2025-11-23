import React from 'react';

export const RefreshIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
    <path d="M3 3v5h5" />
    <path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16" />
    <path d="M16 21h5v-5" />
  </svg>
);

export const SearchIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" />
  </svg>
);

export const TrendingUpIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
    <polyline points="17 6 23 6 23 12" />
  </svg>
);

export const TrendingDownIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="23 18 13.5 8.5 8.5 13.5 1 6" />
    <polyline points="17 18 23 18 23 12" />
  </svg>
);

export const StarIcon: React.FC<{ fill?: boolean, className?: string }> = ({ fill = false, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill={fill ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
  </svg>
);

export const CheckIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

export const BrainCircuitIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z" />
    <path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z" />
    <path d="M15 13a4.5 4.5 0 0 1-3-1.426A4.5 4.5 0 0 1 9 13" />
  </svg>
);

export const TRANSLATIONS = {
  en: {
    title: "QuantAlpha",
    subtitle: "Terminal",
    autoRefresh: "LIVE SYNC",
    refresh: "REFRESH",
    priority: "PRIORITY",
    activeMarkets: "Markets Online",
    topVolume: "Peak Volume",
    strategyFrame: "Strategy Window",
    loading: "INITIALIZING FEED...",
    symbol: "Asset",
    listing: "Markets",
    oiPileup: "OI Pileup",
    price: "Last Price",
    change: "24H Change",
    vol: "Volume (24H)",
    hl: "High / Low",
    action: "EXECUTE",
    analyze: "ANALYZE",
    searchPlaceholder: "SEARCH SYMBOL...",
    timeframe: "Timeframe",
    // Modal
    perpetual: "PERP",
    funding: "Funding",
    processing: "AWAITING QUANT ANALYSIS...",
    processingDetail: "Scanning Order Depth • Calculating Whale Delta • Verifying Volatility Indices",
    whalePosition: "1. Whale Positioning",
    costDistribution: "2. Cost Distribution",
    intentAnalysis: "3. Intent Analysis",
    macroStrategy: "4. Macro Strategy",
    alphaSetup: "Alpha Setup",
    entryZone: "Entry Zone",
    stopLoss: "Stop Loss (20-30%)",
    takeProfit: "Take Profit (>1.5R)",
    rrRatio: "R/R Ratio",
    winRate: "Win Rate",
    techReasoning: "Technical Logic",
    aiReflection: "AI Verification",
    close: "CLOSE",
    error: "Signal Lost. Re-attempting Analysis..."
  },
  zh: {
    title: "QuantAlpha",
    subtitle: "量化终端",
    autoRefresh: "实时同步",
    refresh: "立即刷新",
    priority: "操作评级",
    activeMarkets: "在线市场",
    topVolume: "成交榜首",
    strategyFrame: "策略周期",
    loading: "正在接入行情...",
    symbol: "标的",
    listing: "上线情况",
    oiPileup: "OI 堆积区",
    price: "最新价",
    change: "24h 涨跌",
    vol: "成交额",
    hl: "高 / 低",
    action: "操作",
    analyze: "量化分析",
    searchPlaceholder: "搜索币种...",
    timeframe: "时间级别",
    // Modal
    perpetual: "永续",
    funding: "费率",
    processing: "量化引擎计算中...",
    processingDetail: "正在扫描订单深度 • 计算庄家Delta值 • 验证波动率指数",
    whalePosition: "1. 庄家仓位性质",
    costDistribution: "2. 庄家持仓成本",
    intentAnalysis: "3. 庄家意图分析",
    macroStrategy: "4. 宏观操作策略",
    alphaSetup: "Alpha 交易计划",
    entryZone: "进场区间",
    stopLoss: "止损 (本金20-30%回撤)",
    takeProfit: "止盈 (>1.5倍盈亏比)",
    rrRatio: "盈亏比",
    winRate: "综合胜率",
    techReasoning: "技术面逻辑",
    aiReflection: "AI 复盘 (自检)",
    close: "关闭终端",
    error: "信号丢失，请重试。"
  }
};