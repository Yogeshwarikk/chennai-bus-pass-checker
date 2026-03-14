'use client';
import { useState, useEffect } from 'react';
import { CheckCircle, AlertCircle, Zap } from 'lucide-react';

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  useEffect(() => { fetch('/api/stats').then(r=>r.json()).then(setStats).catch(()=>{}); }, []);

  return (
    <div>
      <div className="page-header">
        <h2>Chennai MTC Bus Pass Guide</h2>
        <p>215 real bus routes · 100 stops · Updated 2025 data</p>
      </div>

      {stats && (
        <>
          <div className="stats-grid">
            <div className="stat-card"><div className="stat-number">{stats.total_buses}</div><div className="stat-label">Bus Routes</div></div>
            <div className="stat-card"><div className="stat-number" style={{color:'#1a7a4a'}}>{stats.by_pass['1000']}</div><div className="stat-label">₹1000 Pass Valid</div></div>
            <div className="stat-card"><div className="stat-number" style={{color:'#b45309'}}>{stats.by_pass['2000']}</div><div className="stat-label">₹2000 Only</div></div>
            <div className="stat-card"><div className="stat-number" style={{color:'#1d4ed8'}}>{stats.by_type.ac}</div><div className="stat-label">AC Buses</div></div>
            <div className="stat-card"><div className="stat-number" style={{color:'#1d4ed8'}}>{stats.by_type.electric}</div><div className="stat-label">Electric Buses</div></div>
            <div className="stat-card"><div className="stat-number" style={{color:'#7c3aed'}}>{stats.total_stops}</div><div className="stat-label">Bus Stops</div></div>
          </div>

          <div className="card" style={{marginBottom:24,background:'linear-gradient(135deg,#1e3a8a,#1d4ed8)',color:'white',border:'none'}}>
            <div style={{display:'flex',alignItems:'center',gap:10,marginBottom:8}}>
              <Zap size={20} color="#fbbf24"/><strong style={{fontSize:'1rem'}}>New! Electric Bus Service (2025)</strong>
            </div>
            <p style={{fontSize:'0.88rem',opacity:0.9}}>
              MTC now operates <strong>{stats.by_type.electric} electric bus routes</strong> including 2B, 37, 46G, 57, 57X, 70V, 114, 164E, 170TX, C33, C64, T29C, and the AC570 corridor.
              Electric buses require the <strong>₹2000 pass</strong>.
            </p>
          </div>
        </>
      )}

      <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:20,marginBottom:24}}>
        <div className="card" style={{borderLeft:'5px solid #1a7a4a'}}>
          <h3 style={{fontFamily:'Baloo 2,sans-serif',color:'#0f4f30',fontSize:'1.1rem',marginBottom:12}}>₹1000 Monthly Pass</h3>
          <p style={{color:'#5a7a63',fontSize:'0.88rem',marginBottom:12}}>Ordinary, Express, Deluxe (non-AC), Mini Bus routes.</p>
          {['Ordinary Buses (White Board)','Express Buses (Green Board)','Deluxe Buses (Blue Board)','Mini Buses'].map(t=>(
            <div key={t} style={{display:'flex',alignItems:'center',gap:8,marginBottom:6}}>
              <CheckCircle size={14} color="#1a7a4a"/><span style={{fontSize:'0.85rem'}}>{t}</span>
            </div>
          ))}
          {['AC Buses','Electric Buses (E-Bus)'].map(t=>(
            <div key={t} style={{display:'flex',alignItems:'center',gap:8,marginBottom:4}}>
              <AlertCircle size={14} color="#dc2626"/><span style={{fontSize:'0.85rem',color:'#dc2626'}}>{t} — Not Valid</span>
            </div>
          ))}
        </div>
        <div className="card" style={{borderLeft:'5px solid #f59e0b'}}>
          <h3 style={{fontFamily:'Baloo 2,sans-serif',color:'#0f4f30',fontSize:'1.1rem',marginBottom:12}}>₹2000 Monthly Pass</h3>
          <p style={{color:'#5a7a63',fontSize:'0.88rem',marginBottom:12}}>Premium pass — valid on every single MTC bus route. Launched March 2025.</p>
          {['All Ordinary Buses','All Deluxe Buses','AC Buses','Express Buses','Mini Buses','Electric Buses (E-Bus)'].map(t=>(
            <div key={t} style={{display:'flex',alignItems:'center',gap:8,marginBottom:6}}>
              <CheckCircle size={14} color="#1a7a4a"/><span style={{fontSize:'0.85rem'}}>{t}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="card">
        <h3 style={{fontFamily:'Baloo 2,sans-serif',marginBottom:12,color:'#0f4f30'}}>Quick Reference</h3>
        <div className="table-wrap">
          <table>
            <thead><tr><th>Bus Type</th><th>Board Colour</th><th>Example Routes</th><th>₹1000</th><th>₹2000</th></tr></thead>
            <tbody>
              {[
                ['Ordinary','White Board','1, 5, 9, 11, 15, 23A, 102, 142','✅','✅'],
                ['Express','Green Board','5E, 9E, 102X, 104CX, 202X','✅','✅'],
                ['Deluxe','Blue Board','44D, 47D, 70D','✅','✅'],
                ['Mini Bus','Grey','M05, M9, M27, M70, S31','✅','✅'],
                ['Electric (E-Bus)','White/Blue','37, 57, 70V, 114, C33, C64','❌','✅'],
                ['AC Bus','White/Blue','AC21A–G, AC570, MAA2','❌','✅'],
              ].map(([type,board,ex,p1,p2])=>(
                <tr key={type}>
                  <td><strong>{type}</strong></td>
                  <td style={{fontSize:'0.82rem',color:'#5a7a63'}}>{board}</td>
                  <td style={{fontSize:'0.78rem',color:'#5a7a63'}}>{ex}</td>
                  <td>{p1}</td><td>{p2}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="card" style={{marginTop:20}}>
        <h3 style={{fontFamily:'Baloo 2,sans-serif',marginBottom:12,color:'#0f4f30'}}>Key Terminals & Hubs</h3>
        <div className="table-wrap">
          <table>
            <thead><tr><th>Terminal</th><th>Location</th><th>Major Routes</th></tr></thead>
            <tbody>
              {[
                ['Broadway','Central Chennai','1, 5, 9 (via), 11, 12, 18A, 44, 54, 102, 142, 150'],
                ['Koyambedu (CMBT)','West Chennai','2, 2C, 15, 51, 77, 102K, 153, 570, AC570'],
                ['T. Nagar','South Central','3, 7 (via), 13, 33, M27, S31'],
                ['Kilambakkam','South West','18A, 102 (all variants), 188, 202X'],
                ['High Court','Central','A1, A51'],
              ].map(([t,l,r])=>(
                <tr key={t}><td><strong>{t}</strong></td><td style={{fontSize:'0.82rem',color:'#5a7a63'}}>{l}</td><td style={{fontSize:'0.78rem',color:'#5a7a63'}}>{r}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
