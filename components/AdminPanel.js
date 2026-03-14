'use client';
import { useState, useEffect } from 'react';
import { Plus, Pencil, Trash2, X, Save } from 'lucide-react';

const EMPTY = { bus_number:'', bus_type:'ORDINARY', pass_required:'1000', source:'', destination:'', via:'', frequency:'' };

export default function AdminPanel() {
  const [buses, setBuses] = useState([]);
  const [stops, setStops] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(null);
  const [form, setForm] = useState(EMPTY);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState('');

  const load = async () => {
    setLoading(true);
    try {
      const [b,s] = await Promise.all([fetch('/api/buses').then(r=>r.json()), fetch('/api/stops').then(r=>r.json())]);
      setBuses(b); setStops(s);
    } catch(e){}
    finally{setLoading(false);}
  };

  useEffect(()=>{load();},[]);

  const handleSave = async () => {
    if (!form.bus_number){setMsg('Bus number is required');return;}
    setSaving(true); setMsg('');
    try {
      const url = modal==='add'?'/api/buses':`/api/buses/${form.id}`;
      const method = modal==='add'?'POST':'PUT';
      const res = await fetch(url,{method,headers:{'Content-Type':'application/json'},body:JSON.stringify(form)});
      if (!res.ok) throw new Error((await res.json()).error);
      setModal(null); await load();
    } catch(e){setMsg(e.message||'Save failed.');}
    finally{setSaving(false);}
  };

  const handleDelete = async (id, num) => {
    if (!confirm(`Delete Bus ${num}?`)) return;
    await fetch(`/api/buses/${id}`,{method:'DELETE'});
    await load();
  };

  const TYPE_BADGE = { ORDINARY:'badge-ordinary',DELUXE:'badge-deluxe',AC:'badge-ac',MINIBUS:'badge-minibus',EXPRESS:'badge-express' };

  return (
    <div>
      <div className="page-header"><h2>Admin Panel</h2><p>Manage bus data — add, edit, and remove bus records</p></div>
      <div className="card">
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:20}}>
          <h3 style={{fontFamily:'Baloo 2,sans-serif',color:'#0f4f30'}}>All Buses ({buses.length})</h3>
          <button className="btn btn-primary" onClick={()=>{setForm(EMPTY);setModal('add');setMsg('');}}>
            <Plus size={16}/> Add Bus
          </button>
        </div>
        {loading ? <div className="loading"><div className="spinner"/></div> : (
          <div className="table-wrap">
            <table>
              <thead><tr><th>Bus No.</th><th>Type</th><th>Pass</th><th>Source</th><th>Destination</th><th>Freq.</th><th>Actions</th></tr></thead>
              <tbody>
                {buses.map(b=>(
                  <tr key={b.id}>
                    <td><strong>{b.bus_number}</strong></td>
                    <td><span className={`badge ${TYPE_BADGE[b.bus_type]||'badge-ordinary'}`}>{b.bus_type_display}</span></td>
                    <td><span className={`pass-badge ${b.pass_required==='1000'?'pass-1000':'pass-2000'}`}>₹{b.pass_required}</span></td>
                    <td style={{fontSize:'0.82rem'}}>{b.source_name}</td>
                    <td style={{fontSize:'0.82rem'}}>{b.destination_name}</td>
                    <td style={{fontSize:'0.78rem',color:'#5a7a63'}}>{b.frequency}</td>
                    <td>
                      <div style={{display:'flex',gap:6}}>
                        <button className="btn btn-secondary" style={{padding:'5px 10px'}} onClick={()=>{setForm({...b});setModal('edit');setMsg('');}}>
                          <Pencil size={14}/>
                        </button>
                        <button className="btn btn-danger" style={{padding:'5px 10px'}} onClick={()=>handleDelete(b.id,b.bus_number)}>
                          <Trash2 size={14}/>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
      {modal && (
        <div className="modal-overlay" onClick={e=>e.target===e.currentTarget&&setModal(null)}>
          <div className="modal">
            <div className="modal-header">
              <h3>{modal==='add'?'Add New Bus':`Edit Bus ${form.bus_number}`}</h3>
              <button className="btn btn-secondary" style={{padding:'6px 10px'}} onClick={()=>setModal(null)}><X size={16}/></button>
            </div>
            {msg && <div className="alert alert-error" style={{marginBottom:16}}>{msg}</div>}
            <div className="form-grid">
              <div className="form-group"><label>Bus Number *</label>
                <input type="text" value={form.bus_number} onChange={e=>setForm({...form,bus_number:e.target.value})} placeholder="e.g. 5, AC1, 21C"/></div>
              <div className="form-group"><label>Bus Type</label>
                <select value={form.bus_type} onChange={e=>setForm({...form,bus_type:e.target.value})}>
                  {[['ORDINARY','Ordinary'],['DELUXE','Deluxe'],['AC','AC'],['MINIBUS','Mini Bus'],['EXPRESS','Express']].map(([v,l])=><option key={v} value={v}>{l}</option>)}
                </select></div>
              <div className="form-group"><label>Pass Required</label>
                <select value={form.pass_required} onChange={e=>setForm({...form,pass_required:e.target.value})}>
                  <option value="1000">₹1000 Pass</option><option value="2000">₹2000 Pass</option>
                </select></div>
              <div className="form-group"><label>Source Stop</label>
                <select value={form.source||''} onChange={e=>setForm({...form,source:e.target.value})}>
                  <option value="">-- Select --</option>
                  {stops.map(s=><option key={s.id} value={s.name}>{s.name}</option>)}
                </select></div>
              <div className="form-group"><label>Destination Stop</label>
                <select value={form.destination||''} onChange={e=>setForm({...form,destination:e.target.value})}>
                  <option value="">-- Select --</option>
                  {stops.map(s=><option key={s.id} value={s.name}>{s.name}</option>)}
                </select></div>
              <div className="form-group"><label>Frequency</label>
                <input type="text" value={form.frequency||''} onChange={e=>setForm({...form,frequency:e.target.value})} placeholder="e.g. Every 15 mins"/></div>
              <div className="form-group" style={{gridColumn:'1/-1'}}><label>Via Stops (comma separated)</label>
                <input type="text" value={form.via||''} onChange={e=>setForm({...form,via:e.target.value})} placeholder="e.g. Egmore, T. Nagar, Guindy"/></div>
            </div>
            <div style={{display:'flex',gap:12,marginTop:20,justifyContent:'flex-end'}}>
              <button className="btn btn-secondary" onClick={()=>setModal(null)}>Cancel</button>
              <button className="btn btn-primary" onClick={handleSave} disabled={saving}>
                <Save size={16}/> {saving?'Saving...':'Save Bus'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
