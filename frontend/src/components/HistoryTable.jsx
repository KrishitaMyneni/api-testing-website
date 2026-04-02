import { useState, useEffect } from 'react';
import axios from 'axios';
import { format } from 'date-fns';
import { Clock, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import { cn } from '../utils';

export default function HistoryTable({ refreshTrigger }) {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchHistory = async () => {
    setLoading(true);
    try {
      const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
      const res = await axios.get(`${API_URL}/history`);
      setLogs(res.data.data);
    } catch (err) {
      console.error('Failed to load history', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, [refreshTrigger]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-48 bg-slate-100/30 rounded-xl border border-slate-200">
        <Loader2 className="animate-spin h-8 w-8 text-violet-500 drop-shadow-lg shadow-violet-500" />
      </div>
    );
  }

  if (logs.length === 0) {
    return (
      <div className="text-center py-16 text-slate-500 bg-slate-100/30 rounded-xl border border-dashed border-slate-300">
        <div className="inline-block p-4 rounded-full bg-slate-200/80 mb-4">
          <Clock className="w-8 h-8 text-slate-600" />
        </div>
        <p className="font-medium text-lg">No execution logs detected</p>
        <p className="text-sm mt-1">Submit your first payload to begin tracking history.</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto shadow-2xl ring-1 ring-slate-300/50 rounded-xl bg-slate-100/80 backdrop-blur-md">
      <table className="min-w-full divide-y divide-slate-300/80">
        <thead className="bg-slate-200/90">
          <tr>
            <th scope="col" className="py-4 pl-4 pr-3 text-left text-xs font-bold uppercase tracking-wider text-slate-600 sm:pl-6">Method</th>
            <th scope="col" className="px-3 py-4 text-left text-xs font-bold uppercase tracking-wider text-slate-600">Target URI</th>
            <th scope="col" className="px-3 py-4 text-left text-xs font-bold uppercase tracking-wider text-slate-600">Status</th>
            <th scope="col" className="px-3 py-4 text-left text-xs font-bold uppercase tracking-wider text-slate-600">Latency</th>
            <th scope="col" className="px-3 py-4 text-left text-xs font-bold uppercase tracking-wider text-slate-600">Timestamp</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-200/80">
          {logs.map((log) => {
            const isSuccess = log.statusCode >= 200 && log.statusCode < 300;
            const isSlow = log.responseTime > 1000;

            return (
              <tr key={log._id} className="hover:bg-violet-900/20 transition-colors duration-150 group">
                <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm sm:pl-6">
                  <span className={cn(
                    "px-2.5 py-1 inline-flex text-xs font-bold rounded-md shadow-sm",
                    log.method === 'GET' ? "bg-emerald-500/20 text-emerald-400" :
                    log.method === 'POST' ? "bg-violet-500/20 text-violet-400" :
                    log.method === 'PUT' ? "bg-amber-500/20 text-amber-400" :
                    log.method === 'DELETE' ? "bg-red-500/20 text-red-400" :
                    "bg-slate-300/50 text-slate-700"
                  )}>
                    {log.method}
                  </span>
                </td>
                <td className="whitespace-nowrap px-3 py-4 text-sm text-slate-700 font-mono group-hover:text-slate-900 transition-colors">
                  {log.url}
                </td>
                <td className="whitespace-nowrap px-3 py-4 text-sm font-semibold">
                  <span className={cn("inline-flex items-center gap-1.5", isSuccess ? "text-emerald-400" : "text-red-400")}>
                    {isSuccess ? <CheckCircle2 className="w-4 h-4"/> : <AlertCircle className="w-4 h-4"/>}
                    {log.statusCode}
                  </span>
                </td>
                <td className="whitespace-nowrap px-3 py-4 text-sm">
                  <span className={cn(
                    "inline-flex items-center gap-1.5 font-mono px-2 py-1 rounded-md",
                    isSlow ? "bg-amber-500/10 text-amber-500 border border-amber-500/20" : "text-slate-600 group-hover:text-violet-300"
                  )}>
                    <Clock className="w-3.5 h-3.5" />
                    {log.responseTime}ms
                  </span>
                </td>
                <td className="whitespace-nowrap px-3 py-4 text-sm text-slate-500/80 font-medium tracking-wide">
                  {log.createdAt ? format(new Date(log.createdAt), 'MMM d, yyyy · HH:mm:ss') : "N/A"}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
