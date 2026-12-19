const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path');
const ctx=vm.createContext({});vm.runInContext(fs.readFileSync(path.join(__dirname,'../src/creatine-simulator.js'),'utf8'),ctx);
const run=s=>vm.runInContext(s,ctx),n=(a,b)=>assert(Math.abs(a-b)<1e-9);
n(run('CreatineSimulator.anchorPoints("d3")[2].total'),142.04);
n(run('CreatineSimulator.anchorPoints("stop")[1].total'),145.12);
n(run('CreatineSimulator.anchorPoints("maintenance")[3].total'),143.07);
for(const ceiling of [22,25,30]){
 n(run('CreatineSimulator.estimate("d3",28,'+ceiling+')'),run('CreatineSimulator.anchorPoints("d3")[2].pct'));
 n(run('CreatineSimulator.estimate("d20",6,'+ceiling+')'),run('CreatineSimulator.anchorPoints("d20")[1].pct'));
 assert(run('CreatineSimulator.estimate("d5",6,'+ceiling+') < CreatineSimulator.estimate("d10",6,'+ceiling+')'));
 assert(run('CreatineSimulator.estimate("d10",28,'+ceiling+') < '+ceiling));
}
assert.equal(run('CreatineSimulator.anchorPoints("d5").length'),0);
assert.equal(run('CreatineSimulator.anchorPoints("d10").length'),0);
assert.equal(run('CreatineSimulator.estimate("d20",7)'),null);
assert.equal(run('CreatineSimulator.estimate("d10",90)'),null);
assert.equal(run('CreatineSimulator.estimate("maintenance",35)'),null);
assert.equal(run('CreatineSimulator.estimate("stop",35)'),null);
assert.equal(run('CreatineSimulator.estimate("unreviewed",3)'),null);
assert.equal(run('CreatineSimulator.estimate("d5",3,999)'),null);
assert.equal(run('CreatineSimulator.intake("d20",365)'),7300);
assert.equal(run('CreatineSimulator.intake("maintenance",34)'),176);
assert.equal(run('CreatineSimulator.intake("stop",34)'),120);
assert.equal(run('CreatineSimulator.snapshot("d20",90,25).scenario'),null);
assert.equal(run('CreatineSimulator.snapshot("d5",7,25).observed'),null);
assert.equal(run('CreatineSimulator.snapshot("d3",14,25).observed.n'),9);
assert(run('CreatineSimulator.estimate("stop",34)<CreatineSimulator.estimate("stop",6)'));
assert.equal(run('CreatineSimulator.snapshot("d3",-1,25)'),null);
console.log('PASS: biopsy anchors, cohort arithmetic, dose interpolation assumptions, cumulative intake, study limits, no unknown-dose estimates');
