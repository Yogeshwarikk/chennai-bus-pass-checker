'use client';
import { useState } from 'react';
import { CreditCard, CheckCircle, XCircle } from 'lucide-react';
import BusCard from './BusCard';

export default function PassChecker() {
  const [selected, setSelected] = useState(null);
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSelect = async (passType) => {
    setSelected(passType); setLoading(true); setResults(null);
    try {
      const res = await fetch(`/api/pass?type=${passType}`);
      setResults(await res.json());
    } catch(e){}
    finally{setLoading(false);}
  };

  return (
    <div>
      <div className="page-header"><h2>Pass Type Checker</h2><p>Select your pass to see which buses you can board</p></div>
      <div className="card" style={{marginBottom:24}}>
        <h3 style={{marginBottom:16,color:'#0f4f30',fontFamily:'Baloo 2,sans-serif'}}>Select Your Pass</h3>
        <div className="pass-grid">
          <div className={`pass-option ${selected==='1000'?'selected-1000':''}`} onClick={()=>handleSelect('1000')}>
            <CreditCard size={32} color={selected==='1000'?'#1a7a4a':'#5a7a63'} style={{margin:'0 auto 10px',display:'block'}}/>
            <div className="pass-amount">₹1000</div>
            <p>Monthly Ordinary Pass</p>
            <p style={{marginTop:6,fontSize:'0.78rem'}}>Valid for Ordinary, Express & some Deluxe buses</p>
          </div>
          <div className={`pass-option ${selected==='2000'?'selected-2000':''}`} onClick={()=>handleSelect('2000')}>
            <CreditCard size={32} color={selected==='2000'?'#b45309':'#5a7a63'} style={{margin:'0 auto 10px',display:'block'}}/>
            <div className="pass-amount">₹2000</div>
            <p>Monthly Premium Pass</p>
            <p style={{marginTop:6,fontSize:'0.78rem'}}>Valid for ALL buses including AC buses</p>
          </div>
        </div>
      </div>
      {selected && (
        <div className="card">
          <div style={{display:'flex',gap:16,marginBottom:20,flexWrap:'wrap'}}>
            <div style={{flex:1,background:selected==='1000'?'#d1fae5':'#fef3c7',borderRadius:12,padding:'14px 18px'}}>
              <div style={{display:'flex',alignItems:'center',gap:8,marginBottom:6}}>
                <CheckCircle size={18} color={selected==='1000'?'#065f46':'#92400e'}/>
                <strong style={{color:selected==='1000'?'#065f46':'#92400e'}}>Allowed Bus Types</strong>
              </div>
              <p style={{fontSize:'0.88rem',color:'#374151'}}>
                {selected==='1000'?'Ordinary, Mini Bus, Express, Deluxe (₹1000 marked)':'All types: Ordinary, Mini Bus, Express, Deluxe, AC'}
              </p>
            </div>
            <div style={{flex:1,background:'#fee2e2',borderRadius:12,padding:'14px 18px'}}>
              <div style={{display:'flex',alignItems:'center',gap:8,marginBottom:6}}>
                <XCircle size={18} color="#9f1239"/>
                <strong style={{color:'#9f1239'}}>Not Allowed</strong>
              </div>
              <p style={{fontSize:'0.88rem',color:'#374151'}}>
                {selected==='1000'?'AC buses and ₹2000 Deluxe routes':'None – your pass works everywhere!'}
              </p>
            </div>
          </div>
          {loading && <div className="loading"><div className="spinner"/><p>Loading buses...</p></div>}
          {results && (
            <div>
              <p style={{marginBottom:16,color:'#5a7a63',fontSize:'0.9rem'}}>
                Showing <strong>{results.count}</strong> buses available with your ₹{selected} pass
              </p>
              {results.buses.map(b=><BusCard key={b.id} bus={b}/>)}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
