'use client';
import { Clock, MapPin, ArrowRight, Zap, Route } from 'lucide-react';

const TYPE_BADGE = {
  ORDINARY: 'badge-ordinary', DELUXE: 'badge-deluxe', AC: 'badge-ac',
  MINIBUS: 'badge-minibus', EXPRESS: 'badge-express', ELECTRIC: 'badge-electric',
};

export default function BusCard({ bus }) {
  return (
    <div className="bus-card">
      <div className="bus-card-header">
        <div>
          <div className="bus-number">
            {bus.bus_type === 'ELECTRIC' && <Zap size={16} style={{display:'inline',marginRight:4,color:'#2563eb'}}/>}
            Bus {bus.bus_number}
          </div>
          <div className="bus-route">
            <MapPin size={13} style={{display:'inline',marginRight:4}}/>
            {bus.source_name} <ArrowRight size={13} style={{display:'inline',margin:'0 4px'}}/> {bus.destination_name}
          </div>
          {bus.distance_km > 0 && (
            <div style={{fontSize:'0.78rem',color:'#9ca3af',marginTop:2}}>
              <Route size={11} style={{display:'inline',marginRight:3}}/>{bus.distance_km} km
            </div>
          )}
        </div>
        <div style={{display:'flex',flexDirection:'column',alignItems:'flex-end',gap:6}}>
          <span className={`badge ${TYPE_BADGE[bus.bus_type] || 'badge-ordinary'}`}>{bus.bus_type_display}</span>
          <span className={`pass-badge ${bus.pass_required === '1000' ? 'pass-1000' : 'pass-2000'}`}>
            {bus.pass_required === '1000' ? '✓' : '⚠'} ₹{bus.pass_required} Pass
          </span>
        </div>
      </div>
      {bus.via_list?.length > 0 && (
        <div className="bus-via">
          <strong style={{fontSize:'0.78rem',color:'#5a7a63'}}>Via: </strong>
          {bus.via_list.map((stop, i) => <span key={i} className="via-stop">{stop}</span>)}
        </div>
      )}
      <div style={{marginTop:8,display:'flex',gap:16,flexWrap:'wrap',fontSize:'0.8rem',color:'#5a7a63'}}>
        {bus.frequency && (
          <span style={{display:'flex',alignItems:'center',gap:4}}>
            <Clock size={12}/> {bus.frequency}
          </span>
        )}
        {bus.first_bus && (
          <span>🕐 First: {bus.first_bus}</span>
        )}
        {bus.last_bus && (
          <span>🕙 Last: {bus.last_bus}</span>
        )}
      </div>
    </div>
  );
}
