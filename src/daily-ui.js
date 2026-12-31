const DailyUI=(()=>{
 const $=id=>document.getElementById(id),D=DailyLedger;
 let api,activeId='',draft=[],scanUrl='',section='compounds';
 const sections={compounds:['dailyTabCompounds','dailyCompoundsPanel'],nutrition:['dailyTabNutrition','dailyNutritionPanel'],recovery:['dailyTabRecovery','dailyRecoveryPanel']};
 function openSection(key){if(!Object.hasOwn(sections,key))return;section=key;for(const [name,[tab,panel]] of Object.entries(sections)){const on=name===key;$(panel).hidden=!on;$(tab).classList.toggle('on',on);$(tab).setAttribute('aria-pressed',String(on));}}
 const f=v=>Number.isFinite(v)?v.toLocaleString(undefined,{maximumFractionDigits:1}):'-';
 const h=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const names={kcal:'Energy',protein:'Protein',carbs:'Carbohydrate',fat:'Fat'};
 const selectedDate=()=>$('dailyDate').value||D.dateKey(Date.now());
 function dayTime(){const day=selectedDate();if(day===D.dateKey(Date.now()))return Date.now();return new Date(day+'T12:00:00').getTime()}
 function data(){return api.get().daily}
 function render(){
  const s=api.get(),d=data(),date=selectedDate(),records=api.registry();
  $('dailyDate').value=date;$('dailyDate').max=D.dateKey(Date.now());
  const old=$('dailyPinSelect').value;
  $('dailyPinSelect').innerHTML=records.filter(r=>!d.pins.includes(r.id)).map(r=>'<option value="'+h(r.id)+'">'+h(r.name)+'</option>').join('');
  if(records.some(r=>r.id===old&&!d.pins.includes(old)))$('dailyPinSelect').value=old;
  $('dailyCards').innerHTML=d.pins.map(id=>{
   const name=records.find(r=>r.id===id)?.name||id,q=D.compound(s.logs,id,date),percent=q.dvPercent;
   const amount=Object.entries(q.totals).map(([u,n])=>f(n)+' '+h(u)).join(' + ')||'No entry';
   const ref=q.dv?(percent===null?'DV reference: '+f(q.dv.amount)+' '+q.dv.unit:f(percent)+'% of label DV (logged)'):'No label DV';
   return '<article class="punch-card '+(q.count?'punched':'')+'"><button class="punch-action" data-punch="'+h(id)+'"><span class="punch-circle">'+(q.count?'&#10003;':'+')+'</span><b>'+h(name)+'</b><span class="punch-amount">'+amount+'</span><small>'+ref+'</small>'+(q.dv?'<span class="punch-track"><i style="width:'+Math.min(100,percent??0)+'%"></i></span>':'')+'<small>'+(q.unconverted?'Some units cannot be compared':q.count?q.count+' recorded entr'+(q.count===1?'y':'ies'):'Tap to log')+'</small></button><button data-unpin="'+h(id)+'" class="punch-unpin" aria-label="Remove '+h(name)+' from tracker">Remove</button></article>';
  }).join('')||'<p class="desc">Add a compound to your personal tracker.</p>';
  document.querySelectorAll('[data-punch]').forEach(b=>b.onclick=()=>openPunch(b.dataset.punch));
  document.querySelectorAll('[data-unpin]').forEach(b=>b.onclick=()=>{d.pins=d.pins.filter(id=>id!==b.dataset.unpin);commit()});
  const observations=s.observations.filter(o=>D.dateKey(o.at)===date&&(o.type==='Journal' || o.type==='Sleep duration'));
  $('dailyJournalHistory').innerHTML=observations.map(o=>'<div class="food-row"><span><b>'+h(o.type)+'</b><small>'+h(o.value)+'</small></span></div>').join('')||'<p class="desc">No journal or sleep entries on this date.</p>';
  const total=D.totals(d.meals,date);
  const intakeCount=s.logs.filter(e=>D.dateKey(e.at)===date).length;
  $('dailyCompoundCount').textContent=intakeCount?intakeCount+' intake entr'+(intakeCount===1?'y':'ies'):'No entries recorded';
  $('dailyNutritionCount').textContent=total.count?total.count+' food entr'+(total.count===1?'y':'ies'):'No foods recorded';
  $('dailyRecoveryCount').textContent=observations.length?observations.length+' journal / sleep entr'+(observations.length===1?'y':'ies'):'No notes recorded';
  $('dailyMacros').innerHTML=D.keys.map(k=>{const ref=d.refs[k];return '<div class="macro-tile"><small>'+names[k]+'</small><b>'+f(total[k])+' <span>'+(k==='kcal'?'kcal':'g')+'</span></b><small>'+(ref?'Logged / personal reference: '+f(ref)+' '+(k==='kcal'?'kcal':'g'):'Logged total only')+'</small>'+(ref?'<div class="punch-track"><i style="width:'+Math.min(100,100*total[k]/ref)+'%"></i></div>':'')+'</div>'}).join('');
  $('dailyFoodCount').textContent=d.foods.length+' saved food'+(d.foods.length===1?'':'s');
  const oldFood=$('dailyFoodSelect').value;
  $('dailyFoodSelect').innerHTML='<option value="">Select a saved food</option>'+d.foods.map(p=>'<option value="'+h(p.id)+'">'+h(p.name)+'</option>').join('');
  if(d.foods.some(p=>p.id===oldFood))$('dailyFoodSelect').value=oldFood;
  $('dailyMeals').innerHTML=d.meals.filter(m=>D.dateKey(m.at)===date).sort((a,b)=>b.at-a.at).map(m=>'<tr><td><b>'+h(m.name)+'</b><small>'+h(m.source)+'</small></td><td>'+f(m.grams)+' g</td><td>'+f(m.kcal)+'</td><td>'+f(m.protein)+' / '+f(m.carbs)+' / '+f(m.fat)+'</td><td><button data-meal-delete="'+h(m.id)+'">Delete</button></td></tr>').join('')||'<tr><td colspan="5">No food entries on this date.</td></tr>';
  document.querySelectorAll('[data-meal-delete]').forEach(b=>b.onclick=()=>{if(confirm('Delete this food entry?')){d.meals=d.meals.filter(m=>m.id!==b.dataset.mealDelete);commit()}});
  $('dailyFoodLibrary').innerHTML=d.foods.map(p=>'<div class="food-row"><span><b>'+h(p.name)+'</b><small>'+f(p.basisG)+' g label basis | '+f(p.kcal)+' kcal | '+h(p.barcode||'No barcode')+'</small></span><button data-use-food="'+h(p.id)+'">Select</button></div>').join('')||'<p class="desc">Save your first food from its nutrition label.</p>';
  document.querySelectorAll('[data-use-food]').forEach(b=>b.onclick=()=>{$('dailyFoodSelect').value=b.dataset.useFood;$('dailyGrams').focus()});
 }
 function commit(){api.changed();render()}
 function openPunch(id){
  activeId=id;$('dailyPunchName').textContent=api.registry().find(r=>r.id===id)?.name||id;$('dailyPunchAmount').value='';$('dailyPunchUnit').value=D.dvs[id]?.unit||'g';$('dailyPunchDialog').showModal();
 }
 function readNum(id){const v=$(id).value.trim();return v===''?null:Number(v)}
 function init(callbacks){
  api=callbacks;for(const [k,[id]] of Object.entries(sections))$(id).onclick=()=>openSection(k);$('dailyDate').value=D.dateKey(Date.now());$('dailyConfirmMeal').disabled=true;
  $('dailySaveJournal').onclick=()=>{const sleep=readNum('dailySleep'),note=$('dailyJournal').value.trim(),at=dayTime();if(!Number.isFinite(at)||at>Date.now()+60000||sleep!==null&&(!Number.isFinite(sleep)||sleep<0||sleep>24)||(!note&&sleep===null)){api.flash('Enter a journal note or sleep duration between 0 and 24 hours.');return}
   if(sleep!==null)api.get().observations.push({id:api.uid(),type:'Sleep duration',value:sleep+' h',source:'Self-reported daily journal',at});
   if(note)api.get().observations.push({id:api.uid(),type:'Journal',value:note.slice(0,2000),source:'Self-reported subjective note',at});
   $('dailySleep').value='';$('dailyJournal').value='';commit();api.flash('Journal recorded.');
  };
  $('dailyDate').onchange=()=>{draft=[];$('dailyDraft').textContent='';$('dailyConfirmMeal').disabled=true;render()};
  $('dailyAddPin').onclick=()=>{const id=$('dailyPinSelect').value;if(api.registry().some(r=>r.id===id)&&!data().pins.includes(id)){data().pins.push(id);commit()}};
  $('dailyPunchSave').onclick=()=>{const amount=readNum('dailyPunchAmount'),at=dayTime();if(!Number.isFinite(amount)||amount<=0||!Number.isFinite(at)||at>Date.now()+60000){api.flash('Enter an actual positive amount and a valid date.');return}api.get().logs.push({id:api.uid(),compound:activeId,amount,unit:$('dailyPunchUnit').value,at,note:'Daily punchcard'});$('dailyPunchDialog').close();commit();api.flash('Intake recorded.')};
  $('dailyPunchCancel').onclick=()=>$('dailyPunchDialog').close();
  $('dailyAddFood').onclick=()=>{for(const id of ['foodName','foodBarcode','foodBasis','foodKcal','foodProtein','foodCarbs','foodFat'])$(id).value='';$('foodSource').value='User-entered nutrition label';$('foodPhoto').value='';$('foodPreview').hidden=true;$('foodScanStatus').textContent='';$('dailyFoodDialog').showModal()};
  $('foodCancel').onclick=()=>$('dailyFoodDialog').close();
  $('foodSave').onclick=()=>{const p=D.food({id:api.uid(),name:$('foodName').value,barcode:$('foodBarcode').value,basisG:readNum('foodBasis'),kcal:readNum('foodKcal'),protein:readNum('foodProtein'),carbs:readNum('foodCarbs'),fat:readNum('foodFat'),source:$('foodSource').value});
   if(!p){api.flash('Enter the label serving weight and all four nutrition values, including explicit zeros.');return}
   if(p.barcode&&data().foods.some(f=>f.barcode===p.barcode)){api.flash('Barcode already saved. Select the existing food.');return}
   data().foods.push(p);$('dailyFoodDialog').close();commit();$('dailyFoodSelect').value=p.id;api.flash('Food saved locally.');
  };
  $('foodPhoto').onchange=async()=>{const file=$('foodPhoto').files?.[0];if(!file)return;if(scanUrl)URL.revokeObjectURL(scanUrl);scanUrl=URL.createObjectURL(file);$('foodPreview').src=scanUrl;$('foodPreview').hidden=false;
   $('foodScanStatus').textContent='Photo reference only. Enter the nutrition values from the label.';
   if(typeof BarcodeDetector!=='undefined'&&typeof createImageBitmap!=='undefined'){try{const bitmap=await createImageBitmap(file),codes=await new BarcodeDetector().detect(bitmap);bitmap.close();if(codes.length){$('foodBarcode').value=codes[0].rawValue;$('foodScanStatus').textContent='Barcode detected. Verify it and enter label values.'}}catch(e){$('foodScanStatus').textContent='Barcode detection unavailable. Enter the digits manually.'}}
  };
  $('dailyFindBarcode').onclick=()=>{const match=data().foods.find(p=>p.barcode&&p.barcode===$('dailyBarcodeSearch').value.trim());if(match){$('dailyFoodSelect').value=match.id;api.flash('Saved food found. Enter consumed weight.')}else api.flash('No saved barcode. Add its label to your library.')};
  $('dailyRecordFood').onclick=()=>{const food=data().foods.find(p=>p.id===$('dailyFoodSelect').value),meal=D.meal(food,readNum('dailyGrams'),dayTime(),api.uid());if(!meal||meal.at>Date.now()+60000){api.flash('Choose a saved food, actual weight and valid date.');return}data().meals.push(meal);$('dailyGrams').value='';commit();api.flash('Food recorded.')};
  $('dailyParse').onclick=()=>{draft=[];const lines=$('dailyMealText').value.split(/\n/).map(s=>s.trim()).filter(Boolean);const failed=[];for(const line of lines){const m=D.matchLine(line,data().foods);if(m)draft.push(m);else failed.push(line)}
   $('dailyDraft').innerHTML=draft.map(m=>'<div>'+h(m.food.name)+' | '+f(m.grams)+' g | '+f(m.food.kcal*m.grams/m.food.basisG)+' kcal (from saved label)</div>').join('')+(failed.length?'<p>Unmatched: '+failed.map(h).join('; ')+'. Add the labels or specify weights.</p>':'');$('dailyConfirmMeal').disabled=!draft.length||failed.length>0;
  };
  $('dailyMealText').oninput=()=>{draft=[];$('dailyDraft').textContent='';$('dailyConfirmMeal').disabled=true};
  $('dailyConfirmMeal').onclick=()=>{const at=dayTime();if(!draft.length||!Number.isFinite(at)||at>Date.now()+60000)return;const rows=draft.map(m=>D.meal(m.food,m.grams,at,api.uid()));if(rows.some(m=>!m))return;data().meals.push(...rows);draft=[];$('dailyMealText').value='';$('dailyDraft').textContent='';$('dailyConfirmMeal').disabled=true;commit();api.flash('Confirmed meal entries recorded.')};
  $('dailySaveRefs').onclick=()=>{const refs={};for(const k of D.keys){const v=readNum('ref'+k);if(v!==null){if(!Number.isFinite(v)||v<=0){api.flash('Use positive reference values or leave blank.');return}refs[k]=v}}data().refs=refs;commit();api.flash('Personal reference values saved; not assessed as optimal.')};
 }
 function show(){for(const k of D.keys)$('ref'+k).value=data().refs[k]??'';openSection(section);render()}
 return {init,show,render,openPunch,openSection};
})();
