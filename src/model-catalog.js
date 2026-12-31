// Explicit allowlist: qualitative mapping does not imply a quantitative model.
const ModelCatalog=(()=>{
 const entries=Object.freeze([
  Object.freeze({id:'creatine',label:'Creatine | muscle accumulation',kind:'Held-out evidence comparison',scope:'Muscle total creatine group means and bounded illustrative dose scenarios. Not independently validated.'}),
  Object.freeze({id:'caffeine',label:'Caffeine | reference elimination',kind:'Published parameter illustration',scope:'Normalized post-peak exponential decay using literature half-life values. No dose-to-concentration or personal estimate.'})
 ]);
 const get=id=>entries.find(m=>m.id===id)||null;
 const forRecord=r=>r&&!r.custom&&r.review_status==='mapped_reference'?get(r.id):null;
 const available=records=>entries.filter(m=>records.some(r=>forRecord(r)===m));
 return {get,forRecord,available};
})();
