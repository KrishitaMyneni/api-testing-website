import { useState, useEffect, useMemo } from 'react';
import axios from 'axios';
import { format } from 'date-fns';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, 
  Tooltip, Legend, ResponsiveContainer, ReferenceLine 
} from 'recharts';

// Electric neo-vibrant colors suitable for absolute dark mode charting
const COLORS = ['#38bdf8', '#fb7185', '#34d399', '#facc15', '#c084fc', '#f472b6'];

export default function AnalyticsChart({ refreshTrigger }) {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchHistory = async () => {
    try {
      const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
      const res = await axios.get(`${API_URL}/history`);
      setLogs(res.data.data);
    } catch (err) {
      console.error('Failed to load history for charts', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, [refreshTrigger]);

  const chartData = useMemo(() => {
    if (!logs || logs.length === 0) return { data: [], uniqueUrls: [], slowThreshold: 1000 };

    const sortedLogs = [...logs].reverse();
    const uniqueUrls = [...new Set(sortedLogs.map(log => log.url))];
    
    const dataPoints = sortedLogs.map((log) => {
      const point = {
        name: format(new Date(log.createdAt), 'HH:mm:ss'),
        timeLabel: format(new Date(log.createdAt), 'MMM d, HH:mm:ss')
      };
      point[log.url] = log.responseTime;
      return point;
    });

    return { data: dataPoints, uniqueUrls, slowThreshold: 1000 };
  }, [logs]);

  if (loading) {
    return <div className="h-72 flex justify-center items-center text-slate-500 bg-slate-900/30 rounded-xl border border-slate-800">Initializing vectors...</div>;
  }

  if (chartData.uniqueUrls.length === 0) {
    return <div className="h-72 flex justify-center items-center text-slate-500 bg-slate-900/30 rounded-xl border border-dashed border-slate-700">Awaiting telemetry data...</div>;
  }

  return (
    <div className="space-y-4">
      <div className="text-sm text-slate-400 mb-2 font-medium">
        Latency topology correlating execution timing overhead. <span className="text-red-400 font-semibold drop-shadow-[0_0_5px_rgba(248,113,113,0.8)]">1000ms Red Barrier</span> isolates slow payloads.
      </div>
      <div className="h-80 w-full bg-slate-950 p-4 border border-slate-700/60 rounded-xl shadow-inner relative">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData.data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.6} />
            <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#94a3b8' }} stroke="#475569" />
            <YAxis 
               tick={{ fontSize: 12, fill: '#94a3b8' }} 
               stroke="#475569"
            />
            <Tooltip 
              contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px', color: '#f8fafc', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.5)' }}
              itemStyle={{ fontWeight: 600 }}
              labelFormatter={(label, payload) => payload?.[0]?.payload?.timeLabel || label}
              formatter={(value) => [`${value} ms`, 'Time']}
            />
            <Legend wrapperStyle={{ fontSize: '13px', paddingTop: '15px', color: '#e2e8f0' }} />
            
            <ReferenceLine y={chartData.slowThreshold} stroke="#f87171" strokeDasharray="4 4" strokeWidth={2} />

            {chartData.uniqueUrls.map((url, index) => (
              <Line 
                key={url}
                type="monotone" 
                dataKey={url} 
                name={url}
                stroke={COLORS[index % COLORS.length]} 
                strokeWidth={3}
                dot={{ r: 4, strokeWidth: 2, fill: '#0f172a' }}
                activeDot={{ r: 7, strokeWidth: 0 }}
                connectNulls={true} 
              />
            ))}
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
