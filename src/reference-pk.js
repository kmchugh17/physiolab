// Reference-only mathematical illustrations. No user inputs or dose amounts enter this layer.
const ReferencePK=(()=>{
 function fraction(hours,halfLife){
   if(!Number.isFinite(hours)||hours<0||!Number.isFinite(halfLife)||halfLife<=0)return null;
   return Math.pow(0.5,hours/halfLife);
 }
 function model(record){
   // Deliberately whitelist reviewed example; imported records cannot activate a curve.
   if(!record||record.id!=="caffeine"||record.custom||record.review_status!=="mapped_reference")return null;
   const h=record.adme?.half_life,t=record.adme?.tmax;
   if(!h||!t||h.unit!=="h"||t.unit!=="min"||![h.min,h.typical,h.max].every(x=>Number.isFinite(x)&&x>0)||h.min>h.typical||h.typical>h.max)return null;
   return {min:h.min,typical:h.typical,max:h.max,peakMin:t.min,peakMax:t.max,source:h.source,context:h.context};
 }
 function points(m,span=24,step=.25){
   if(!m||!Number.isFinite(span)||span<0||span>168||!Number.isFinite(step)||step<0.01)return [];
   const result=[];for(let t=0;t<=span+1e-8;t+=step)result.push({t,fast:fraction(t,m.min),typical:fraction(t,m.typical),slow:fraction(t,m.max)});
   return result;
 }
 return {fraction,model,points};
})();
