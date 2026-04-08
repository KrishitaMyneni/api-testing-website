import { useState } from 'react';
import { 
  Bell, Command, LayoutDashboard, Send, Activity, BarChart2, 
  ChevronRight, ArrowRight
} from 'lucide-react';
import APIForm from './components/APIForm';
import ResponsePanel from './components/ResponsePanel';
import HistoryTable from './components/HistoryTable';
import AnalyticsChart from './components/AnalyticsChart';

function App() {
  const [response, setResponse] = useState(null);
  const [loading, setLoading] = useState(false);
  const [refreshHistory, setRefreshHistory] = useState(0); 
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden font-sans">
      {/* Sidebar */}
      <aside className="w-[280px] bg-[#020617] text-slate-300 flex flex-col flex-shrink-0">
        <div className="p-6">
          <div className="flex items-center gap-3 text-white mb-10 mt-2">
            <div className="bg-slate-800/80 p-2.5 rounded-lg border border-slate-700/50 shadow-sm">
              <Command className="w-5 h-5 text-slate-300" />
            </div>
            <div>
              <div className="font-semibold text-sm tracking-tight">CIS Hackathon</div>
              <div className="text-[9px] text-slate-500 font-medium tracking-[0.2em] uppercase mt-0.5">API Request Workspace</div>
            </div>
          </div>
          <nav className="space-y-1.5">
            <SidebarItem 
              icon={<Command className="w-4 h-4" />} 
              title="Overview" 
              subtitle="Project snapshot" 
              active={activeTab === 'overview'} 
              onClick={() => setActiveTab('overview')} 
            />
            <SidebarItem 
              icon={<Send className="w-4 h-4" />} 
              title="API Tester" 
              subtitle="Run requests" 
              active={activeTab === 'tester'} 
              onClick={() => setActiveTab('tester')} 
            />
            <SidebarItem 
              icon={<Activity className="w-4 h-4" />} 
              title="Response" 
              subtitle="Inspect responses" 
              active={activeTab === 'response'} 
              onClick={() => setActiveTab('response')} 
            />
            <SidebarItem 
              icon={<BarChart2 className="w-4 h-4" />} 
              title="Traffic" 
              subtitle="Recent activity" 
              active={activeTab === 'traffic'} 
              onClick={() => setActiveTab('traffic')} 
            />
          </nav>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-screen overflow-y-auto bg-slate-50 text-slate-900 pb-20">
        <header className="h-14 bg-transparent flex items-center justify-between px-6 sticky top-0 z-10 hidden sm:flex pt-4 mb-4">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-600 border border-slate-200/80 rounded-full px-4 py-1.5 bg-white shadow-sm shadow-slate-100">
            <Command className="w-4 h-4 text-slate-400" />
            CIS Hackathon
          </div>
          <button className="p-2 text-slate-500 hover:text-slate-800 rounded-full hover:bg-slate-100 transition-colors bg-white border border-slate-200/80 shadow-sm shadow-slate-100">
            <Bell className="w-4 h-4" />
          </button>
        </header>
        
        <div className="flex-1 px-8 lg:px-12 max-w-[1000px] mx-auto w-full space-y-16">
          
          {/* Hero Section */}
          <div className="bg-[#020617] rounded-3xl p-10 lg:p-14 text-white shadow-2xl shadow-slate-300 relative">
            <div className="absolute top-8 left-8 text-xs font-mono text-slate-400 border border-slate-700/50 rounded-full px-3 py-1 bg-slate-900/50 flex items-center gap-2">
              <Command className="w-3 h-3" /> API request workspace
            </div>
            <div className="mt-8">
              <h1 className="text-[40px] lg:text-[48px] font-bold tracking-tight leading-[1.1] mb-6 max-w-2xl bg-clip-text text-transparent bg-gradient-to-br from-white to-slate-400">
                Run requests, inspect responses, and keep the last few issues in one place.
              </h1>
              <p className="text-slate-400 text-lg max-w-2xl mb-10 leading-relaxed font-light">
                Send live requests, compare payloads, scan recent failures, and save the examples your team keeps coming back to.
              </p>
              <div className="flex items-center gap-4">
                <button className="bg-white text-slate-900 px-6 py-3 rounded-full text-sm font-semibold hover:bg-slate-100 transition-colors">
                  Try a request
                </button>
                <button className="bg-slate-900/40 backdrop-blur border border-slate-700 text-slate-200 px-6 py-3 rounded-full text-sm font-medium hover:bg-slate-800 transition-all flex items-center gap-2 group">
                  See latest response <ArrowRight className="w-4 h-4 text-slate-400 group-hover:translate-x-1 group-hover:text-slate-200 transition-all" />
                </button>
              </div>
            </div>
          </div>

          {/* Builder area */}
          <div>
            <h2 className="text-2xl font-bold text-slate-900 mb-6 tracking-tight">A request builder</h2>
            <div className="bg-[#020617] rounded-[24px] shadow-2xl shadow-slate-300 overflow-hidden border border-slate-800">
               <APIForm 
                setResponse={setResponse} 
                setLoading={setLoading}
                onSuccess={() => setRefreshHistory(prev => prev + 1)}
               />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-16">
             <div>
                <ResponsePanel response={response} loading={loading} />
             </div>
             
             <div>
                <div className="mb-6 flex justify-between items-baseline">
                  <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Traffic & Latency</h2>
                </div>
                <div className="space-y-8">
                  <div className="h-[250px] bg-white rounded-3xl p-6 border border-slate-200/60 shadow-sm">
                    <AnalyticsChart refreshTrigger={refreshHistory} />
                  </div>
                  <HistoryTable refreshTrigger={refreshHistory} />
                </div>
             </div>
          </div>

        </div>
      </main>
    </div>
  );
}

function SidebarItem({ icon, title, subtitle, active, onClick }) {
  return (
    <button 
      onClick={onClick}
      className={`w-full flex items-center gap-3.5 p-3 rounded-[16px] transition-all duration-200 text-left cursor-pointer group ${
        active 
          ? 'bg-[#0f172a] border border-slate-800 shadow-[0_2px_10px_rgba(0,0,0,0.2)]' 
          : 'hover:bg-[#0f172a]/50 border border-transparent'
      }`}
    >
      <div className={`p-2 rounded-[10px] transition-colors border ${
        active 
          ? 'bg-[#1e293b] text-slate-200 border-slate-700/50' 
          : 'bg-[#0b101e] text-slate-500 border-transparent group-hover:bg-[#1e293b] group-hover:text-slate-400'
      }`}>
        {icon}
      </div>
      <div className="flex-1">
        <div className={`font-semibold text-sm tracking-tight transition-colors ${active ? 'text-white' : 'text-slate-300'}`}>{title}</div>
        <div className={`text-[11px] mt-0.5 tracking-wide transition-colors ${active ? 'text-slate-400' : 'text-slate-500'}`}>{subtitle}</div>
      </div>
      {active && <div className="w-1.5 h-1.5 rounded-full bg-sky-400 shadow-[0_0_8px_rgba(56,189,248,1)] mr-1"></div>}
    </button>
  );
}

export default App;
