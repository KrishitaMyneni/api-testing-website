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
      <div className="flex justify-center items-center h-48 bg-slate-50/50 rounded-xl border border-slate-100">
        <Loader2 className="animate-spin h-6 w-6 text-slate-400" />
      </div>
    );
  }

  if (logs.length === 0) {
    return (
      <div className="text-center py-12 text-slate-500">
        <p className="font-medium">No activity yet</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead className="bg-slate-50/50 text-slate-500 border-y border-slate-200 font-medium">
          <tr>
            <th className="px-5 py-3 font-medium">Method</th>
            <th className="px-5 py-3 font-medium">Endpoint</th>
            <th className="px-5 py-3 font-medium">Status</th>
            <th className="px-5 py-3 font-medium">Latency</th>
            <th className="px-5 py-3 font-medium">Timestamp</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 text-slate-600">
          {logs.map((log) => {
            const isSuccess = log.statusCode >= 200 && log.statusCode < 300;
            return (
              <tr key={log._id} className="hover:bg-slate-50/50 transition-colors">
                <td className="px-5 py-3">
                  <span className={cn(
                    "text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wide",
                    log.method === 'GET' ? "bg-sky-100 text-sky-700" :
                    log.method === 'POST' ? "bg-emerald-100 text-emerald-700" :
                    log.method === 'PUT' ? "bg-amber-100 text-amber-700" :
                    log.method === 'DELETE' ? "bg-red-100 text-red-700" :
                    "bg-slate-100 text-slate-700"
                  )}>
                    {log.method}
                  </span>
                </td>
                <td className="px-5 py-3 font-mono text-xs">{log.url}</td>
                <td className="px-5 py-3">
                  <div className="flex items-center gap-1.5 font-mono text-xs">
                    <div className={cn("w-1.5 h-1.5 rounded-full", isSuccess ? "bg-emerald-500" : "bg-red-500")} />
                    {log.statusCode}
                  </div>
                </td>
                <td className="px-5 py-3 font-mono text-xs text-slate-500">
                  {log.responseTime} <span className="text-slate-400">ms</span>
                </td>
                <td className="px-5 py-3 text-xs text-slate-400">
                  {log.createdAt ? format(new Date(log.createdAt), 'MMM d, HH:mm:ss') : "N/A"}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
