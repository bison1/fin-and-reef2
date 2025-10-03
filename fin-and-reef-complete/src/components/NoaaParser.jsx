export function parseNOAARealtime(text) {
  if (!text) return [];
  const lines = text.split(/\r?\n/).map(l=>l.trim()).filter(Boolean);
  let header = lines.find(l=>/^#\s*YY\b/.test(l) || l.startsWith('#YY')) || lines.find(l=>l.startsWith('#')) || lines[0];
  header = header.replace(/^#\s*/,'').trim().split(/\s+/);
  const dataLines = lines.filter(l=>!l.startsWith('#') && /^\d{4}\s+\d{1,2}\s+\d{1,2}/.test(l));
  const rows = dataLines.map(line=>{
    const parts=line.split(/\s+/);
    const rec={};
    for(let i=0;i<header.length;i++) rec[header[i]] = parts[i]===undefined||parts[i]==='MM'?null:parts[i];
    const toNum = v => v===null?null:Number(v);
    const WVHT = toNum(rec['WVHT']);
    const DPD = toNum(rec['DPD']);
    const MWD = toNum(rec['MWD']);
    const WDIR = toNum(rec['WDIR']);
    const WSPD = toNum(rec['WSPD']);
    const ATMP = toNum(rec['ATMP']);
    const WTMP = toNum(rec['WTMP']);
    let timeMs = null;
    const year = rec['YY']?Number(rec['YY']):null;
    const month = rec['MM']?Number(rec['MM']):null;
    const day = rec['DD']?Number(rec['DD']):null;
    const hour = rec['hh']?Number(rec['hh']):null;
    const minute = rec['mm']?Number(rec['mm']):0;
    if(year&&month&&day&&hour!==null) timeMs = Date.UTC(year,month-1,day,hour,minute);
    return { timeMs, WVHT, DPD, MWD, WDIR, WSPD, ATMP, WTMP, raw: rec };
  });
  rows.sort((a,b)=>(a.timeMs||0)-(b.timeMs||0));
  return rows;
}
