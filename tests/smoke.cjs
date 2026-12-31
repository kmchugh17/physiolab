const fs=require('fs'),vm=require('vm'),assert=require('assert');
const path=require('path'),root=path.resolve(__dirname,'..'); const html=fs.readFileSync(path.join(root,'index.html'),'utf8'),js=['registry.js','avatar-mesh.js','reference-pk.js','observation-history.js','creatine-simulator.js','model-catalog.js','simulator-ui.js','daily-ledger.js','daily-ui.js','app.js'].map(f=>fs.readFileSync(path.join(root,'src',f),'utf8')).join('\n');
const els={}; const styles={addColorStop(){}}; const ctx=new Proxy({}, {get(o,k){return o[k]||(k==='createRadialGradient'?()=>styles:()=>{})},set(o,k,v){o[k]=v;return true}});
function el(id){if(!els[id]){if(!html.includes('id="'+id+'"'))throw Error('Missing element: '+id);els[id]={id,value:'',innerHTML:'',textContent:'',hidden:false,classList:{toggle(){},add(){},remove(){}},getBoundingClientRect:()=>({width:600,height:610,left:0,top:0}),getContext:()=>ctx,showModal(){},close(){},setPointerCapture(){},setAttribute(){},removeAttribute(){}}}return els[id]}
for(const m of html.matchAll(/id="([^"]+)"/g))el(m[1]); let store={},frame;let context={document:{getElementById:el,querySelectorAll:()=>[],createElement:()=>({click(){}})},localStorage:{getItem:k=>store[k],setItem:(k,v)=>store[k]=v},performance:{now:()=>100},requestAnimationFrame:f=>frame=f,devicePixelRatio:1,Date,Math,Number,JSON,Intl,Map,Set,Array,Object,String,console,setTimeout:()=>1,clearTimeout(){},confirm:()=>true,Blob,URL}; vm.createContext(context);vm.runInContext(js,context);
assert.equal(els.count.textContent,'138 of 138 compounds');assert.equal(els.pageDaily.hidden,false);assert.equal(els.pageAvatar.hidden,true);els.navDaily.onclick();assert.equal(els.dailyCompoundsPanel.hidden,false);els.dailyTabNutrition.onclick();assert.equal(els.dailyNutritionPanel.hidden,false);assert.equal(els.dailyCompoundsPanel.hidden,true);els.dailyTabRecovery.onclick();assert.equal(els.dailyRecoveryPanel.hidden,false);els.dailyTabCompounds.onclick();assert.equal(els.dailyCompoundsPanel.hidden,false);assert.equal(els.pageDaily.hidden,false);assert(els.dailyCards.innerHTML.includes('Creatine monohydrate'));els.navAvatar.onclick();assert.equal(els.compoundName.textContent,'Creatine monohydrate');frame(200);assert.equal(els.pageAvatar.hidden,false);assert.equal(els.pageCompounds.hidden,true);els.navCompounds.onclick();assert.equal(els.pageAvatar.hidden,true);assert.equal(els.pageCompounds.hidden,false);assert.equal(els.timelineDisclosure.hidden,true);els.showCompoundAvatar.onclick();assert.equal(els.pageAvatar.hidden,false);els.quickIntake.onclick();assert.equal(els.pageIntakes.hidden,false);assert.equal(els.pageAvatar.hidden,true);els.navMeasurements.onclick();assert.equal(els.pageMeasurements.hidden,false);assert.equal(els.pageIntakes.hidden,true);els.navAvatar.onclick();assert.equal(els.pageAvatar.hidden,false);els.navSimulator.onclick();assert.equal(els.pageSimulator.hidden,false);assert.equal(els.pageAvatar.hidden,true);assert(els.simRows.innerHTML.includes("5 g/day"));assert(els.simValidationRows.innerHTML.includes("Preen et al."));assert(els.simValidationContext.innerHTML.includes("Co-interventions"));els.simDay.value="90";els.simHorizon.value="90";els.simDay.oninput();assert(els.simRows.innerHTML.includes("Not estimated"));els.simAvatar.onclick();assert.equal(els.pageAvatar.hidden,false);
vm.runInContext('select("caffeine"); renderAvatar(); view="cell"; renderAvatar(); view="shell"; renderAvatar(); view="anatomy";',context);
assert.equal(els.compoundName.textContent,'Caffeine');assert.equal(els.openSimulator.hidden,false);els.openSimulator.onclick();assert.equal(els.simCaffeine.hidden,false);assert.equal(els.simCreatine.hidden,true);assert.equal(els.pkContent.hidden,false);assert.equal(els.pkEmpty.hidden,true);els.pkScrub.value='5';els.pkScrub.oninput();assert(els.pkReadout.textContent.includes('50.0%'));els.simModel.value='creatine';els.simModel.onchange();assert.equal(els.simCreatine.hidden,false);assert.equal(els.simCaffeine.hidden,true);els.simModel.value='caffeine';els.simModel.onchange();els.simAvatar.onclick();assert.equal(els.pageAvatar.hidden,false);assert.equal(els.compoundName.textContent,'Caffeine');els.focusTissue.onclick();assert.equal(vm.runInContext('cameraZoom',context),2.45);els.home.onclick();assert.equal(vm.runInContext('cameraZoom',context),1);
els.demoToggle.onclick();assert.equal(els.exposureCount.textContent,0);
els.amount.value='100';els.unit.value='mg';els.at.value=vm.runInContext("isoLocal(Date.now()-3600000)",context);
els.logCompound.value='caffeine';els.record.onclick();assert.equal(els.exposureCount.textContent,1);
els.customName.value='Test custom';els.customCategory.value='Example';els.saveCompound.onclick();assert.equal(els.count.textContent,'139 of 139 compounds');
els.stackMap.onclick();vm.runInContext('renderAvatar()',context);
els.obsValue.value='65 bpm';els.obsType.value='Resting heart rate';els.obsAt.value=els.at.value;els.obsSource.value='manual';els.saveObs.onclick();assert(els.observed.innerHTML.includes('65 bpm'));assert(els.historyRows.innerHTML.includes('65 bpm'));assert.equal(els.historyChart.hidden,false);assert(els.historyPlot.innerHTML.includes('history-point'));assert(els.historyIntakes.innerHTML.includes('Caffeine'));
const saved=JSON.parse(store['physiolab-avatar-v3']);assert.equal(saved.logs.length,1);assert.equal(saved.observations.length,1);assert.equal(saved.custom.length,1);console.log('PASS: initial rendering, view modes, log, custom compound, recent map, observation storage');


