const gates=[[-14,-1.5],[14,-29.6],[0,-53.4],[14,-1.5]]
function gatePose(i){
 const [x,z]=gates[i],angle=0
 return [x-4.12*Math.sin(angle),z-4.12*Math.cos(angle),angle]
}
function onHouse(i,x,z,margin=0){
 const [cx,cz,a]=gatePose(i),s=Math.sin(a),c=Math.cos(a),u=x-cx,v=z-cz
 return Math.abs(u*c-v*s)<4.06+margin&&Math.abs(u*s+v*c)<3.15+margin
}
function temple(parent,x,z,tint,scale=1){
 const p=group(parent,x,0,z);p.scale.setScalar(scale)
 const teak=0x733327,trim=0xeeba61
 box(p,D,0,.36,0,7.9,.8,5.6);box(p,trim,0,.77,0,8,.07,5.7)
 for(let j=0;j<4;j++){box(p,teak,0,.1+j*.2,3.61-j*.248,3,.2,.47);box(p,trim,0,.2+j*.2,3.815-j*.248,3.02,.028,.06)}
 box(p,teak,0,2.52,-.55,7.45,3.5,4.24)
 for(let x of [-3.62,-1.72,1.72,3.62]){
   let q=group(p,x,0,2.54)
   cyl(q,teak,0,2.57,0,.131,3.61,.174,10)
   for(let h of [.95,1.1,3.94,4.12])cyl(q,G,0,h,0,.198,.089,.21,10)
 }
 for(let i of [-1,1]){
   box(p,D,2.65*i,2.4,1.645,1.65,2.68,.125)
   for(let k=-1;k<=1;k++)box(p,0xffc263,2.66*i+.44*k,2.53,1.73,.37,1.75,.075)
   for(let h of [1.67,2.87,3.47])box(p,trim,2.65*i,h,1.8,1.57,.07,.064)
   box(p,tint,i*1.45,2.25,1.763,.646,2.88,.135)
   box(p,G,i*1.45,2.25,1.84,.28,.28,.04).rotation.z=.785
   for(let k=0;k<6;k++)box(p,trim,i*(1.91+k*.29),1.25,2.59,.065,.83,.08)
   box(p,D,i*2.68,1.69,2.59,1.94,.12,.17)
 }
 box(p,0x291c26,0,2.19,1.62,2.34,2.85,.07);box(p,0xffd17c,0,2.26,1.69,1.91,2.8,.08)
 for(let j of [-1,0,1])box(p,teak,j*.94,2.3,1.76,.09,2.86,.09)
 for(let y of [3.8,4.03,4.22])box(p,y===4.03?tint:G,0,y,0,7.92,.159,5.82)
 for(let tier of [0,1]){
 let w=tier?3.42:4.51,h=tier?2.82:1.92,b=tier?5.06:4.15,d=tier?5.87:6.84,len=Math.hypot(w,h)
 for(let side of [-1,1]){
 let roof=group(p,side*w*.5,b+h*.5,0);roof.rotation.z=-side*Math.atan2(h,w)
 box(roof,tint,0,0,0,len+.2,.194,d)
 for(let j=0;j<19;j++)cyl(roof,j%4?0x5c3230:G,0,.107,-d/2+j*d/18,.038,len+.09,.038,6).rotation.z=PI/2
 for(let j of [-1,1]){box(roof,G,0,0,j*d/2,len+.41,.22,.135);box(roof,D,0,-.18,j*d/2,len+.21,.125,.15)}
 for(let j of [-1,1]){
 let f=group(p,w*side,b+.03,j*d*.5)
 for(let m=0;m<4;m++)cyl(f,G,side*(.138*m-.009*m*m),.064*m*m,0,.13-.034*m,.35,.16-.035*m,7).rotation.z=side*(-.81+m*.215)
 }}
 let shape=new T.Shape();shape.moveTo(-w,b);shape.lineTo(w,b);shape.lineTo(0,b+h);shape.closePath()
 let face=mesh(p,new T.ShapeGeometry(shape),tier?0x6f2524:tint,0,0,d/2-.066)
 for(let m=-4;m<=4;m++){let ht=(1-Math.abs(m)*.18)*h;box(p,trim,w*m*.173,b+ht*.43,d/2,.04,ht*.78,.1)}
 let med=group(p,0,b+h*.39,d/2+.07);box(med,G,0,0,0,.884,.884,.086).rotation.z=PI/4;box(med,tint,0,0,.06,.72,.72,.068).rotation.z=PI/4
 for(let j of [-1,1]){let tip=group(p,0,b+h,j*d*.5);cyl(tip,G,0,.31,0,.025,1,.175).rotation.x=.38*j}
 }
 for(let k of [-1,1]){let banner=group(p,k*3.04,3.39,2.875);box(banner,tint,0,0,0,.56,1.51,.038);box(banner,G,0,-.65,.026,.57,.077,.04);box(banner,G,0,0,.04,.286,.286,.047).rotation.z=PI/4}
 return p
}
function surroundings(s){
 let rig=group(s),plaza=group(s),paves=[0x927263,0x9a7765,0xa3826f],foliage=[0x1e5453,0x31756a,0x255452,0x37745b]
 s.background=new T.Color(0x0f3649);s.fog=new T.FogExp2(0x2a5f66,.0125)
 let bg=getComputedStyle($('#sky')).backgroundImage.match(/url\(["']?([^"')]+)["']?\)/)
 if(bg&&(location.protocol!=='file:'||bg[1].startsWith('data:'))){
 let tex=new T.TextureLoader().load(bg[1]);tex.wrapS=T.MirroredRepeatWrapping;tex.repeat.set(3,1);tex.colorSpace=T.SRGBColorSpace
 let panorama=mesh(s,new T.CylinderGeometry(105,105,104,64,1,true),new T.MeshBasicMaterial({map:tex,side:T.BackSide,fog:false}),0,6,-24);panorama.rotation.y=1.02
 }
 let water=box(s,0x14667a,0,-.59,-24,190,.25,190);water.material.roughness=.2
 promenade(s,plaza,rig);batch(plaza);batch(rig)
 const dots=[];for(let i=0;i<240;i++)dots.push((Math.random()-.5)*58,Math.random()*10,Math.random()*76-62)
 let geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(dots,3))
 let lights=put(s,new T.Points(geo,new T.PointsMaterial({color:0xffdf85,size:.052,transparent:true,opacity:.94})))
 return {plaza,lights}
}
function lobby(){
 if(exitGuard(lobby,'กลับเมือง'))return
 if(zone>=0)eventLog('ออก');stopFitting();destroyWorld();zone=-1;closeBox();tools();camStyle=1;startTune()
 stage.innerHTML='<canvas class="walk" id="street"></canvas><section hidden id="townFallback" class="center"><div class="panel"><h2>เมืองจารึกรัก</h2>'+paperDoll(outfit(visitor.look))+'<p>เครื่องนี้ไม่มี WebGL 2 • เลือกเรือนเพื่อทำกิจกรรมได้</p>'+grid(rooms.map((n,i)=>btn(n,'enter('+i+')')).join(''))+btn('ร้านค้า','shop()')+btn('แต่งตัว','wardrobe()')+btn('สิ้นสุดการชม','endVisit()')+'</div></section>'
 hud.innerHTML='<div class="glass status"><strong>เมืองจารึกรัก</strong><small id="lobbyMode">'+modeText()+'</small></div>'+'<div class="trail" id="trail">เดินตามทาง หรือแตะป้ายเรือนเพื่อเดินไปที่ประตู</div><div class="arrowpad"><span></span>'+['↑','','←','↓','→'].map((v,j)=>v?btn(v,'','','onpointerdown="keys.Key'+'W ASD'[j]+'=1" onpointerup="keys={}" onpointerleave="keys={}"'):'<span></span>').join('')+'</div><div class="dock glass">'+[['map','แผนที่','townMap()'],['bag','แต่งตัว','wardrobe()'],['book','สมุด','journal()'],['group','กลุ่ม','groupBox()'],['camera','ถ่ายภาพ','photo()'],['home','ทางออก','townExit()']].map(([k,l,f])=>btn(icon(k)+l,f)).join('')+'</div>'
 hud.innerHTML+=btn('แวะชม','viewStop(world.scenic)','sightBtn','id="sightBtn" hidden');installHUD();let el=$('#street'),r;try{r=renderer(el)}catch{el.hidden=true;$('#townFallback').hidden=false;return}
 let s=new T.Scene(),camera=new T.PerspectiveCamera(54,1,.09,230),sun=lighting(s);sun.intensity=1.26
 let {plaza,lights}=surroundings(s),player=avatar(s,visitor.look)
 let w=world={r,s,camera,el,player,others:new Map(),town:true,route:[],dest:-1,scenic:-1,x:0,z:11.1,angle:0,pitch:.29,dir:PI,goal:null,near:-1,zoom:1}
 let shadow=cyl(s,0x20141a,0,.104,0,.48,.014);shadow.scale.z=.68;shadow.material.transparent=true;shadow.material.opacity=.42
 function size(){let x=el.clientWidth,y=el.clientHeight;if(!x||!y)return;r.setSize(x,y,false);camera.aspect=x/y;camera.updateProjectionMatrix()}
 w.size=size;size()
 let drag=null
 el.onpointerdown=e=>{drag=[e.clientX,e.clientY,w.angle,w.pitch];el.setPointerCapture(e.pointerId)}
 el.onpointermove=e=>{if(drag){w.angle=drag[2]+(e.clientX-drag[0])*.007;w.pitch=Math.max(.17,Math.min(.66,drag[3]+(e.clientY-drag[1])*.005))}}
 el.onpointerup=e=>{if(drag&&Math.hypot(e.clientX-drag[0],e.clientY-drag[1])<6){
 for(let hit of pick(el,camera,s,e)){
 let obj=hit.object,i=findData(obj,'gate'),stop=findData(obj,'scenic'),npc=findData(obj,'local')
 if(i>=0){if(obj.parent.visible) {walkTo(i);break}continue}
 if(npc>=0&&w.people[npc]?.a.visible){localTalk(npc);break}
 if(stop>=0){wanderTo(stop);break}
 if(obj.parent===plaza){townRoute(w,hit.point.x,hit.point.z);break}
 }}
 drag=null}
 el.onpointercancel=()=>drag=null;el.onwheel=e=>{e.preventDefault();w.zoom=Math.max(.7,Math.min(1.36,w.zoom+e.deltaY*.001))}
 let last=0,foot=0
 function frame(t){
 if(world!==w)return;w.frame=requestAnimationFrame(frame);if(t-last<(quality?24:40)||document.hidden||modal.open||Mat.opened)return
 let dt=Math.min(.06,(t-last)/1000);last=t
 let a=+(keys.KeyD||keys.ArrowRight||0)-(keys.KeyA||keys.ArrowLeft||0),b=+(keys.KeyW||keys.ArrowUp||0)-(keys.KeyS||keys.ArrowDown||0)
 let sn=Math.sin(w.angle),cs=Math.cos(w.angle),vx=a*cs+b*sn,vz=a*sn-b*cs
 if(a||b){w.goal=null;w.route=[];w.dest=-1}
 if(w.goal){
 vx=w.goal[0]-w.x;vz=w.goal[1]-w.z
 if(Math.hypot(vx,vz)<.095){w.goal=w.route.shift();if(!w.goal&&w.dest>=4){let n=w.dest-4;w.dest=-1;if(n>=100)arriveAt(w,n);else viewStop(n);return}vx=0;vz=0}
 }
 let v=Math.hypot(vx,vz)
 if(v>.001){let speed=Math.min(v,dt*(movingFast(w)?9.4:w.goal?7.8:5.4)*(hasGear('shoes')?1.3:1))
 let nx=w.x+vx/v*speed,nz=w.z+vz/v*speed,ox=w.x,oz=w.z
 if(canStroll(nx,nz)){w.x=nx;w.z=nz}else if(canStroll(nx,w.z))w.x=nx;else if(canStroll(w.x,nz))w.z=nz
 if(w.goal&&ox===w.x&&oz===w.z){w.goal=null;w.route=[];w.dest=-1}
 w.dir=Math.atan2(vx,vz);if(t-foot>360){tone(123,.09,.033);foot=t}}
 w.near=-1;for(let i of [0,1,2,3]){let [x,z]=gates[i],distance=Math.hypot(w.x-x,w.z-z);if(distance<2.77)w.near=i;if(distance<1.16&&!w.sitting&&(!w.goal||w.dest===i)){if(i===3){if(!w.shopped){w.shopped=true;w.goal=null;w.route=[];w.dest=-1;shop();return}}else{enter(i);return}}if(i===3&&distance>2)w.shopped=false}
 player.position.set(w.x,.115,w.z);stride(w,t,v>.001,w.dir);shadow.position.set(w.x,.104,w.z)
 w.scenic=detours.findIndex(([x,z])=>Math.hypot(x-w.x,z-w.z)<3.9)
 let stop=$('#sightBtn');stop.hidden=w.scenic<0||!!w.talk;if(w.scenic>=0)stop.textContent='Enter / Space • แวะชม '+detours[w.scenic][2]
 let narrow=Math.min(1,Math.max(0,(1.04-camera.aspect)/.59))
 let street=narrow*Math.min(1,Math.max(0,(w.z-1)/6))*Math.max(0,1-Math.abs(w.x)/7)*Math.max(0,cs)
 let dist=7.4*w.zoom*(camera.aspect<1?1.15:1)+street*2.65
 let fov=54+street*14
 if(camera.fov!==fov){camera.fov=fov;camera.updateProjectionMatrix()}
 for(let v of s.children){if(v.userData.gate==null)continue;v.visible=true
 for(let k=1;k<=12;k++)if(onHouse(v.userData.gate,w.x-sn*dist*k/12,w.z+cs*dist*k/12,.26))v.visible=false}
 camera.position.set(w.x-sn*dist,1.34+Math.tan(w.pitch)*dist,w.z+cs*dist)
 camera.lookAt(w.x+2*sn-street*2.65,1.13,w.z-2*cs);camera.updateMatrixWorld()
 clearView(w)
 const project=(...a)=>worldPin(w,...a)
 $('#trail').textContent=w.near>=0?'กด Enter หรือ Space เพื่อเข้า • '+(rooms[w.near]||'ร้านค้า'):w.goal?'กำลังเดิน • กดปุ่มลูกศรเพื่อเปลี่ยนทาง':townHint(w)
 if(!still){lights.position.y=Math.sin(t*.0008)*.33;lights.rotation.y=t*.000024}
 showPeers(w,t,project);townLife(w,t);localPeople(w,t,project);playerTag(w);r.render(s,camera)
 }
 tools();frame(100);syncState();if(!visitor.flags.prologue)prologue()
}
function showPeers(w,t,project){
 for(let [id,o] of w.others)if(!peers[id]||peers[id].zone!==zone||blocked.has(id)||JSON.stringify(o.look)!==JSON.stringify(outfit(peers[id].look))){w.s.remove(o);free(o);o.tag.remove();w.others.delete(id)}
 for(let [id,v] of Object.entries(peers)){if(v.zone!==zone||blocked.has(id))continue;let o=w.others.get(id)
 if(!o){o=avatar(w.s,v.look);o.tag=document.createElement('span');o.tag.className='label';hud.append(o.tag);w.others.set(id,o)}
 let moving=Math.hypot(o.position.x-v.x,o.position.z-v.z)>.09
 o.position.lerp(new T.Vector3(v.x,w.town?.115:0,v.z),.26);o.rotation.y=PI-v.angle;o.pose(t,moving?(v.running?1.6:1):0,v.wave,false,v.sitting);o.tag.textContent=v.nick+(v.wave?' • สวัสดี':'');project(o.tag,o.position.x,2.52,o.position.z)
 }
}
function townExit(){openBox('ออกจากเมือง',row(rateButton()+btn('กลับหน้าหนังสือและเก็บความคืบหน้า','home()','main')+btn('สิ้นสุดการชมและล้างสมุดเครื่องนี้','endVisit()')))}
function walkTo(i){if(modal.open)closeBox();if(!world?.town)return i===3?shop():enter(i);if(i===3&&Math.hypot(world.x-gates[3][0],world.z-gates[3][1])<2.77)return shop();world.angle=0;world.pitch=.31;townRoute(world,...gates[i],i)}
