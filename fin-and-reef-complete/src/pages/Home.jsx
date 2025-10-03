import React from 'react';
import { spots } from '../data/spots';
import { Link } from 'react-router-dom';

export default function Home(){
  return (
    <div className="container">
      <section style={{marginBottom:18}}>
        <h1 style={{margin:0,color:'#fff'}}>California Surf Forecasts</h1>
        <p className="small">Real-time buoy data, surf charts and local conditions.</p>
      </section>

      <section>
        <div className="grid">
          {spots.map(s=>(
            <div key={s.id} className="card">
              <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
                <div>
                  <h3 style={{margin:'0 0 6px 0'}}>{s.name}</h3>
                  <div className="small">Buoy {s.buoy}</div>
                </div>
                <div>
                  <Link to={`/forecast/${s.id}`}><button className="button">View</button></Link>
                </div>
              </div>
              <div className="small" style={{marginTop:10}}>Webcam • Buoy • Regional forecast</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
