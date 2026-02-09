
import React, { useState, useEffect } from 'react';
import { fetchUsdcReport } from './services/geminiService';
import { ApiResponse } from './types';
import { StatCard } from './components/StatCard';
import { SupplyChart } from './components/Charts';

const App: React.FC = () => {
  const [report, setReport] = useState<ApiResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const loadData = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchUsdcReport();
      setReport(data);
    } catch (err) {
      setError("获取最新 USDC 数据失败。请稍后重试。");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(value);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="text-center">
          <div className="inline-block w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mb-4"></div>
          <h2 className="text-xl font-semibold text-slate-700">正在分析 USDC 市场...</h2>
          <p className="text-slate-500 mt-2">获取实时数据和新闻</p>
        </div>
      </div>
    );
  }

  if (error || !report) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4">
        <div className="max-w-md w-full bg-white p-8 rounded-3xl shadow-xl text-center border border-red-100">
          <div className="w-16 h-16 bg-red-50 text-red-500 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path></svg>
          </div>
          <h2 className="text-2xl font-bold text-slate-800 mb-2">同步中断</h2>
          <p className="text-slate-600 mb-8">{error}</p>
          <button 
            onClick={loadData}
            className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl transition-colors shadow-lg shadow-blue-200"
          >
            重试获取数据
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-12">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white shadow-lg shadow-blue-200">
              <span className="font-bold text-lg">$</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-900 tracking-tight">USDC 发行量日报</h1>
              <p className="text-[10px] uppercase font-bold text-slate-400 tracking-widest">由 Gemini AI 驱动</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <span className="hidden md:block text-xs text-slate-500 font-medium">
              最后更新: <span className="text-slate-900">{report.data.lastUpdated}</span>
            </span>
            <button 
              onClick={loadData}
              className="p-2 hover:bg-slate-100 rounded-lg transition-colors text-slate-500"
              title="刷新数据"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path></svg>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Market Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard 
            title="总流通量" 
            value={formatCurrency(report.data.totalSupply)} 
            change={`${report.data.changePercentage}%`}
            isPositive={report.data.change24h >= 0}
            icon={<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>}
          />
          <StatCard 
            title="市场总市值" 
            value={formatCurrency(report.data.marketCap)} 
            icon={<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"></path></svg>}
          />
          <StatCard 
            title="24小时交易量" 
            value={formatCurrency(report.data.volume24h)} 
            icon={<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4"></path></svg>}
          />
          <StatCard 
            title="24小时净变动" 
            value={formatCurrency(report.data.change24h)} 
            isPositive={report.data.change24h >= 0}
            icon={<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path></svg>}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Chart Column */}
          <div className="lg:col-span-2 space-y-8">
            <SupplyChart data={report.data.historicalSupply} />
            
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
              <h2 className="text-2xl font-bold text-slate-800 mb-6 flex items-center gap-2">
                <span className="w-2 h-8 bg-blue-600 rounded-full"></span>
                市场深度洞察
              </h2>
              
              <div className="space-y-8">
                <section>
                  <h3 className="text-lg font-semibold text-blue-700 mb-3 flex items-center gap-2">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                    今日概览
                  </h3>
                  <p className="text-slate-600 leading-relaxed text-lg">
                    {report.insight.summary}
                  </p>
                </section>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6 border-t border-slate-50">
                   <section>
                    <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4">链上活动</h4>
                    <div className="space-y-4">
                      <div className="flex justify-between items-center bg-slate-50 p-4 rounded-xl">
                        <span className="text-slate-600 font-medium">24小时铸造</span>
                        <span className="text-green-600 font-bold mono">{formatCurrency(report.data.mintedLast24h)}</span>
                      </div>
                      <div className="flex justify-between items-center bg-slate-50 p-4 rounded-xl">
                        <span className="text-slate-600 font-medium">24小时销毁</span>
                        <span className="text-red-600 font-bold mono">{formatCurrency(report.data.burnedLast24h)}</span>
                      </div>
                    </div>
                  </section>
                  
                  <section>
                    <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4">市场背景</h4>
                    <p className="text-slate-600 leading-relaxed text-sm">
                      {report.insight.marketContext}
                    </p>
                  </section>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            <div className="bg-gradient-to-br from-blue-600 to-indigo-700 p-8 rounded-3xl text-white shadow-xl shadow-blue-100">
              <h3 className="text-xl font-bold mb-4">监管动态</h3>
              <p className="text-blue-100 text-sm leading-relaxed mb-6">
                {report.insight.regulatoryUpdates}
              </p>
              <div className="bg-white/10 p-4 rounded-xl border border-white/20 backdrop-blur-sm">
                <p className="text-xs font-semibold text-blue-200 uppercase mb-2">您知道吗？</p>
                <p className="text-xs text-blue-50">USDC 由现金和短期美国国债全额储备，确保 1:1 的恒定兑付能力。</p>
              </div>
            </div>

            <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
              <h3 className="text-lg font-bold text-slate-800 mb-4">数据来源</h3>
              <div className="space-y-3">
                {report.insight.sources.length > 0 ? (
                  report.insight.sources.map((source, idx) => (
                    <a 
                      key={idx}
                      href={source.uri} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-100 group"
                    >
                      <div className="w-8 h-8 bg-slate-100 rounded-lg flex items-center justify-center text-slate-400 group-hover:bg-blue-100 group-hover:text-blue-600">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path></svg>
                      </div>
                      <span className="text-xs font-medium text-slate-600 group-hover:text-slate-900 line-clamp-1">
                        {source.title}
                      </span>
                    </a>
                  ))
                ) : (
                  <p className="text-xs text-slate-400 italic">此报告段落没有直接链接的来源。</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>

      <footer className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-8 border-t border-slate-200">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-slate-400 text-sm">
          <p>© {new Date().getFullYear()} USDC 每日洞察。通过 Gemini 网络搜索技术获取数据。</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-slate-600 transition-colors">隐私政策</a>
            <a href="#" className="hover:text-slate-600 transition-colors">服务条款</a>
            <a href="https://www.circle.com/en/usdc" target="_blank" rel="noopener" className="hover:text-slate-600 transition-colors">Circle 官方网站</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
