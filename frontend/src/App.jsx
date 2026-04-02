import { useState } from 'react';
import APIForm from './components/APIForm';
import ResponsePanel from './components/ResponsePanel';
import HistoryTable from './components/HistoryTable';
import AnalyticsChart from './components/AnalyticsChart';

function App() {
  const [response, setResponse] = useState(null);
  const [loading, setLoading] = useState(false);
  const [refreshHistory, setRefreshHistory] = useState(0); 

  return (
    <div className="min-h-screen p-4 sm:p-8 max-w-7xl mx-auto space-y-8">
      <header className="mb-10 text-center pt-4">
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900">
          Advanced API Testing
        </h1>
        <p className="mt-3 text-slate-600 max-w-2xl mx-auto">
          Send requests, monitor payload latency, and visualize performance trends.
        </p>
      </header>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <section className="glass-panel p-6">
          <h2 className="text-lg font-semibold mb-5 text-slate-900 flex items-center gap-2">
            New Request
          </h2>
          <APIForm 
            setResponse={setResponse} 
            setLoading={setLoading}
            onSuccess={() => setRefreshHistory(prev => prev + 1)}
          />
        </section>

        <section className="glass-panel p-6">
          <h2 className="text-lg font-semibold mb-5 text-slate-900 flex items-center gap-2">
            Response Display
          </h2>
          <ResponsePanel response={response} loading={loading} />
        </section>
      </div>

      <section className="glass-panel p-6 mt-6">
        <h2 className="text-lg font-semibold mb-5 text-slate-900 flex items-center gap-2">
          Performance Trends
        </h2>
        <AnalyticsChart refreshTrigger={refreshHistory} />
      </section>

      <section className="glass-panel p-6 mt-6 mb-10">
        <h2 className="text-lg font-semibold mb-5 text-slate-900 flex items-center gap-2">
          Request History
        </h2>
        <HistoryTable refreshTrigger={refreshHistory} />
      </section>
    </div>
  );
}

export default App;
