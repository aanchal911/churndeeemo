import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BarChart3, BrainCircuit, Users2, Database, Menu, X, 
  Sparkles, ShieldCheck, RefreshCcw, Landmark, HelpCircle, 
  TrendingUp, CircleDot, Activity, Flame, MessageSquare, Presentation
} from 'lucide-react';
import { 
  Domain, DOMAINS, DOMAIN_COLORS, ALL_DATASETS, Customer, RISK_COLORS 
} from './data';

// Import Tabs
import OverviewTab from './components/OverviewTab';
import PredictTab from './components/PredictTab';
import CustomerDetailTab from './components/CustomerDetailTab';
import InnovationsTab from './components/InnovationsTab';
import SegmentDriftTab from './components/SegmentDriftTab';
import BrandStrategyTab from './components/BrandStrategyTab';

type Page = 'Overview' | 'Predict' | 'CustomerDetail' | 'Innovations' | 'SegmentDrift' | 'BrandStrategy';

export default function App() {
  const [activeDomain, setActiveDomain] = useState<Domain>('Telecom');
  const [activePage, setActivePage] = useState<Page>('Overview');
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  // Active filtered dataset
  const customers = useMemo(() => {
    const rawList = ALL_DATASETS[activeDomain];
    if (!searchQuery.trim()) {
      return rawList;
    }
    const query = searchQuery.toLowerCase().trim();
    return rawList.filter(c => 
      c.id.toLowerCase().includes(query) || 
      c.name.toLowerCase().includes(query)
    );
  }, [activeDomain, searchQuery]);

  // Handle drill down from overview table straight into details view
  const handleAnalyzeCustomer = (customer: Customer) => {
    setSelectedCustomer(customer);
    setActivePage('CustomerDetail');
  };

  const handleClearSelectedCustomer = () => {
    setSelectedCustomer(null);
  };

  const activeColor = DOMAIN_COLORS[activeDomain];

  return (
    <div className="min-h-screen bg-[#0A1628] flex flex-col font-sans text-[#E0E0E0]">
      
      {/* Mobile Top Header (Fixed height, only visible on small screens) */}
      <header className="lg:hidden bg-[#070D16] border-b border-[#1A2E42] h-16 px-4 flex items-center justify-between sticky top-0 z-30 shadow-md">
        <div className="flex items-center gap-2">
          <span className="text-xl">🔥</span>
          <h1 className="text-lg font-black tracking-tight text-[#14A899] font-sans">
            ChurnSight
          </h1>
        </div>
        
        <button 
          onClick={() => setMobileSidebarOpen(!mobileSidebarOpen)}
          className="p-2 bg-[#1A2E42] text-[#8FA3B1] hover:text-white rounded-lg focus:outline-none border border-[#2A4A5A]"
        >
          {mobileSidebarOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </header>

      <div className="flex-1 flex flex-row relative">
        
        {/* Sidebar Panel (Desktop: Persistent; Mobile: Overlay Drawer) */}
        <aside className={`
          fixed lg:static top-16 lg:top-0 bottom-0 left-0 z-20
          w-64 bg-[#070D16] border-r border-[#1A2E42] p-5 flex flex-col justify-between
          transform transition-transform duration-300 ease-in-out
          ${mobileSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}>
          <div className="space-y-6">
            
            {/* Brand Logo (Only on Desktop sidebar) */}
            <div className="hidden lg:flex items-center gap-2 pb-2">
              <span className="text-2xl">🔥</span>
              <div>
                <h1 className="text-xl font-black tracking-tight text-[#14A899] leading-none">
                  ChurnSight
                </h1>
                <span className="text-[10px] text-[#8FA3B1] font-mono tracking-wider font-bold block mt-1.5 uppercase">
                  Multi-Domain Intelligence
                </span>
              </div>
            </div>

            <hr className="border-[#1A2E42] hidden lg:block" />

            {/* Page Navigation Menu */}
            <div className="space-y-2">
              <span className="text-[10px] font-bold text-[#8FA3B1] uppercase tracking-widest block px-1 mb-2">
                Navigate Intelligence
              </span>
              
              <button 
                onClick={() => { setActivePage('Overview'); setMobileSidebarOpen(false); }}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all text-left cursor-pointer ${
                  activePage === 'Overview' 
                    ? 'bg-[#1A2E42] text-[#14A899] border border-[#2A4A5A] shadow-md' 
                    : 'text-[#8FA3B1] hover:text-white hover:bg-[#1A2E42]/30'
                }`}
              >
                <BarChart3 size={15} />
                <span>📊 Overview Console</span>
              </button>

              <button 
                onClick={() => { setActivePage('Predict'); setMobileSidebarOpen(false); }}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all text-left cursor-pointer ${
                  activePage === 'Predict' 
                    ? 'bg-[#1A2E42] text-[#14A899] border border-[#2A4A5A] shadow-md' 
                    : 'text-[#8FA3B1] hover:text-white hover:bg-[#1A2E42]/30'
                }`}
              >
                <BrainCircuit size={15} />
                <span>🔮 Predict Batch CSV</span>
              </button>

              <button 
                onClick={() => { setActivePage('CustomerDetail'); setMobileSidebarOpen(false); }}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all text-left cursor-pointer ${
                  activePage === 'CustomerDetail' 
                    ? 'bg-[#1A2E42] text-[#14A899] border border-[#2A4A5A] shadow-md' 
                    : 'text-[#8FA3B1] hover:text-white hover:bg-[#1A2E42]/30'
                }`}
              >
                <Users2 size={15} />
                <span>👤 Customer Analysis</span>
              </button>

              <button 
                onClick={() => { setActivePage('Innovations'); setMobileSidebarOpen(false); }}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all text-left cursor-pointer ${
                  activePage === 'Innovations' 
                    ? 'bg-[#1A2E42] text-[#14A899] border border-[#2A4A5A] shadow-md' 
                    : 'text-[#8FA3B1] hover:text-white hover:bg-[#1A2E42]/30'
                }`}
              >
                <Sparkles size={15} />
                <span>💡 Innovations Hub</span>
              </button>

              <button 
                onClick={() => { setActivePage('BrandStrategy'); setMobileSidebarOpen(false); }}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all text-left cursor-pointer ${
                  activePage === 'BrandStrategy' 
                    ? 'bg-[#1A2E42] text-[#14A899] border border-[#2A4A5A] shadow-md' 
                    : 'text-[#8FA3B1] hover:text-white hover:bg-[#1A2E42]/30'
                }`}
              >
                <Presentation size={15} />
                <span>💼 Brand Retention Hub</span>
              </button>

              <button 
                onClick={() => { setActivePage('SegmentDrift'); setMobileSidebarOpen(false); }}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all text-left cursor-pointer ${
                  activePage === 'SegmentDrift' 
                    ? 'bg-[#1A2E42] text-[#14A899] border border-[#2A4A5A] shadow-md' 
                    : 'text-[#8FA3B1] hover:text-white hover:bg-[#1A2E42]/30'
                }`}
              >
                <TrendingUp size={15} />
                <span>📈 Segment Drift</span>
              </button>

            </div>

            <hr className="border-[#1A2E42]" />

            {/* Sidebar Search Input Section */}
            <div className="space-y-2">
              <div className="flex justify-between items-center px-1">
                <span className="text-[10px] font-bold text-[#8FA3B1] uppercase tracking-widest block">
                  Search Customers
                </span>
                {searchQuery && (
                  <span className="text-[9px] font-mono font-bold text-[#14A899]">
                    {customers.length} matched
                  </span>
                )}
              </div>
              <div className="relative">
                <input
                  type="text"
                  placeholder="Filter by ID or name..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-[#1A2E42] border border-[#2A4A5A] rounded-lg px-3 py-2 pl-8 pr-7 text-xs font-medium text-white outline-none shadow-inner focus:border-[#14A899] transition-all placeholder-[#8FA3B1]/50"
                />
                <span className="absolute left-2.5 top-2.5 text-[#8FA3B1]">
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </span>
                {searchQuery && (
                  <button 
                    onClick={() => setSearchQuery('')}
                    className="absolute right-2.5 top-2 hover:text-white text-[#8FA3B1] text-sm font-bold cursor-pointer"
                    title="Clear search"
                  >
                    ×
                  </button>
                )}
              </div>
              
              {/* Sidebar Quick Results dropdown list */}
              {searchQuery && (
                <div className="bg-[#070D16] border border-[#2A4A5A] rounded-lg max-h-44 overflow-y-auto divide-y divide-[#1A2E42]/50 shadow-2xl mt-1.5 scrollbar-thin">
                  {customers.length === 0 ? (
                    <div className="p-3 text-[10px] text-[#8FA3B1] text-center">
                      No matching customers found
                    </div>
                  ) : (
                    customers.slice(0, 5).map(c => (
                      <button
                        key={c.id}
                        onClick={() => {
                          handleAnalyzeCustomer(c);
                          setMobileSidebarOpen(false);
                        }}
                        className="w-full text-left p-2 hover:bg-[#1A2E42]/60 flex flex-col gap-0.5 transition cursor-pointer"
                      >
                        <div className="flex justify-between items-center w-full gap-1">
                          <span className="font-bold text-white text-[11px] truncate">{c.name}</span>
                          <span className="text-[9px] font-mono font-semibold text-[#14A899] shrink-0">{c.id}</span>
                        </div>
                        <div className="flex justify-between items-center w-full text-[9px] text-[#8FA3B1]">
                          <span>Risk: <strong style={{ color: RISK_COLORS[c.risk] }}>{c.risk}</strong></span>
                          <span>Score: {c.churn_score}%</span>
                        </div>
                      </button>
                    ))
                  )}
                  {customers.length > 5 && (
                    <div className="p-1.5 text-[8px] text-[#8FA3B1] text-center bg-[#1A2E42]/20 font-mono">
                      + {customers.length - 5} more results
                    </div>
                  )}
                </div>
              )}
            </div>

            <hr className="border-[#1A2E42]" />

            {/* Domain Context Selection */}
            <div className="space-y-2">
              <span className="text-[10px] font-bold text-[#8FA3B1] uppercase tracking-widest block px-1">
                Active Domain
              </span>
              <div className="relative">
                <select 
                  value={activeDomain}
                  onChange={(e) => {
                    setActiveDomain(e.target.value as Domain);
                    setSelectedCustomer(null); // Clear selected client to synch with new domain context
                  }}
                  className="w-full bg-[#1A2E42] border border-[#2A4A5A] rounded px-3 py-2 text-xs font-medium text-white outline-none shadow-inner cursor-pointer"
                >
                  {DOMAINS.map(d => (
                    <option key={d} value={d}>🏢 {d} Portfolio</option>
                  ))}
                </select>
              </div>
            </div>

          </div>

          {/* Database Server Status indicators */}
          <div className="space-y-2 pt-6 border-t border-[#1A2E42] text-[10px]">
            <span className="font-bold text-[#8FA3B1] uppercase tracking-widest block px-1">
              Data Pipeline Status
            </span>
            <div className="grid grid-cols-2 gap-2 text-[10px]">
              {DOMAINS.map(d => (
                <div key={d} className="flex items-center gap-1.5 p-1.5 bg-[#1A2E42] rounded border border-[#2A4A5A]/50">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#1D9E75] animate-pulse" />
                  <span className="text-[#E0E0E0] font-medium truncate">{d}</span>
                </div>
              ))}
            </div>
          </div>

        </aside>

        {/* Mobile drawer blur overlay */}
        {mobileSidebarOpen && (
          <div 
            onClick={() => setMobileSidebarOpen(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-10 lg:hidden"
          />
        )}

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto px-4 py-6 md:p-8 space-y-6">
          
          {/* Top Info Context Banner */}
          <section className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#1A2E42] pb-5">
            <div>
              <div className="flex items-center gap-3">
                <h2 className="text-2xl font-bold tracking-tight text-white">
                  {activePage === 'Overview' && `${activeDomain} Intelligence Dashboard`}
                  {activePage === 'Predict' && `${activeDomain} AI Prediction Console`}
                  {activePage === 'CustomerDetail' && `${activeDomain} Risk Profile Analyzer`}
                  {activePage === 'Innovations' && `${activeDomain} Innovations Hub`}
                  {activePage === 'BrandStrategy' && `${activeDomain} Enterprise Brand Hub`}
                  {activePage === 'SegmentDrift' && `${activeDomain} Segment Drift Console`}
                </h2>
                
                {/* Active Domain Indicator Badge */}
                <span 
                  className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold tracking-wider border transition-all"
                  style={{ 
                    color: activeColor, 
                    borderColor: `${activeColor}44`,
                    backgroundColor: `${activeColor}15`
                  }}
                >
                  {activeDomain.toUpperCase()} CONTEXT
                </span>
              </div>
              <p className="text-xs text-[#8FA3B1] mt-1.5">
                {activePage === 'Overview' && 'Comprehensive cross-product health, key risk alerts, and customer lists.'}
                {activePage === 'Predict' && 'Upload customer usage datasets for real-time churn predictions & annotations.'}
                {activePage === 'CustomerDetail' && 'Simulate, analyze, and map retention solutions for individual customer profiles.'}
                {activePage === 'Innovations' && 'Explore the theoretical mathematics, community PageRanks, and sequences.'}
                {activePage === 'BrandStrategy' && 'Interactive corporate pitch deck and myth-buster tools custom built for big brands.'}
                {activePage === 'SegmentDrift' && 'Evaluate customer state migration dynamics over time using Markov matrices.'}
              </p>
            </div>

            {/* Quick Refresh Status */}
            <div className="flex items-center gap-3 text-[11px]">
              <div className="flex items-center gap-1.5 bg-[#0D2A1A] text-[#1D9E75] px-3 py-1 rounded-full border border-[#1D9E75]/30">
                <span className="h-1.5 w-1.5 rounded-full bg-[#1D9E75] animate-pulse" />
                <span>System Healthy</span>
              </div>
              <div className="flex items-center gap-1.5 bg-[#1A2E42] text-[#E0E0E0] px-3 py-1 rounded-full border border-[#2A4A5A]/60">
                <span>Data updated: 2m ago</span>
              </div>
            </div>
          </section>

          {/* Active Tab View with Animation Transitions */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`${activePage}-${activeDomain}`}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
            >
              {activePage === 'Overview' && (
                <OverviewTab 
                  customers={customers} 
                  allDatasets={ALL_DATASETS}
                  activeDomain={activeDomain}
                  onAnalyzeCustomer={handleAnalyzeCustomer}
                />
              )}

              {activePage === 'Predict' && (
                <PredictTab activeDomain={activeDomain} />
              )}

              {activePage === 'CustomerDetail' && (
                <CustomerDetailTab 
                  activeDomain={activeDomain} 
                  selectedCustomer={selectedCustomer}
                  onClearSelectedCustomer={handleClearSelectedCustomer}
                />
              )}

              {activePage === 'Innovations' && (
                <InnovationsTab customers={customers} activeDomain={activeDomain} />
              )}

              {activePage === 'BrandStrategy' && (
                <BrandStrategyTab activeDomain={activeDomain} />
              )}

              {activePage === 'SegmentDrift' && (
                <SegmentDriftTab activeDomain={activeDomain} />
              )}
            </motion.div>
          </AnimatePresence>

        </main>

      </div>

      {/* Footer Branding */}
      <footer className="bg-[#0a1422]/60 border-t border-slate-800/80 py-4 px-6 text-center text-xs text-slate-500">
        <p>© 2026 ChurnSight — Enterprise Multi-Domain Churn Intelligence Dashboard. Powered by Deep Neural Networks & Markov Chain Formulations.</p>
      </footer>

    </div>
  );
}
