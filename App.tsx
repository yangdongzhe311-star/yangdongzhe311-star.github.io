import React, { useEffect, useState } from 'react';
import { fetchMarketData, fetchFundingRate } from './services/binanceService';
import { analyzeTokenWithGemini } from './services/geminiService';
import { EnhancedMarketData, QuantAnalysisResult, AnalysisStatus } from './types';
import { MarketTable } from './components/MarketTable';
import { AnalysisModal } from './components/AnalysisModal';
import { RefreshIcon, SearchIcon, TRANSLATIONS } from './constants';

const App: React.FC = () => {
  const [marketData, setMarketData] = useState<EnhancedMarketData[]>([]);
  const [loadingData, setLoadingData] = useState(true);
  const [secondsNextUpdate, setSecondsNextUpdate] = useState(60);
  const [language, setLanguage] = useState<'en' | 'zh'>('en');
  
  // New Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTimeframe, setSelectedTimeframe] = useState<'30m' | '60m' | '4h'>('4h');
  
  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 15;
  
  // Analysis State
  const [selectedTicker, setSelectedTicker] = useState<EnhancedMarketData | null>(null);
  const [analysisResult, setAnalysisResult] = useState<QuantAnalysisResult | null>(null);
  const [analysisStatus, setAnalysisStatus] = useState<AnalysisStatus>(AnalysisStatus.IDLE);
  const [currentFundingRate, setCurrentFundingRate] = useState<string>("0.0000");

  const t = TRANSLATIONS[language];

  const loadMarketData = async (isBackground = false) => {
    if (!isBackground) setLoadingData(true);
    try {
      const data = await fetchMarketData();
      // Store ALL data, sorted by priority
      setMarketData(data);
      setSecondsNextUpdate(60); // Reset timer after successful fetch
    } catch (e) {
      console.error(e);
    } finally {
      if (!isBackground) setLoadingData(false);
    }
  };

  useEffect(() => {
    loadMarketData();
    const timer = setInterval(() => {
      setSecondsNextUpdate(prev => {
        if (prev <= 1) {
          loadMarketData(true); 
          return 60;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleManualRefresh = () => {
    loadMarketData(false);
  };

  const handleAnalyze = async (ticker: EnhancedMarketData) => {
    setSelectedTicker(ticker);
    setAnalysisStatus(AnalysisStatus.STREAMING); 
    setAnalysisResult(null);

    const funding = await fetchFundingRate(ticker.symbol);
    setCurrentFundingRate(funding);

    // Pass selected timeframe to analysis
    await analyzeTokenWithGemini(
      ticker, 
      funding, 
      language,
      selectedTimeframe, 
      (partialData) => {
        setAnalysisResult(partialData);
      }
    );
    
    setAnalysisStatus(AnalysisStatus.COMPLETE);
  };

  const handleCloseModal = () => {
    setAnalysisStatus(AnalysisStatus.IDLE);
    setSelectedTicker(null);
  };

  // Filter Logic
  const filteredData = marketData.filter(item => 
    item.symbol.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Pagination Logic
  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const displayedData = filteredData.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // Reset page when search changes
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery]);

  const handlePageChange = (newPage: number) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setCurrentPage(newPage);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-bg-main text-text-primary selection:bg-tech-cyan/20 selection:text-tech-cyan">
      
      {/* Navbar */}
      <header className="glass sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            <div className="flex items-center gap-3">
              <div className="flex flex-col">
                <h1 className="text-2xl font-bold tracking-tight text-text-primary leading-none font-mono">{t.title}</h1>
                <span className="text-[10px] text-text-muted font-mono tracking-widest uppercase mt-1">{t.subtitle}</span>
              </div>
            </div>
            
            {/* Search Bar (Centered on md+) */}
            <div className="hidden md:flex items-center relative mx-6 flex-1 max-w-xs">
               <span className="absolute left-3 text-text-muted"><SearchIcon /></span>
               <input 
                 type="text" 
                 placeholder={t.searchPlaceholder}
                 value={searchQuery}
                 onChange={(e) => setSearchQuery(e.target.value)}
                 className="w-full bg-bg-hover/50 border border-bg-subtle rounded-full py-1.5 pl-10 pr-4 text-xs font-mono focus:outline-none focus:border-tech-cyan focus:ring-1 focus:ring-tech-cyan transition-all"
               />
            </div>
            
            <div className="flex items-center gap-3 md:gap-4">
               {/* Countdown Timer */}
               <div className="hidden lg:flex items-center gap-3 text-[10px] font-mono text-text-secondary bg-bg-hover px-4 py-2 rounded-full border border-bg-subtle shadow-sm">
                 <div className={`w-2 h-2 rounded-full ${secondsNextUpdate < 55 ? 'animate-pulse bg-tech-cyan' : 'bg-stone-300'}`}></div>
                 <span className="font-semibold">{t.autoRefresh}</span>
                 <span className={`${secondsNextUpdate <= 10 ? 'text-trade-short' : 'text-tech-cyan'} w-6 text-right font-bold`}>{secondsNextUpdate}s</span>
               </div>

               {/* Language Selector */}
               <div className="relative">
                 <select 
                   value={language}
                   onChange={(e) => setLanguage(e.target.value as 'en' | 'zh')}
                   className="bg-bg-card text-[10px] font-bold text-text-secondary border border-bg-subtle rounded-lg px-3 py-2 outline-none focus:border-tech-cyan focus:ring-1 focus:ring-tech-cyan cursor-pointer hover:bg-bg-hover transition-colors appearance-none uppercase tracking-widest shadow-sm"
                 >
                   <option value="en">English</option>
                   <option value="zh">简体中文</option>
                 </select>
               </div>

               <button 
                onClick={handleManualRefresh}
                disabled={loadingData}
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-bg-card text-text-primary border border-bg-subtle hover:bg-bg-hover hover:shadow-md transition-all text-[10px] font-bold tracking-widest uppercase shadow-sm"
               >
                 <span className={`${loadingData ? 'animate-spin text-tech-purple' : 'text-text-muted'}`}><RefreshIcon /></span>
                 <span className="hidden sm:inline">{t.refresh}</span>
               </button>
            </div>
          </div>
          
          {/* Mobile Search Bar (Below header) */}
          <div className="md:hidden pb-4">
            <div className="relative">
               <span className="absolute left-3 top-2 text-text-muted"><SearchIcon /></span>
               <input 
                 type="text" 
                 placeholder={t.searchPlaceholder}
                 value={searchQuery}
                 onChange={(e) => setSearchQuery(e.target.value)}
                 className="w-full bg-bg-hover/50 border border-bg-subtle rounded-full py-2 pl-10 pr-4 text-sm font-mono focus:outline-none focus:border-tech-cyan"
               />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Stats & Timeframe Selector */}
        <div className="mb-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="glass-panel p-6 rounded-2xl">
             <div className="text-text-muted text-[10px] uppercase font-bold tracking-[0.2em] mb-2">{t.activeMarkets}</div>
             <div className="text-3xl font-mono text-text-primary font-light tracking-tighter">{marketData.length}</div>
          </div>
          <div className="glass-panel p-6 rounded-2xl">
             <div className="text-text-muted text-[10px] uppercase font-bold tracking-[0.2em] mb-2">{t.topVolume}</div>
             <div className="text-3xl font-mono text-tech-cyan font-medium truncate tracking-tighter">{marketData[0]?.symbol.replace('USDT', '') || '-'}</div>
          </div>
          <div className="glass-panel p-6 rounded-2xl flex flex-col justify-between">
             <div className="text-text-muted text-[10px] uppercase font-bold tracking-[0.2em] mb-2">{t.strategyFrame}</div>
             
             {/* Timeframe Selector Buttons */}
             <div className="flex gap-2 mt-1">
                {(['30m', '60m', '4h'] as const).map(tf => (
                  <button
                    key={tf}
                    onClick={() => setSelectedTimeframe(tf)}
                    className={`px-3 py-1 rounded-md text-xs font-mono font-bold border transition-all ${
                      selectedTimeframe === tf 
                        ? 'bg-tech-purple text-white border-tech-purple shadow-sm' 
                        : 'bg-bg-main text-text-secondary border-bg-subtle hover:border-tech-purple/50'
                    }`}
                  >
                    {tf}
                  </button>
                ))}
             </div>
          </div>
        </div>

        {/* List */}
        <div className="glass rounded-2xl overflow-hidden min-h-[600px] shadow-soft border border-white/40">
          {loadingData && marketData.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-96 text-text-muted space-y-4">
              <div className="w-12 h-12 border-4 border-bg-subtle border-t-tech-cyan rounded-full animate-spin"></div>
              <div className="text-xs font-mono uppercase tracking-widest animate-pulse font-semibold">{t.loading}</div>
            </div>
          ) : (
            <>
              {/* No Results State */}
              {displayedData.length === 0 && searchQuery && (
                <div className="flex justify-center items-center h-64 text-text-muted font-mono text-sm">
                  No assets found matching "{searchQuery}"
                </div>
              )}

              <MarketTable data={displayedData} onSelect={handleAnalyze} translations={t} />
              
              {/* Pagination Controls */}
              {displayedData.length > 0 && (
                <div className="px-6 py-4 bg-bg-card border-t border-bg-subtle flex justify-between items-center">
                   <div className="text-xs text-text-muted font-mono">
                      Showing {((currentPage - 1) * itemsPerPage) + 1} - {Math.min(currentPage * itemsPerPage, filteredData.length)} of {filteredData.length}
                   </div>
                   <div className="flex gap-2">
                      <button 
                        onClick={() => handlePageChange(currentPage - 1)} 
                        disabled={currentPage === 1}
                        className="px-3 py-1 text-xs border border-bg-subtle rounded hover:bg-bg-hover disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                      >
                        Prev
                      </button>
                      <span className="px-3 py-1 text-xs font-bold text-text-primary bg-bg-hover rounded border border-bg-subtle">
                         Page {currentPage} of {totalPages}
                      </span>
                      <button 
                        onClick={() => handlePageChange(currentPage + 1)} 
                        disabled={currentPage === totalPages}
                        className="px-3 py-1 text-xs border border-bg-subtle rounded hover:bg-bg-hover disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                      >
                        Next
                      </button>
                   </div>
                </div>
              )}
            </>
          )}
        </div>
      </main>

      {/* Modal */}
      <AnalysisModal 
        isOpen={analysisStatus !== AnalysisStatus.IDLE}
        onClose={handleCloseModal}
        ticker={selectedTicker}
        result={analysisResult}
        loading={analysisStatus === AnalysisStatus.STREAMING || analysisStatus === AnalysisStatus.LOADING}
        fundingRate={currentFundingRate}
        translations={t}
      />
    </div>
  );
};

export default App;