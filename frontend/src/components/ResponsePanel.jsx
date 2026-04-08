import { Clock, CheckCircle2, XCircle, TerminalSquare, Copy, ShieldAlert, Cpu } from 'lucide-react';
import { cn } from '../utils';

export default function ResponsePanel({ response, loading }) {
  if (loading) {
    return (
      <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm min-h-[400px] flex items-center justify-center">
        <div className="flex flex-col items-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-r-2 border-slate-900 mb-4"></div>
          <p className="text-sm font-medium text-slate-500">Processing request...</p>
        </div>
      </div>
    );
  }

  if (!response && !loading) {
    return null;
  }

  const isError = response?.error;
  const statusCode = response?.statusCode || (isError ? 500 : 200);
  const responseTime = response?.responseTime || 0;
  const responseData = response?.responseData || (isError ? { error: response.message } : {});
  
  const isSuccess = statusCode >= 200 && statusCode < 300;
  const size = JSON.stringify(responseData).length;

  return (
    <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm">
      <div className="flex items-center justify-between mb-8 border-b border-slate-100 pb-6">
        <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Response details</h2>
        <button className="text-xs font-mono font-semibold px-4 py-2 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors flex items-center gap-2 text-slate-600 bg-white">
          <Copy className="w-3.5 h-3.5" />
          Copy response
        </button>
      </div>

      {/* Badges */}
      <div className="flex gap-3 mb-8">
        <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-md text-xs font-mono text-slate-700">
          <div className={cn("w-2 h-2 rounded-full", isSuccess ? "bg-emerald-500" : "bg-red-500")}></div>
          {statusCode} {isSuccess ? 'OK' : 'Error'}
        </div>
        <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-md text-xs font-mono text-slate-700">
          {responseTime} ms
        </div>
        <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-md text-xs font-mono text-slate-700">
          {size} B
        </div>
        {!isSuccess && (
          <div className="flex items-center gap-2 bg-amber-50 border border-amber-200 px-3 py-1.5 rounded-md text-xs font-medium text-amber-700">
            <ShieldAlert className="w-3 h-3" /> Needs a check
          </div>
        )}
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-8 border-b border-slate-100 pb-px">
        {['Response', 'Issues', 'Diff', 'Timing', 'Diagnosis'].map((tab, i) => (
          <button key={tab} className={cn(
            "px-4 py-2 text-sm font-medium border-b-2 transition-colors",
            i === 0 ? "border-slate-900 text-slate-900" : "border-transparent text-slate-500 hover:text-slate-700"
          )}>
            {tab}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Col: Summary */}
        <div className="space-y-6">
          <h3 className="font-semibold text-sm text-slate-900">Response summary</h3>
          <div className="space-y-4 text-sm">
            <div className="grid grid-cols-2 gap-2 pb-3 border-b border-slate-100">
              <span className="text-slate-500">Status</span>
              <span className="font-mono">{statusCode}</span>
            </div>
            <div className="grid grid-cols-2 gap-2 pb-3 border-b border-slate-100">
              <span className="text-slate-500">Content Type</span>
              <span className="font-mono">application/json</span>
            </div>
            <div className="grid grid-cols-2 gap-2 pb-3 border-b border-slate-100">
              <span className="text-slate-500">Server</span>
              <span className="font-mono">Vercel</span>
            </div>
          </div>
        </div>

        {/* Right Col: Code Viewer */}
        <div className="lg:col-span-2">
          <div className="bg-[#020617] border border-slate-800 rounded-2xl overflow-hidden h-[400px] flex flex-col">
            <div className="bg-[#0f172a] px-4 py-2 border-b border-slate-800 flex justify-between items-center text-xs font-mono text-slate-400">
              <span>Payload</span>
              <span>JSON</span>
            </div>
            <div className="flex-1 p-4 overflow-auto custom-scrollbar">
              <pre className="text-sm font-mono text-slate-300 whitespace-pre-wrap break-all leading-relaxed">
                {JSON.stringify(responseData, null, 2)}
              </pre>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}