(async ()=>{
  els.statusFilter.value='mapped';els.statusFilter.onchange();assert.equal(els.count.textContent,'47 of 139 compounds');
  els.statusFilter.value='pending';els.statusFilter.onchange();assert.equal(els.count.textContent,'92 of 139 compounds');
  els.catalogReset.onclick();
  els.search.value='quercetin';els.search.oninput();assert.equal(els.count.textContent,'1 of 139 compounds');
  els.catalogReset.onclick();
  vm.runInContext('select("quercetin"); renderAvatar();',context);
  assert.equal(els.evidence.textContent,'Pending review');assert.equal(els.openSimulator.hidden,true);assert.equal(els.openCompoundSimulator.hidden,true);assert(els.compoundModelStatus.textContent.includes('No reviewed'));
  assert.equal(vm.runInContext('current().organs.length',context),0);
  els.registryBtn.onclick();assert(els.registrySummary.textContent.includes('47 mapped'));
  els.registryFile.files=[{text:async()=>JSON.stringify({schema_version:3,records:[{id:"new_test",name:"New external candidate",category:"Test",organs:["brain"],review_status:"mapped_reference",action:"User supplied"},{id:"creatine",name:"Creatine monohydrate"}]})}];
  await els.registryFile.onchange();
  assert.equal(vm.runInContext('registry().length',context),140);
  assert.equal(vm.runInContext('registry().find(x=>x.name==="New external candidate").organs.length',context),0);
  assert.equal(vm.runInContext('registry().find(x=>x.name==="New external candidate").custom',context),true);
  const v2={version:2,profile:{name:"Test",age:"",weight:"",height:"",sex:""},custom:[],logs:[{compound:"creatine",at:Date.now()-100000,amount:1,unit:"g",note:"Test"}],observations:[]};
  els.importFile.files=[{text:async()=>JSON.stringify(v2)}];await els.importFile.onchange();assert.equal(vm.runInContext('state.version',context),3);assert.equal(vm.runInContext('state.logs.length',context),1);
  els.navDaily.onclick();assert.equal(els.pageDaily.hidden,false);
  vm.runInContext('DailyUI.openPunch("vitc")',context);
  els.dailyPunchAmount.value="45";els.dailyPunchUnit.value="mg";els.dailyPunchSave.onclick();
  assert(els.dailyCards.innerHTML.includes("Creatine monohydrate"));assert(vm.runInContext('state.logs.some(e=>e.compound==="vitc"&&e.amount===45)',context));
  els.dailyAddFood.onclick();els.foodName.value="Test food";els.foodBarcode.value="00123";els.foodBasis.value="100";els.foodKcal.value="150";els.foodProtein.value="10";els.foodCarbs.value="20";els.foodFat.value="3";els.foodSave.onclick();
  els.dailyGrams.value="200";els.dailyRecordFood.onclick();assert(els.dailyMacros.innerHTML.includes("300"));
  els.dailyMealText.value="50 g Test food";els.dailyParse.onclick();assert.equal(els.dailyConfirmMeal.disabled,false);els.dailyConfirmMeal.onclick();assert(els.dailyMeals.innerHTML.includes("50 g"));
  els.dailyJournal.value="Training felt fine";els.dailySleep.value="7";els.dailySaveJournal.onclick();assert(els.dailyJournalHistory.innerHTML.includes("Training felt fine"));
  const dailyBackup=JSON.parse(store["physiolab-avatar-v3"]);assert.equal(dailyBackup.daily.foods.length,1);assert.equal(dailyBackup.daily.meals.length,2);
  els.importFile.files=[{text:async()=>JSON.stringify(dailyBackup)}];await els.importFile.onchange();
  assert.equal(vm.runInContext('state.daily.meals.length',context),2);assert.equal(vm.runInContext('state.daily.foods[0].barcode',context),"00123");
  console.log("PASS: filters, import quarantine, V2 migration, punchcard, weighed food, text match, journal and daily backup");
})().catch(e=>{console.error(e);process.exitCode=1});
