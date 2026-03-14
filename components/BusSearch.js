'use client';
import { useState } from 'react';
import { Search } from 'lucide-react';
import BusCard from './BusCard';

export default function BusSearch() {
  const [query, setQuery] = useState('');
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSearch = async (num) => {
    const q = num || query;
    if (!q.trim()) return;
    setLoading(true); setError(''); setResult(null);
    try {
      const res = await fetch(`/api/bus?number=${encodeURIComponent(q.trim())}`);
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setResult(data);
    } catch (e) { setError(e.message || 'Bus not found. Please check the bus number.'); }
    finally { setLoading(false); }
  };

  return (
    <div>
      <div className="page-header"><h2>Bus Number Search</h2><p>Enter a bus number to check its type and pass requirements</p></div>
      <div className="card">
        <div className="search-box">
          <div className="input-wrap">
            <Search size={18}/>
            <input type="text" placeholder="Enter bus number (e.g. 5, AC1, 21C)" value={query}
              onChange={e=>setQuery(e.target.value)} onKeyDown={e=>e.key==='Enter'&&handleSearch()} />
          </div>
          <button className="btn btn-primary" onClick={()=>handleSearch()}>Search</button>
        </div>
        <div style={{display:'flex',gap:8,flexWrap:'wrap',marginBottom:16,alignItems:'center'}}>
          <span style={{fontSize:'0.82rem',color:'#5a7a63',fontWeight:600}}>Try: </span>
          {['5','AC1','21C','15B','600A','47D'].map(n=>(
            <button key={n} className="btn btn-secondary" style={{padding:'4px 12px',fontSize:'0.8rem'}}
              onClick={()=>{setQuery(n);handleSearch(n);}}>Bus {n}</button>
          ))}
        </div>
        {loading && <div className="loading"><div className="spinner"/><p>Searching...</p></div>}
        {error && <div className="alert alert-error">{error}</div>}
        {result && (
          <div>
            <div className={`alert ${result.pass_required==='1000'?'alert-success':'alert-info'}`} style={{marginBottom:16}}>
              {result.pass_required==='1000' ? '✅ Your ₹1000 Pass is valid for this bus!' : '⚠️ This bus requires a ₹2000 Pass'}
            </div>
            <BusCard bus={result}/>
          </div>
        )}
      </div>
    </div>
  );
}
