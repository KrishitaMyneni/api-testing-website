import { Clock, CheckCircle2, XCircle, TerminalSquare } from 'lucide-react';
import { cn } from '../utils';

export default function ResponsePanel({ response, loading }) {
  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-slate-400 h-full min-h-[350px] bg-slate-900/40 rounded-xl border border-slate-700/50">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-r-2 border-indigo-500 mb-5 relative">
          <div className="absolute inset-0 rounded-full blur-md bg-indigo-500/30"></div>
        </div>
        <p className="font-medium animate-pulse">Establishing connection...</p>
      </div>
    );
  }

  if (!response) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-slate-500 bg-slate-900/20 rounded-xl border border-dashed border-slate-700 h-full min-h-[350px] transition-all hover:border-slate-500">
        <TerminalSquare className="w-12 h-12 mb-4 text-slate-600" strokeWidth={1} />
        <p className="font-medium text-slate-400">Awaiting your command infrastructure</p>
      </div>
    );
  }

  if (response.error) {
     return (
        <div className="bg-red-950/40 border-l-4 border-red-500 text-red-200 p-5 rounded-r-xl shadow-lg shadow-red-900/20">
            <h3 className="font-bold mb-2 flex items-center gap-2 text-red-400">
              <XCircle className="w-5 h-5"/>
              Proxy Failure Details
            </h3>
            <p className="font-mono text-sm opacity-80">{response.message}</p>
        </div>
     );
  }

  const { statusCode, responseTime, responseData } = response;
  const isSuccess = statusCode >= 200 && statusCode < 300;
  const isSlow = responseTime > 1000;

  return (
    <div className="space-y-5 h-full flex flex-col min-h-[350px]">
      <div className="flex items-center gap-4 flex-wrap">
        <div className={cn(
          "px-4 py-1.5 rounded-full text-sm font-bold flex items-center gap-2 shadow-sm",
          isSuccess ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20" : "bg-red-500/10 text-red-400 border border-red-500/20"
        )}>
          {isSuccess ? <CheckCircle2 className="w-4 h-4" /> : <XCircle className="w-4 h-4" />}
          Status: {statusCode}
        </div>
        
        <div className={cn(
          "px-4 py-1.5 rounded-full text-sm font-bold flex items-center gap-2 shadow-sm transition-colors",
          isSlow ? "bg-amber-500/10 text-amber-400 border border-amber-500/20 animate-pulse" : "bg-blue-500/10 text-blue-400 border border-blue-500/20"
        )}>
          <Clock className="w-4 h-4" />
          {responseTime}ms
          {isSlow && <span className="ml-1.5 uppercase text-[10px] tracking-wider px-1.5 py-0.5 bg-amber-500/20 rounded">Slow Network</span>}
        </div>
      </div>

      <div className="flex-1 overflow-hidden flex flex-col mt-3 relative group">
        <div className="absolute inset-0 bg-slate-950 blur-sm -z-10 rounded-xl transition-opacity group-hover:opacity-80"></div>
        <div className="bg-slate-950/80 border border-slate-700/80 rounded-xl shadow-inner flex-1 overflow-auto p-5 custom-scrollbar">
          <pre className="text-sm font-mono text-emerald-400/90 whitespace-pre-wrap break-all">
            {responseData ? JSON.stringify(responseData, null, 2) : '// Null Object Reference'}
          </pre>
        </div>
      </div>
    </div>
  );
}
