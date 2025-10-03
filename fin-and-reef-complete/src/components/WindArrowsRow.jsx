import React from 'react';
export default function WindArrowsRow({rows}) {
  if(!rows||!rows.length) return <div>No wind data</div>;
  return (
    <div style={{display:'flex',gap:8,flexWrap:'wrap'}}>
      {rows.map((r,i)=>(
        <div key={i} style={{width:28,textAlign:'center',color:'#9aa9ac',fontSize:10}}>
          <div style={{transform:`rotate(${(r.WDIR||0)}deg)`,transition:'transform 200ms linear'}}>
            <svg width='24' height='24' viewBox='0 0 24 24'>
              <g>
                <line x1='12' y1='3' x2='12' y2='21' stroke='#ffb86b' strokeWidth='2' strokeLinecap='round' />
                <polygon points='6,9 12,3 18,9' fill='#ffb86b' />
              </g>
            </svg>
          </div>
          <div style={{fontSize:9}}>{r.WSPD!=null?Math.round(r.WSPD):'—'}</div>
        </div>
      ))}
    </div>
  );
}
