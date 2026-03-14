'use client';
import { useState, useEffect } from 'react';
import { MapPin, ArrowRight, Navigation } from 'lucide-react';
import BusCard from './BusCard';

const QUICK = [
  ['Chennai Central','Tambaram'],['Koyambedu','Adyar'],
  ['T. Nagar','Sholinganallur'],['Anna Nagar','Velachery'],
];

export default function RouteSearch() {
  const [source, setSource] = useState('');
  const [destination, setDestination] = useState('');
  const [results, setResults] = useState(null);
  const [stops, setStops] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(()=>{ fetch('/api/stops').then(r=>r.json()).then(setStops).catch(()=>{}); },[]);

  const handleSearch = async (s, d) => {
    const src = s||source, dst = d||destination;
    if (!src.trim()||!dst.trim()){setError('Please enter both source and destination');return;}
    setLoading(true); setError(''); setResults(null);
    try {
      const res = await fetch(`/api/route-search?source=${encodeURIComponent(src)}&destination=${encodeURIComponent(dst)}`);
      setResults(await res.json());
    } catch(e){setError('Search failed.');}
    finally{setLoading(false);}
  };

  return (
    <div>
      <div className="page-header"><h2>Route Search</h2><p>Find buses between two locations in Chennai</p></div>
      <div className="card">
        <div className="search-box">
          <div className="input-wrap">
            <MapPin size={18}/>
            <input type="text" placeholder="Source (e.g. Koyambedu)" value={source}
              onChange={e=>setSource(e.target.value)} list="stops-list"/>
          </div>
          <ArrowRight size={20} style={{color:'#5a7a63',flexShrink:0,marginTop:13}}/>
          <div className="input-wrap">
            <Navigation size={18}/>
            <input type="text" placeholder="Destination (e.g. Adyar)" value={destination}
              onChange={e=>setDestination(e.target.value)} list="stops-list"
              onKeyDown={e=>e.key==='Enter'&&handleSearch()}/>
          </div>
          <button className="btn btn-primary" onClick={()=>handleSearch()}>Find Buses</button>
        </div>
        <datalist id="stops-list">{stops.map(s=><option key={s.id} value={s.name}/>)}</datalist>
        <div style={{display:'flex',gap:8,flexWrap:'wrap',marginBottom:16,alignItems:'center'}}>
          <span style={{fontSize:'0.82rem',color:'#5a7a63',fontWeight:600}}>Quick: </span>
          {QUICK.map(([s,d],i)=>(
            <button key={i} className="btn btn-secondary" style={{padding:'4px 12px',fontSize:'0.78rem'}}
              onClick={()=>{setSource(s);setDestination(d);handleSearch(s,d);}}>
              {s} → {d}
            </button>
          ))}
        </div>
        {loading && <div className="loading"><div className="spinner"/><p>Searching routes...</p></div>}
        {error && <div className="alert alert-error">{error}</div>}
        {results && (
          <div>
            <div className="alert alert-info" style={{marginBottom:16}}>
              Found <strong>{results.count}</strong> bus{results.count!==1?'es':''} for this route
            </div>
            {results.buses.length===0
              ? <div className="empty-state"><Navigation size={48}/><h3>No direct buses found</h3><p>Try different stop names or check spelling</p></div>
              : results.buses.map(b=><BusCard key={b.id} bus={b}/>)
            }
          </div>
        )}
      </div>
    </div>
  );
}
