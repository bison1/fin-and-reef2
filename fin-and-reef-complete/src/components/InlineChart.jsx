import React from 'react';
export default function InlineChart({data,keyName,color='#00c2b2',height=120}) {
  const width=700; const pad=28;
  if(!data||!data.length) return <div style={{height}}>No data</div>;
  const values = data.map(d=>d[keyName]).filter(v=>typeof v==='number');
  if(!values.length) return <div style={{height}}>No numeric data</div>;
  const min=Math.min(...values); const max=Math.max(...values); const range=max-min||1;
  const stepX=(width-pad*2)/(data.length-1);
  const points = data.map((d,i)=>{const x=pad+i*stepX; const v=d[keyName]; const y=pad+(1-(v-min)/range)*(height-pad*2); return `${x},${y}`}).join(' ');
  const gradId=`g-${keyName.replace(/[^a-z0-9]/gi,'')}`;
  return (
    <svg viewBox={`0 0 ${width} ${height}`} style={{width:'100%',height}}>
      <defs>
        <linearGradient id={gradId} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.25" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect x="0" y="0" width="100%" height="100%" fill="#071218" />
      {[0,0.25,0.5,0.75,1].map((g,idx)=>(<line key={idx} x1={pad} x2={width-pad} y1={pad+g*(height-pad*2)} y2={pad+g*(height-pad*2)} stroke="#123" strokeWidth={1} />))}
      <polyline points={points + ` ${width-pad},${height-pad} ${pad},${height-pad}`} fill={`url(#${gradId})`} stroke="none" />
      <polyline points={points} fill="none" stroke={color} strokeWidth={2} strokeLinejoin="round" strokeLinecap="round" />
    </svg>
  );
}
