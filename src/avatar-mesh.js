// Procedural, non-clinical anatomical mesh. All dimensions are schematic.
const AvatarMesh=(()=>{
 const TAU=Math.PI*2;
 const mix=(a,b,t)=>a+(b-a)*t;
 function loft(rings,n=24){
   // Ring: center x, y, z, horizontal radius, depth radius.
   const vertices=[],faces=[];
   for(let i=0;i<rings.length;i++){
     const [x,y,z,rx,rz]=rings[i];
     for(let j=0;j<n;j++){const a=j*TAU/n;vertices.push([x+rx*Math.cos(a),y,z+rz*Math.sin(a)])}
   }
   for(let i=0;i<rings.length-1;i++)for(let j=0;j<n;j++){
     const k=i*n+j,l=i*n+(j+1)%n;
     faces.push([k,l,l+n,k+n]);
   }
   return {vertices,faces};
 }
 const shell=[
 loft([[0,.03,0,.02,.02],[0,.12,0,.23,.23],[0,.25,0,.40,.34],[0,.53,.01,.45,.39],[0,.73,.02,.40,.36],[0,.91,.03,.31,.28],[0,1.01,.015,.17,.20],[0,1.24,0,.19,.21],[0,1.40,0,.31,.25],[0,1.51,0,.61,.33],[0,1.64,0,.73,.39],[0,1.90,0,.69,.39],[0,2.18,0,.57,.34],[0,2.45,0,.49,.31],[0,2.73,0,.50,.33],[0,3.03,0,.57,.36],[0,3.26,0,.64,.39],[0,3.51,-.01,.59,.36],[0,3.70,-.01,.30,.24],[0,3.82,-.01,.02,.02]]),
 ];
 for(const s of [-1,1]){
   shell.push(loft([[s*.62,1.48,0,.09,.07],[s*.73,1.61,0,.24,.25],[s*.85,1.85,0,.23,.22],[s*.92,2.13,0,.19,.20],[s*.98,2.43,0,.15,.15],[s*1.02,2.57,.015,.16,.16],[s*1.08,2.76,.035,.17,.17],[s*1.14,3.05,.05,.13,.14],[s*1.17,3.28,.06,.09,.10],[s*1.19,3.45,.075,.13,.105],[s*1.21,3.66,.08,.105,.08],[s*1.22,3.79,.08,.03,.025]],20));
   shell.push(loft([[s*.28,3.42,-.015,.25,.27],[s*.30,3.68,0,.31,.34],[s*.33,4.00,0,.29,.30],[s*.35,4.42,.005,.25,.26],[s*.36,4.76,0,.19,.20],[s*.36,5.05,.01,.18,.18],[s*.37,5.25,0,.19,.21],[s*.38,5.49,-.025,.23,.26],[s*.38,5.86,-.03,.19,.23],[s*.38,6.16,0,.12,.16],[s*.38,6.47,.03,.105,.12],[s*.38,6.59,.14,.18,.29],[s*.38,6.74,.17,.19,.32],[s*.38,6.79,.17,.02,.04]],22));
 }
 function ellipsoid(p,r,n=20,m=12,shape=null){
    const rings=[];
    for(let i=0;i<=m;i++){const a=-Math.PI/2+i*Math.PI/m;const t=(Math.sin(a)+1)/2, k=Math.max(.002,Math.cos(a));const q=shape?shape(t):[1,1,0];rings.push([p[0],p[1]+r[1]*Math.sin(a),p[2]+q[2],r[0]*k*q[0],r[2]*k*q[1]])}
    return loft(rings,n)
 }
 function polygons(mesh,project,color,alpha,angle){
   const verts=mesh.vertices.map(project);
   const out=[];
   for(const f of mesh.faces){
      const a=verts[f[0]],b=verts[f[1]],c=verts[f[2]];
      const cross=(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
      if(cross>=0)continue;
      const p=mesh.vertices[f[0]],q=mesh.vertices[f[1]],r=mesh.vertices[f[2]];
      const u=q.map((x,i)=>x-p[i]),v=r.map((x,i)=>x-p[i]);
      const normal=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];
      const len=Math.hypot(...normal)||1;
      const nx=(normal[0]*Math.cos(angle)+normal[2]*Math.sin(angle))/len,
       ny=normal[1]/len,nz=(normal[2]*Math.cos(angle)-normal[0]*Math.sin(angle))/len;
      const light=.48+.52*Math.max(0,nx*.36+ny*.4-nz*.84);
      out.push({coords:f.map(i=>verts[i]),depth:f.reduce((z,i)=>z+verts[i][2],0)/f.length,color,alpha,light});
   }
   return out;
 }
 function draw(ctx,meshes,project,angle,shade){
   let faces=[];
   for(const m of meshes)faces.push(...polygons(m.mesh,project,m.color,m.alpha,angle));
   faces.sort((a,b)=>a.depth-b.depth);
   for(const f of faces){
     ctx.beginPath();ctx.moveTo(f.coords[0][0],f.coords[0][1]);
     for(let i=1;i<f.coords.length;i++)ctx.lineTo(f.coords[i][0],f.coords[i][1]);
     ctx.closePath();ctx.fillStyle=shade(f.color,f.light*1.32,f.alpha);ctx.fill();
     // Fine same-colour seam helps avoid gaps at low screen resolution.
     ctx.strokeStyle=ctx.fillStyle;ctx.lineWidth=.45;ctx.stroke();
   }
 }
 function drawShell(ctx,project,angle,shade,exterior){
    draw(ctx,shell.map(mesh=>({mesh,color:exterior?"#9cb6c9":"#7499aa",alpha:exterior?.98:.19})),project,angle,shade);
 }
 const tissueCache=new WeakMap();
 function tissueMesh(t){
   if(!tissueCache.has(t)){
     let shape=null;
     if(t.key==="lungs") shape=u=>[.65+.45*u,1,0];
     if(t.key==="heart")shape=u=>[1.2-.65*u,1.15-.55*u,.03*Math.sin(u*Math.PI)];
     if(t.key==="liver")shape=u=>[1.15-.38*u,.95,0];
     tissueCache.set(t,ellipsoid(t.p,t.r,18,12,shape));
   }
   return tissueCache.get(t);
 }
 function drawTissues(ctx,tissues,project,angle,shade,mapped,mapColor){
   draw(ctx,tissues.map(t=>({mesh:tissueMesh(t),color:mapped(t.key)?mapColor(t.key):t.color,alpha:mapped(t.key)?.96:.80})),project,angle,shade);
 }
 return {loft,ellipsoid,drawShell,drawTissues};
})();
