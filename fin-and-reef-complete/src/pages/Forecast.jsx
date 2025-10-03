import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { fetchWithProxies } from '../components/FetchHelpers';
import { parseNOAARealtime } from '../components/NoaaParser';
import InlineChart from '../components/InlineChart';
import WindArrowsRow from '../components/WindArrowsRow';
import { spots } from '../data/spots';

async function fetchOWM(lat, lon, apiKey){
  if(!apiKey) return null;
  const target = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=imperial&appid=${apiKey}`;
  try{
    const res = await fetch(`https://api.allorigins.win/raw?url=${encodeURIComponent(target)}`);
    if(!res.ok) throw new Error('OWM fetch failed');
    const j = await res.json();
    return { temp:j.main.temp, clouds:j.clouds ? j.clouds.all : null, wind:j.wind };
  }catch(e){ console.error('OWM error',e); return null; }
}

export default function Forecast(){
  const { spotId } = useParams();
  const spot = spots.find(s=>s.id===spotId);
  const [state,setState]=useState({loading:true,error:null,rows:[],fetchedFrom:null});
  const [weather,setWeather]=useState(null);

  useEffect(()=>{
    let mounted=true;
    async function load(){
      if(!spot){ setState({loading:false,error:'Spot not found',rows:[],fetchedFrom:null}); return; }
      setState({loading:true,error:null,rows:[],fetchedFrom:null});
      const target = `https://www.ndbc.noaa.gov/data/realtime2/${spot.buoy}.txt`;
      try{
        const res = await fetchWithProxies(target,8000);
        const rows = parseNOAARealtime(res.text);
        if(mounted) setState({loading:false,error:null,rows,fetchedFrom:res.url});
      }catch(e){
        if(mounted) setState({loading:false,error:String(e),rows:[],fetchedFrom:null});
      }
      const urlParams = new URLSearchParams(window.location.search);
      const apiKey = urlParams.get('owm') || (window.REACT_APP_OPENWEATHER_KEY || null) || (window.__env && window.__env.REACT_APP_OPENWEATHER_KEY) || null;
      const w = await fetchOWM(spot.lat, spot.lon, apiKey);
      if(mounted) setWeather(w);
    }
    load();
    return ()=> mounted=false;
  },[spotId]);

  if(!spot) return <div style={{padding:20}}><p>Spot not found</p><Link to='/'>Back</Link></div>;
  const {loading,error,rows,fetchedFrom}=state;
  const recent = rows && rows.length ? rows.slice(-24) : [];
  const last = recent.length ? recent[recent.length-1] : null;

  const calcWaveEnergyKJ = (Hs_m)=>{ if(!Hs_m) return null; const rho=1025; const g=9.80665; const E=0.5*rho*g*Hs_m*Hs_m; return +(E/1000).toFixed(2); };

  return (
    <div className="container">
      <div style={{marginBottom:12}}><Link to='/' style={{color:'#9be6d9'}}>← Back</Link></div>
      <h1 style={{color:'#fff'}}>{spot.name} — Forecast</h1>
      <div className="small">Buoy: {spot.buoy} {fetchedFrom? `(via ${fetchedFrom})`:''}</div>
      {loading && <p>Loading NOAA data…</p>}
      {error && <p style={{color:'salmon'}}>Error: {error}</p>}
      {!loading && !error && (
        <>
          <div style={{display:'grid',gridTemplateColumns:'1fr 360px',gap:12}}>
            <div className="card">
              <h3 style={{marginTop:0}}>Latest summary</h3>
              {last?(
                <div style={{color:'#dff6f2'}}>
                  <div>Wave Height: <strong>{last.WVHT!=null?`${(last.WVHT*3.28084).toFixed(2)} ft`:'N/A'}</strong></div>
                  <div>Swell Dir (MWD): <strong>{last.MWD!=null?`${last.MWD}°`:'N/A'}</strong></div>
                  <div>Water Temp: <strong>{last.WTMP!=null?`${(last.WTMP*9/5+32).toFixed(1)} °F`:'N/A'}</strong></div>
                  <div>Wind: <strong>{last.WSPD!=null?`${(last.WSPD*2.23694).toFixed(1)} mph`:'N/A'}</strong> at <strong>{last.WDIR!=null?`${last.WDIR}°`:'N/A'}</strong></div>
                  <div>Air Temp: <strong>{last.ATMP!=null?`${(last.ATMP*9/5+32).toFixed(1)} °F`:'N/A'}</strong></div>
                  <div style={{marginTop:8}}>Wave energy (kJ/m²): <strong>{last.WVHT!=null?`${calcWaveEnergyKJ(last.WVHT)}`:'N/A'}</strong></div>
                  <div style={{marginTop:8}}><small className="small">Time (UTC): {last.timeMs?new Date(last.timeMs).toISOString():'N/A'}</small></div>
                </div>
              ):<div>No recent data</div>}
            </div>

            <div className="card">
              <h3 style={{marginTop:0}}>Local weather</h3>
              {weather?(
                <div>
                  <div>Air Temp: <strong>{weather.temp} °F</strong></div>
                  <div>Cloud Cover: <strong>{weather.clouds!=null?`${weather.clouds}%`:'N/A'}</strong></div>
                  <div>Wind: <strong>{weather.wind?`${weather.wind.speed} mph @ ${weather.wind.deg}°`:'N/A'}</strong></div>
                </div>
              ):(
                <div className="small">No OpenWeather key provided. Add ?owm=YOUR_KEY to URL to show local weather.</div>
              )}
            </div>
          </div>

          <div style={{marginTop:12,display:'grid',gridTemplateColumns:'repeat(2,1fr)',gap:12}}>
            <div className="card">
              <h3>Wave Height (m) — recent</h3>
              <InlineChart data={recent} keyName="WVHT" color="#00c2b2" height={140} />
            </div>
            <div className="card">
              <h3>Wind (m/s) — recent</h3>
              <InlineChart data={recent} keyName="WSPD" color="#ffb86b" height={140} />
            </div>
            <div className="card">
              <h3>Air Temp (°F) — recent</h3>
              <InlineChart data={recent} keyName="ATMP" color="#f97316" height={140} />
            </div>
            <div className="card">
              <h3>Water Temp (°C) — recent</h3>
              <InlineChart data={recent} keyName="WTMP" color="#3b82f6" height={140} />
            </div>
          </div>
        </>
      )}

      <div style={{marginTop:18}}><small className="small">If fields are 'N/A' the buoy may report 'MM' for missing values. Use ?owm=YOUR_OPENWEATHER_KEY to show local weather.</small></div>
    </div>
  );
}
