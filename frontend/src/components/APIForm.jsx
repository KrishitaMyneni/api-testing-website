import { useState } from 'react';
import axios from 'axios';
import { Play } from 'lucide-react';
import { cn } from '../utils';

export default function APIForm({ setResponse, setLoading, onSuccess }) {
  const [url, setUrl] = useState('');
  const [method, setMethod] = useState('GET');
  const [body, setBody] = useState('');
  const [error, setError] = useState('');

  const methods = ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'];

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
      const payload = {
        url,
        method,
        body: body ? JSON.parse(body) : undefined
      };
      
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
    <form onSubmit={handleSubmit} className="p-6">
      {error && <div className="mb-4 text-red-400 bg-red-950/40 p-3 rounded-lg text-sm font-medium border border-red-900/50">{error}</div>}
      
      <div className="flex flex-col md:flex-row gap-4 items-center bg-[#0f172a] p-1.5 rounded-full border border-slate-800 mb-6 focus-within:border-slate-700 transition-colors shadow-inner">
        
        {/* Method Toggles */}
        <div className="flex gap-1 bg-[#090e17] p-1 rounded-full text-[11px] font-bold shrink-0 border border-slate-800/80">
          {methods.map(m => (
            <button
              key={m}
              type="button"
              onClick={() => setMethod(m)}
              className={cn(
                "px-3 py-1.5 rounded-full transition-all tracking-wide",
                method === m 
                  ? "bg-[#1e293b] text-white shadow-sm ring-1 ring-slate-600/50" 
                  : "text-slate-500 hover:text-slate-300"
              )}
            >
              {m}
            </button>
          ))}
        </div>
        
        {/* URL Input */}
        <input 
          type="url" 
          placeholder="https://jsonplaceholder.typicode.com/posts/1" 
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          className="flex-1 bg-transparent border-none text-white text-sm focus:ring-0 placeholder-slate-600 px-3 w-full h-10 outline-none font-mono"
          required
        />
        
        {/* Submit */}
        <button type="submit" className="bg-white text-slate-900 px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-slate-100 transition-colors shrink-0 flex items-center gap-2 shadow-sm mr-0.5">
          Send request
          <Play className="w-3.5 h-3.5 fill-current" />
        </button>
      </div>

      <div className="mt-4 pt-2">
        <label className="block text-sm font-medium text-slate-200 mb-2 px-1 flex justify-between items-center">
          Request body
        </label>
        <div className="relative">
          <textarea 
            rows={8} 
            placeholder='{&#10;  "message": "Send a structured payload"&#10;}'
            value={body}
            onChange={(e) => setBody(e.target.value)}
            className="w-full bg-[#0f172a] rounded-2xl font-mono text-sm leading-relaxed text-slate-300 border border-slate-800/80 placeholder:text-slate-600 focus:ring-1 focus:ring-slate-700/50 focus:border-slate-700/50 p-5 pt-10 transition-colors outline-none resize-y shadow-inner"
          />
          <div className="absolute top-4 left-5 text-xs text-slate-500 font-mono select-none">
            {'{'}
          </div>
        </div>
      </div>
    </form>
  );
}
