// Display-only timeline. Never converts units or estimates missing values.
const ObservationHistory=(()=>{
  const units={"Resting heart rate":["bpm"],"Sleep duration":["h","min"],"Body weight":["kg","lb","lbs"],"Glucose":["mmol/L","mg/dL"],"HRV":["ms"]};
  function parse(o){
    if(!o||!Number.isFinite(o.at)||!Object.hasOwn(units,o.type))return null;
    const m=String(o.value??"").trim().match(/^(\d+(?:\.\d+)?)\s*([a-z]+(?:\/[a-z]+)?)$/i);
    if(!m)return null;
    const unit=units[o.type].find(u=>u.toLowerCase()===m[2].toLowerCase());
    const value=Number(m[1]);
    if(!unit||!Number.isFinite(value)||value>1e9)return null;
    const source=String(o.source??"").trim();
    return {...o,unit,value,source,key:JSON.stringify([o.type,unit,source])};
  }
  function windowRows(rows,start,asof){return rows.filter(o=>Number.isFinite(o.at)&&o.at>=start&&o.at<=asof).slice().sort((a,b)=>b.at-a.at);}
  function groups(rows){
    const map=new Map();
    for(const row of rows){const point=parse(row);if(!point)continue;const group=map.get(point.key)||{key:point.key,label:point.type+" � "+point.unit+" � "+(point.source||"source unspecified"),unit:point.unit,points:[]};group.points.push(point);map.set(point.key,group);}
    return [...map.values()].sort((a,b)=>a.label.localeCompare(b.label));
  }
  function bounds(points){
    if(!points.length)return null;
    let lo=Infinity,hi=-Infinity;for(const p of points){lo=Math.min(lo,p.value);hi=Math.max(hi,p.value);}
    const pad=hi===lo?Math.max(1,Math.abs(hi)*.05):(hi-lo)*.1;
    return {min:Math.max(0,lo-pad),max:hi+pad};
  }
  return {parse,windowRows,groups,bounds};
})();
