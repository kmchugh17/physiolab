// Dedicated simulation workspace. Never reads or writes the personal avatar ledger.
const SimulationUI=(()=>{
  const $=id=>document.getElementById(id),M=CreatineSimulator;
  function state(){return {ids:$('simMode').value==='study'?['maintenance','stop']:['d3','d5','d10','d20'],span:Number($('simHorizon').value)||28,day:Number($('simDay').value)||0,ceiling:Number($('simCeiling').value)||25,metric:$('simMetric').value||'tissue'};}
  const fmt=n=>n===null?'Not estimated':(n>=0?'+':'')+n.toFixed(1)+'%';
  function draw(s){
    const canvas=$('simChart'),rect=canvas.getBoundingClientRect(),w=rect.width,h=rect.height,d=Math.min(devicePixelRatio||1,2);
    if(w<80||h<80)return;canvas.width=Math.round(w*d);canvas.height=Math.round(h*d);const g=canvas.getContext('2d');g.setTransform(d,0,0,d,0,0);g.clearRect(0,0,w,h);
    const tissue=s.metric==='tissue',p={l:64,r:18,t:25,b:38},top=tissue?35:Math.ceil(Math.max(...s.ids.map(id=>M.intake(id,s.span)))/100)*100;
    const x=v=>p.l+v/s.span*(w-p.l-p.r),y=v=>h-p.b-v/top*(h-p.t-p.b);
    g.font='12px system-ui';g.textAlign='right';g.lineWidth=1;
    const ticks=tissue?[0,5,10,15,20,25,30,35]:Array.from({length:6},(_,i)=>Math.round(top*i/5));
    for(const v of ticks){g.strokeStyle='#294251';g.beginPath();g.moveTo(p.l,y(v));g.lineTo(w-p.r,y(v));g.stroke();g.fillStyle='#9eb6c6';g.fillText(tissue?v+'%':v.toLocaleString()+'g',p.l-8,y(v)+4);}
    g.textAlign='center';for(let i=0;i<=5;i++){let day=Math.round(s.span*i/5);g.fillStyle='#9eb6c6';g.fillText(day+'d',x(day),h-11);}
    for(const id of s.ids){const color=M.protocols[id].color;g.strokeStyle=color;g.lineWidth=2.2;g.setLineDash(tissue?[6,5]:[]);g.beginPath();let started=false;
      const max=tissue?Math.min(s.span,M.protocols[id].limit):s.span;
      for(let day=0;day<=max;day++){const v=tissue?M.estimate(id,day,s.ceiling):M.intake(id,day);if(v===null)continue;if(!started){g.moveTo(x(day),y(v));started=true;}else g.lineTo(x(day),y(v));}g.stroke();g.setLineDash([]);
      if(tissue)for(const a of M.anchorPoints(id)){if(a.day===0||a.day>s.span)continue;g.beginPath();g.fillStyle=color;g.arc(x(a.day),y(a.pct),5,0,2*Math.PI);g.fill();g.strokeStyle='#effffa';g.lineWidth=1.2;g.stroke();}
    }
    g.strokeStyle='#d8e8ef';g.lineWidth=1;g.setLineDash([3,4]);g.beginPath();g.moveTo(x(s.day),p.t);g.lineTo(x(s.day),h-p.b);g.stroke();g.setLineDash([]);
  }
  function render(){
    let s=state();$('simDay').max=s.span;if(s.day>s.span){$('simDay').value=s.span;s=state();}
    $('simDayLabel').textContent='Day '+s.day;$('simRangeEnd').textContent=s.span+' days';
    $('simChartTitle').textContent=s.metric==='tissue'?'Muscle total creatine change':'Cumulative scheduled intake';
    $('simChartNote').textContent=s.metric==='tissue'?'Compared with each study group’s baseline; dashed lines are illustrative, dots are group means.':'Exact arithmetic from the selected hypothetical schedule. Intake is not the amount absorbed or retained.';
    $('simLegend').innerHTML=s.ids.map(id=>'<span><i style="background:'+M.protocols[id].color+'"></i>'+M.protocols[id].label+'</span>').join('');
    $('simRows').innerHTML=s.ids.map(id=>{const q=M.snapshot(id,s.day,s.ceiling),p=M.protocols[id];const observed=q.observed?fmt(q.observed.pct)+' (n='+q.observed.n+')':'—';const status=q.scenario===null?'No estimate after day '+q.limit:q.status;return '<tr><td><b style="color:'+p.color+'">'+q.label+'</b></td><td>'+q.cumulative.toLocaleString()+' g</td><td>'+fmt(q.scenario)+'</td><td>'+observed+'</td><td>'+status+'</td></tr>';}).join('');
    $('simFeedback').textContent=$('simMode').value==='study'?'The study observed different trajectories after loading: the maintenance group stayed elevated while the cessation group declined. The dotted lines connect observed group means; they do not establish an individual clearance rate.':'The 3 and 20 g/day trial anchors show that larger daily exposure can reach an elevated muscle store faster, not necessarily create a larger eventual store. The 5 and 10 g/day curves are assumptions, not measured dose-specific outcomes.';
    const pp=v=>v===null?'Not estimated':(v>=0?'+':'')+v.toFixed(1)+' pp';
    $('simValidationRows').innerHTML=M.compare(s.ceiling).map(e=>'<tr><td><a href="'+e.source+'" target="_blank" rel="noopener">'+e.study+'</a><br>'+e.kind+'</td><td>'+M.protocols[e.protocol].label+' / day '+e.day+' / n='+e.n+'</td><td>'+fmt(e.observed)+'</td><td>'+fmt(e.scenario)+'</td><td>'+pp(e.residual)+'</td><td>'+pp(e.range[0])+' to '+pp(e.range[1])+'</td></tr>').join('');
    $('simValidationContext').innerHTML=M.context.map(e=>'<li><a href="'+e.source+'" target="_blank" rel="noopener">'+e.study+'</a>: '+e.finding+' '+e.reason+'</li>').join('');
    $('simCeilingField').hidden=$('simMode').value==='study';
    draw(s);
  }
  function init(){$('simMode').onchange=()=>{if($('simMode').value==='study')$('simHorizon').value='42';render();};for(const id of ['simHorizon','simMetric','simCeiling'])$(id).onchange=render;$('simDay').oninput=render;}
  return {init,render};
})();
