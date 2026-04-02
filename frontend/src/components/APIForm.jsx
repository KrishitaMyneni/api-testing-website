import { useState } from 'react';
import axios from 'axios';
import { Send, Activity } from 'lucide-react';
import { cn } from '../utils';

export default function APIForm({ setResponse, setLoading, onSuccess }) {
  const [url, setUrl] = useState('');
  const [method, setMethod] = useState('GET');
  const [body, setBody] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!url) {
      setError('URL is required');
      return;
    }

    setLoading(true);
    try {
      const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
      const res = await axios.post(`${API_URL}/test-api`, {
        url,
        method,
        body
      });

      setResponse(res.data.data);
      if (onSuccess) onSuccess();
    } catch (err) {
      console.error(err);
      setError('Failed to query the proxy server. Ensure the backend is running.');
      setResponse({
        error: true,
        message: err.message,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {error && <div className="text-red-400 bg-red-950/40 p-3 rounded-lg text-sm font-medium border border-red-900/50">{error}</div>}
      
      <div className="flex flex-col sm:flex-row gap-5">
        <div className="sm:w-32 flex-shrink-0">
          <label className="block text-sm font-semibold text-slate-700 mb-1.5">Method</label>
          <select 
            value={method} 
            onChange={(e) => setMethod(e.target.value)}
            className="input-field cursor-pointer appearance-none"
          >
            <option value="GET">GET</option>
            <option value="POST">POST</option>
            <option value="PUT">PUT</option>
            <option value="DELETE">DELETE</option>
            <option value="PATCH">PATCH</option>
          </select>
        </div>
        
        <div className="flex-1 group">
          <label className="block text-sm font-semibold text-slate-700 mb-1.5 transition-colors group-focus-within:text-violet-400">Endpoint URL</label>
          <input 
            type="url" 
            placeholder="https://api.example.com/v1/users" 
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            className="input-field"
            required
          />
        </div>
      </div>

      <div className="group">
        <label className="block text-sm font-semibold text-slate-700 mb-1.5 flex justify-between items-center transition-colors group-focus-within:text-violet-400">
          <span>JSON Body</span>
          <span className="text-xs font-normal text-slate-500 bg-slate-200 px-2 py-0.5 rounded-full">Optional</span>
        </label>
        <textarea 
          rows={5} 
          placeholder='{&#10;  "key": "value"&#10;}'
          value={body}
          onChange={(e) => setBody(e.target.value)}
          className="input-field font-mono text-sm leading-relaxed bg-slate-950 text-emerald-400 border-slate-800 placeholder:text-slate-600 focus:ring-emerald-500 focus:border-emerald-500"
        />
      </div>

      <button type="submit" className="btn w-full flex justify-center items-center gap-2 mt-2">
        <Activity className="w-5 h-5 animate-pulse" />
        Execute Request
      </button>
    </form>
  );
}
