// Educational population-reference scenarios. Does NOT consume personal data or recommend dosing.
const CreatineSimulator=(()=>{
  const source={doi:'10.1152/jappl.1996.81.1.232',url:'https://pubmed.ncbi.nlm.nih.gov/8828669/',title:'Hultman et al., Muscle creatine loading in men (1996)',population:'31 healthy men across four experiments; muscle biopsy groups n=6, 9 and 9'};
  // Day axis is completed days of supplementation. Biopsy days 7, 21 and 35 correspond to 6, 20, 34 completed days.
  // Table 2 total creatine (mmol/kg dry muscle). Tables 1 totals derived by summing reported free Cr + PCr means.
  const series={slow:{n:9,points:[[0,121.76],[14,136.54],[28,142.04]]},stop:{n:6,points:[[0,123.37],[6,145.12],[20,139.25],[34,132.39]]},maintenance:{n:9,points:[[0,119.45],[6,143.63],[20,144.28],[34,143.07]]}};
  const percent=(s,value)=>100*(value/s.points[0][1]-1);
  const rapid={n:15,points:[0,6].map((day,i)=>[day,(series.stop.points[i][1]*6+series.maintenance.points[i][1]*9)/15])};
  const protocols={d3:{label:'3 g/day',dose:3,color:'#8eadcc',limit:28,study:series.slow},d5:{label:'5 g/day',dose:5,color:'#6de5ce',limit:28},d10:{label:'10 g/day',dose:10,color:'#f0be7f',limit:28},d20:{label:'20 g/day',dose:20,color:'#d994d7',limit:6,study:rapid},maintenance:{label:'20 → 2 g/day',dose:20,after:2,color:'#6de5ce',limit:34,study:series.maintenance},stop:{label:'20 g/day → stop',dose:20,after:0,color:'#f0be7f',limit:34,study:series.stop}};
  function get(id){return Object.hasOwn(protocols,id)?protocols[id]:null;}
  function intake(id,day){const p=get(id);if(!p||!Number.isInteger(day)||day<0||day>365)return null;return p.after===undefined?p.dose*day:Math.min(day,6)*p.dose+Math.max(0,day-6)*p.after;}
  function anchorPoints(id){const s=get(id)?.study;if(!s)return [];return s.points.map(([day,total])=>({day,total,pct:percent(s,total),n:s.n}));}
  function interpolate(points,day){for(let i=1;i<points.length;i++){let a=points[i-1],b=points[i];if(day>=a.day&&day<=b.day)return a.pct+(b.pct-a.pct)*(day-a.day)/(b.day-a.day);}return null;}
  function estimate(id,day,ceiling=25){
    const p=get(id);if(!p||!Number.isFinite(day)||day<0||day>p.limit||![22,25,30].includes(ceiling))return null;
    if(p.after!==undefined)return interpolate(anchorPoints(id),day);
    // Assumed exponential approach to a common ceiling (% above baseline); calibrate endpoints only.
    // This is a mathematical illustration, NOT a fitted or independently validated physiological model.
    const low=anchorPoints('d3').at(-1).pct,high=anchorPoints('d20').at(-1).pct;
    const k3=-Math.log(1-low/ceiling)/28,k20=-Math.log(1-high/ceiling)/6;
    const slope=Math.log(k20/k3)/Math.log(20/3),k=k3*Math.pow(p.dose/3,slope);
    return ceiling*(1-Math.exp(-k*day));
  }
  function snapshot(id,day,ceiling){
    const p=get(id);if(!p||!Number.isInteger(day)||day<0||day>365)return null;
    const observed=anchorPoints(id).find(x=>x.day===day&&day>0)||null;
    const scenario=estimate(id,day,ceiling);
    return {id,label:p.label,day,cumulative:intake(id,day),observed,scenario,limit:p.limit,status:observed?'Published group mean':scenario===null?'Outside illustrative window':p.study?'Illustration between anchors':'Unvalidated dose interpolation'};
  }
  // Held-out group means never used for calibration.
  const evidence=[
    {study:'Hultman et al. (1996)',kind:'Same-study holdout',protocol:'d3',day:14,n:9,observed:anchorPoints('d3')[1].pct,source:source.url},
    {study:'Preen et al. (2003)',kind:'Separate-study holdout',protocol:'d20',day:5,n:6,observed:16,source:'https://pubmed.ncbi.nlm.nih.gov/12660409/'}
  ];
  const context=[
    {study:'Preen et al. (2003)',finding:'+25% with glucose; +18% with exercise (n=6 each, five days).',reason:'Co-interventions differ from the dose-only model; not scored.',source:'https://pubmed.ncbi.nlm.nih.gov/12660409/'},
    {study:'Casey et al. (1996)',finding:'+23.1 +/- 4.7 mmol/kg dry muscle (n=9, five days at 20 g/day).',reason:'Absolute change; baseline needed for relative comparison.',source:'https://pubmed.ncbi.nlm.nih.gov/8760078/'}
  ];
  function compare(ceiling=25){
    return evidence.map(e=>{const scenario=estimate(e.protocol,e.day,ceiling),sensitivity=[22,25,30].map(c=>estimate(e.protocol,e.day,c)-e.observed);
      return {...e,scenario,residual:scenario===null?null:scenario-e.observed,range:[Math.min(...sensitivity),Math.max(...sensitivity)]};});
  }
  return {source,series,protocols,anchorPoints,estimate,intake,snapshot,evidence,context,compare};
})();
