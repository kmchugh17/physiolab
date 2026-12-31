const DailyLedger=(()=>{
 const keys=['kcal','protein','carbs','fat'],units={g:1,mg:.001,mcg:.000001};
 const dvs=Object.freeze({vitc:{amount:90,unit:'mg'},vitd:{amount:20,unit:'mcg'},magnesium:{amount:420,unit:'mg'},calcium:{amount:1300,unit:'mg'},iron:{amount:18,unit:'mg'}});
 const source='https://www.canada.ca/en/health-canada/services/technical-documents-labelling-requirements/table-daily-values/nutrition-labelling.html';
 const positive=v=>typeof v==='number'&&Number.isFinite(v)&&v>0;
 const nonnegative=v=>typeof v==='number'&&Number.isFinite(v)&&v>=0;
 const text=(v,n=160)=>typeof v==='string'?v.trim().slice(0,n):'';
 const dateKey=t=>{const d=new Date(t);return Number.isFinite(d.getTime())?d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'):''};
 function convert(amount,from,to){return positive(amount)&&Object.hasOwn(units,from)&&Object.hasOwn(units,to)?amount*units[from]/units[to]:null}
 function compound(logs,id,date){
  const logsToday=logs.filter(e=>e.compound===id&&dateKey(e.at)===date&&positive(e.amount));
  const dv=Object.hasOwn(dvs,id)?dvs[id]:null;
  const totals=Object.create(null);let counted=0,unconverted=0;
  for(const e of logsToday){const unit=text(e.unit,20);if(!unit)continue;totals[unit]=(totals[unit]||0)+e.amount;if(dv){const n=convert(e.amount,unit,dv.unit);if(n===null)unconverted++;else counted+=n}}
  return {count:logsToday.length,totals,dv,dvPercent:dv&&logsToday.length>0&&unconverted===0?100*counted/dv.amount:null,unconverted};
 }
 function food(f){
  if(!f||!text(f.id)||!text(f.name)||!positive(f.basisG)||!keys.every(k=>nonnegative(f[k])))return null;
  return {id:text(f.id),name:text(f.name),barcode:text(f.barcode,64),basisG:f.basisG,kcal:f.kcal,protein:f.protein,carbs:f.carbs,fat:f.fat,source:text(f.source,200)||'User-entered label'};
 }
 function meal(f,g,at,id){
  const p=food(f);if(!p||!positive(g)||!Number.isFinite(at)||at<=0||!text(id))return null;
  const ratio=g/p.basisG;const nutrients=Object.fromEntries(keys.map(k=>[k,p[k]*ratio]));
  if(!keys.every(k=>nonnegative(nutrients[k])))return null;
  return {id:text(id),foodId:p.id,name:p.name,grams:g,at,source:p.source, ...nutrients};
 }
 function normalize(x,ids){
  const pins=Array.isArray(x?.pins)?x.pins:['creatine','vitd','magnesium','caffeine'];
  const foods=Array.isArray(x?.foods)?x.foods.map(food).filter(Boolean):[];
  const meals=Array.isArray(x?.meals)?x.meals.filter(m=>m&&text(m.id)&&text(m.name)&&positive(m.grams)&&Number.isFinite(m.at)&&m.at>0&&keys.every(k=>nonnegative(m[k]))).map(m=>({id:text(m.id),foodId:text(m.foodId),name:text(m.name),grams:m.grams,at:m.at,source:text(m.source,200),...Object.fromEntries(keys.map(k=>[k,m[k]]))})):[];
  const refs={};for(const k of keys)if(positive(x?.refs?.[k]))refs[k]=x.refs[k];
  return {pins:[...new Set(pins.filter(i=>typeof i==='string'&&ids.has(i)))],foods:[...new Map(foods.map(f=>[f.id,f])).values()],meals:[...new Map(meals.map(m=>[m.id,m])).values()],refs};
 }
 function totals(meals,date){const rows=meals.filter(m=>dateKey(m.at)===date);return {count:rows.length,...Object.fromEntries(keys.map(k=>[k,rows.reduce((s,m)=>s+m[k],0)]))}}
 function matchLine(line,foods){
  const s=line.trim();let m=s.match(/^([0-9]+(?:\.[0-9]+)?)\s*g\s+(.+)$/i),name,g;
  if(m){g=Number(m[1]);name=m[2]}else{m=s.match(/^(.+?)\s+([0-9]+(?:\.[0-9]+)?)\s*g$/i);if(m){name=m[1];g=Number(m[2])}}
  if(!m||!positive(g))return null;
  const matches=foods.filter(f=>f.name.toLowerCase()===name.trim().toLowerCase());return matches.length===1?{food:matches[0],grams:g}:null;
 }
 return {keys,dvs,source,dateKey,convert,compound,food,meal,normalize,totals,matchLine};
})();
