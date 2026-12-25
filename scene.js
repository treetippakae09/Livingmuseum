// Original parametric models. Units in the walking scene are approximately metres.
const T=THREE,PI=Math.PI, TAU=PI*2, G=0xe5ae54,D=0x531e16,W=0xffefd2,J=0x198e88,R=0x9c2d22,black=0x172833;
const around=(n,fn)=>{for(let i=0;i<n;i++)fn(i,i*TAU/n)};
function put(p,o,x=0,y=0,z=0){p.add(o);o.position.set(x,y,z);return o}
function group(p,...xyz){return put(p,new T.Group(),...xyz)}
function mesh(p,geo,c,...xyz){let mat=c.isMaterial?c:new T.MeshStandardMaterial({color:c,roughness:c===G?.34:.7,metalness:c===G?.32:.05});let m=put(p,new T.Mesh(geo,mat),...xyz);return m}
const box=(p,c,x,y,z,w,h,d)=>mesh(p,new T.BoxGeometry(w,h,d),c,x,y,z)
function ball(p,c,x,y,z,w,h=w,d=w){let o=mesh(p,new T.SphereGeometry(1,14,10),c,x,y,z);o.scale.set(w,h,d);return o}
function cyl(p,c,x,y,z,r,h,r2=r,n=24){return mesh(p,new T.CylinderGeometry(r,r2,h,n),c,x,y,z)}
function ring(p,c,x,y,z,r,t,arc=TAU){let o=mesh(p,new T.TorusGeometry(r,t,7,48,arc),c,x,y,z);o.rotation.x=-PI/2;return o}
function bloom(p,r=1,step=4,color=W){
 let f=group(p);f.scale.setScalar(r);if(step>3)cyl(f,0x79934c,0,-.65,0,.046,1.3);
 if(step>1)ball(f,G,0,.08,0,.23,.17,.23)
 around(step<3?1:16,(i,a)=>{let q=group(f);q.rotation.y=a;let m=ball(q,color,0,i%2?.14:.06,.36,.17,.065,.39);m.rotation.x=step===1?0:i%2?-.6:-.26});return f
}
function spire(p,x,y,z,s=1){
 let a=group(p,x,y,z);a.scale.setScalar(s);box(a,D,0,.35,0,.59,.69,.59)
 for(let i of [-1,1])for(let j of [-1,1]){cyl(a,G,i*.31,.38,j*.31,.036,.76);box(a,G,0,.34,j*.3,.24,.52,.03)}
 for(let i=0;i<5;i++){let w=.84-i*.135;cyl(a,G,0,.78+i*.15,0,w*.43,.19,w*.9,4).rotation.y=PI/4;cyl(a,R,0,.81+i*.15,0,w*.42,.135,w*.82,4).rotation.y=PI/4}
 cyl(a,G,0,1.75,0,.007,.75,.1);ball(a,G,0,1.58,0,.1);return a
}
function palace(p,n=4){
 if(n>0){for(let i=0;i<3;i++){box(p,i%2?G:W,0,.13+i*.22,0,4.1-i*.61,.23,4.1-i*.61)}
 around(4,(i,a)=>{let u=group(p);u.rotation.y=a;for(let j=0;j<7;j++)box(u,0xce8041,0,.05+j*.085,2.36-.142*j,.65,.10,.22)})}
 if(n>1)spire(p,0,.69,0,1.37)
 if(n>2)for(let x of [-1,1])for(let z of [-1,1]){spire(p,x*1.15,.69,z*1.15,.66);spire(p,x*1.79,.24,z*1.79,.46)}
 if(n>3){box(p,J,0,-.04,0,5.45,.1,5.45);around(4,(i,a)=>{let q=group(p);q.rotation.y=a;for(let j of [-1,1]){let b=group(q,j*1.28,.09,2.35);ball(b,G,0,.08,0,.18,.08,.09);ball(b,G,.14,.21,0,.05,.16,.045).rotation.z=-.35;ball(b,W,.21,.35,0,.08,.05,.04);cyl(b,G,.3,.35,0,0,.12,.04).rotation.z=-PI/2}})}
}
function mountain(p,mode='world',hi=''){
 let half=mode==='cut',arc=half?PI:TAU
 if(mode==='layers'){let levels=[4,1,6,16,4],y=0;levels.forEach((n,i)=>{for(let j=0;j<n;j++){let u=cyl(p,[R,J,G,0x65c7dc,0xae91ee][i],0,y,0,1.84-y*.22,.065);u.userData.name=['อบายภูมิ ๔','มนุษยภูมิ','สวรรค์ ๖ ชั้น','รูปภูมิ ๑๖ ชั้น','อรูปภูมิ ๔ ชั้น'][i]+' • '+(j+1);y+=.147}y+=.18});return}
 let a=group(p);if(half)a.rotation.y=0;
 function tag(o,k){o.userData.name=k;if(k.includes(hi)&&hi)o.material.emissive.set(0xc36d19);return o}
 tag(mesh(a,new T.CylinderGeometry(2.8,2.8,.15,64,1,-PI/2,arc),J,0,0,0),'มหานทีสีทันดรและมหาสมุทร')
 tag(ring(a,G,0,.12,0,2.78,.07,arc),'กำแพงจักรวาล')
 around(3,(i,b)=>tag(cyl(a,0xb45f32,.36*Math.sin(b),.39,.36*Math.cos(b),.17,.78,.31,8),'ตรีกูฏ '+(i+1)))
 tag(cyl(a,G,0,1.26,0,.61,1.15,.32,9),'เขาพระสุเมรุ');spire(a,0,1.84,0,.63).userData.name='ดาวดึงส์'
 around(7,i=>{let m=tag(ring(a,i%2?0x61986a:0x88afa0,0,.14,0,.7+.2*i,.084,arc),'สัตตบริภัณฑ์ '+(i+1));m.scale.z=5-i*.52})
 around(4,(i,b)=>{let x=2.32*Math.sin(b),z=-2.32*Math.cos(b);if(half&&z>0)return;tag(cyl(a,0x92b56d,x,.15,z,.29,.13,.38,5+i),'ทวีป • '+['อุตตรกุรุทวีป (เหนือ)','ปุพพวิเทหทวีป (ตะวันออก)','ชมพูทวีป (ใต้)','อปรโคยานทวีป (ตะวันตก)'][i])})
 tag(ball(p,0xf7a42d,-2,1.86,0,.24),'ดวงอาทิตย์');tag(ball(p,W,2,1.86,0,.2),'ดวงจันทร์')
}
function instrument(p,k){
 if(k===0){box(p,G,0,.04,0,1.2,.08,.7);cyl(p,D,0,.28,0,.22,.5,.42)
 for(let i=-10;i<=10;i++){let y=.56+i*i*.0045,x=i*.14;box(p,R,x,y,0,.15,.37,1.05);box(p,G,x,y-.106,0,.15,.04,1.07);box(p,i%2?0xba6930:0xe4a763,x,y+.24,0,.126,.08,1.3-i*.018).userData.pad=Math.floor((i+10)/5.26)}
 }else if(k===1||k===5){let g=group(p,0,k===5?.32:0,0);if(k===5)g.rotation.x=PI/2
 for(let j of [.87,1.56])for(let h of [.1,.41])ring(g,D,0,h,0,j,.047,PI*1.67).rotation.z=-PI*.33
 for(let i=0;i<16;i++){let a=i*.337-2.53,u=group(g);u.rotation.y=a; cyl(u,D,0,.27,-1.54,.035,.54);let b=cyl(u,G,0,.4,-1.2,.19,.115,.18);b.userData.pad=Math.floor(i/4);ball(u,G,0,.465,-1.2,.087,.076,.087).userData.pad=b.userData.pad}
 }else if(k===3){for(let i of [-1,1]){let u=group(p,i*.65,.22,0);u.rotation.z=-i*.45;cyl(u,G,0,0,0,.19,.41,.5).userData.pad=i<0?0:1;ring(u,G,0,-.19,0,.5,.045);ring(u,R,0,.29,0,.12,.04).rotation.x=0}}
 else{for(let i of k===4?[0]:[-1,1]){let u=group(p,i*.78,.9,0);box(p,D,i*.78,.12,0,1.25,.23,.91);if(!i)u.rotation.z=PI/2;else u.rotation.x=.3;ball(u,R,0,0,0,.681,1.26,.681);around(22,(j,a)=>{let v=group(u);v.rotation.y=a;for(let z of [-1,1])cyl(v,G,0,z*.4,.615,.016,.84).rotation.x=-z*.19});for(let j of [-1,1]){cyl(u,W,0,j*.81,0,.55,.06).userData.pad=i===1?1:0;ring(u,G,0,j*.808,0,.54,.04);cyl(u,black,0,j*.848,0,.145,.014)}u.children[0].scale.y=1.1}}
}
function shrine(p,k){box(p,D,0,.12,0,3.8,.24,2.4);box(p,W,0,.78,0,2.7,1.18,1.8)
 if([0,1,4].includes(k)){for(let j of [-1,1])box(p,k===1?0x54678b:R,j*.72,1.88,0,1.98,.16,2.3).rotation.z=-j*.66
 if(k===1){box(p,G,0,2.69,0,.08,.68,.08);box(p,G,0,2.78,0,.42,.08,.08)}
 else for(let j of [-1,0,1])cyl(p,G,j*1.54,j?1.53:2.55,0,0,.67,.1)
 }else if(k===5){for(let j=0;j<7;j++)box(p,j%2?G:0xc76147,0,1.48+j*.22,0,2.22-j*.27,.24,1.62-j*.17)}
 else{ball(p,k===2?J:G,0,1.36,0,.85,.83,.85);for(let j of [-1,1]){cyl(p,W,j*1.24,1.2,0,.19,2.23);ball(p,G,j*1.24,2.32,0,.2,.29,.2)}cyl(p,G,0,2.25,0,0,.52,.09)}
 for(let j of [-1,0,1]){box(p,k===4?R:D,j*.77,.7,.92,.36,.96,.055);box(p,G,j*.77,.76,.96,.035,.8,.03)}
}
function person(p,elder=false,c=J){let q=group(p);let skin=0xd7945c,hair=elder?0xece4cf:black
 for(let j of [-1,1]){cyl(q,black,j*.15,.34,0,.14,.57,.1);ball(q,D,j*.15,.083,.05,.126,.093,.18);let a=group(q,.3*j,1.13,0);a.rotation.z=j*(elder&&j===1?1.12:.23);cyl(a,elder?W:c,0,-.2,0,.103,.43);ball(a,skin,0,-.45,0,.091,.126,.091);if(j===1)q.hand=a}
 cyl(q,elder?W:c,0,.88,0,.32,.7,.27);cyl(q,G,0,.64,0,.296,.07);ball(q,skin,0,1.52,0,.34,.363,.335);ball(q,hair,0,1.697,-.055,.358,.282,.353)
 for(let j of [-1,1]){ball(q,skin,.325*j,1.51,0,.06,.09,.06);ball(q,black,j*.133,1.52,.308,.027,.039,.018);if(elder){let o=ring(q,0x573722,j*.139,1.52,.33,.096,.011);o.rotation.x=0;ball(q,hair,.135*j,1.64,.293,.074,.02,.02)}}
 let m=ring(q,D,0,1.433,.318,.061,.012,PI);m.rotation.x=PI;return q
}
function model(p,key,n,mode){
 switch(key){
 case 'mount':mountain(p,mode,n);break
 case 'palace':palace(p,n);break
 case 'heaven':cyl(p,J,0,.15,0,1.52,.24,1.35);spire(p,0,.28,0,1.4);around(n===0?4:n+1,(i,a)=>spire(p,1.2*Math.sin(a),.28,1.2*Math.cos(a),.43));if(mode==='light'){let f=bloom(p,.75,3,0xffbb60);f.position.set(0,1,1)}break
 case 'faith':shrine(p,n);break
 case 'flower':if(!n){around(5,(i,b)=>{let v=group(p);v.rotation.y=b;ball(v,W,0,.1,.55,.17,.08,.41)});ball(p,G,0,0,0,.12)}else bloom(p,1,n);break
 case 'band':instrument(p,n);break
 case 'guide':person(p,true);break
 case 'clock':{let u=group(p,0,1.15,0);u.rotation.x=PI/2;cyl(u,G,0,0,0,1.18,.15);cyl(u,black,0,.1,0,1.1,.1);around(24,(i,a)=>ball(u,G,.96*Math.sin(a),.165,.96*Math.cos(a),i%3?.024:.062));let l=group(u);l.rotation.y=-PI/2;box(l,G,0,.17,-.4,.07,.04,.9);break}
 case 'book':for(let i of [-1,1]){let q=group(p,i*.67,.25,0);q.rotation.z=i*.24;box(q,D,0,0,0,1.44,.14,2);box(q,W,0,.11,0,1.34,.18,1.86);for(let j=-3;j<=3;j++)box(q,D,0,.21,j*.185,1,.012,.04)}break
 case 'circle':cyl(p,0xbd6736,0,0,0,2.6,.08);around(4,(i,a)=>{let u=group(p);u.rotation.y=a;let l=group(u,0,.06,1.58);l.scale.setScalar(.56);instrument(l,i)});break
 }
}
function renderer(el){let r=new T.WebGLRenderer({canvas:el,alpha:true,antialias:quality>0,preserveDrawingBuffer:true});r.setPixelRatio(Math.min(devicePixelRatio,[.8,1.35,2][quality]));return r}
function lighting(s){s.add(new T.HemisphereLight(0xffebcd,0x9baec6,1.86));let sun=put(s,new T.DirectionalLight(0xffdeaa,2.18),4,7,4);return sun}
function free(s){s?.traverse(m=>{m.geometry?.dispose();m.material?.map?.dispose();m.material?.dispose()})}
function pick(canvas,camera,scene,e){let b=canvas.getBoundingClientRect(),ray=new T.Raycaster();ray.setFromCamera(new T.Vector2((e.clientX-b.left)/b.width*2-1,1-(e.clientY-b.top)/b.height*2),camera);return ray.intersectObjects(scene.children,true)}
function dispose(r,s){free(s);r?.dispose();r?.forceContextLoss()}
let preview=null
function dropPreview(){if(preview){dispose(preview.r,preview.s);preview=null}}
function showModel(key,n=4,mode='',target='#model',click=null){
 let previous=preview?.r.domElement;dropPreview();let el=$(target);if(!el)return;
 if(previous===el){let fresh=el.cloneNode();el.replaceWith(fresh);el=fresh}
 let r;try{r=renderer(el)}catch{el.replaceWith(document.createTextNode('อุปกรณ์นี้ไม่รองรับ WebGL 2 • ใช้คำอธิบายใต้ภาพเพื่อทำกิจกรรม'));return}
 let s=new T.Scene(),camera=new T.PerspectiveCamera(36,1,.01,150),p=group(s);lighting(s);model(p,key,n,mode);
 let bounds=new T.Box3().setFromObject(p),center=bounds.getCenter(new T.Vector3()),d=bounds.getSize(new T.Vector3());p.position.sub(center)
 let turn=mode==='top'?0:.32,tilt=mode==='top'?1.565:mode==='layers'?.1:key==='flower'||key==='band'&&n===1?.85:.39,zoom=key==='band'&&n===1&&arc?.68:1
 function draw(){let w=el.clientWidth,h=el.clientHeight;if(!w||!h)return;if(r.getSize&&r.getSize(new T.Vector2()).x!==w||!r.getSize||r.getSize(new T.Vector2()).y!==h)r.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();let dist=Math.max(d.x/camera.aspect,d.y,d.z,.4)*2.17*zoom;camera.position.set(Math.sin(turn)*Math.cos(tilt)*dist,Math.sin(tilt)*dist,Math.cos(turn)*Math.cos(tilt)*dist);camera.lookAt(0,0,0);r.render(s,camera);if(arc)arcLayout({s,p,camera})}
 let pos;el.onpointerdown=e=>{pos=[e.clientX,e.clientY,turn,tilt];el.setPointerCapture(e.pointerId)}
 el.onpointermove=e=>{if(pos){turn=pos[2]-(e.clientX-pos[0])*.012;tilt=Math.max(-.4,Math.min(1.565,pos[3]+(e.clientY-pos[1])*.01));draw()}}
 el.onpointerup=e=>{if(pos&&Math.hypot(e.clientX-pos[0],e.clientY-pos[1])<6){let hit=pick(el,camera,s,e)[0]?.object;while(hit){if(hit.userData.name){if(!muted)say(hit.userData.name);notify(hit.userData.name);break}if(hit.userData.pad!==undefined||!hit.parent){click?.(hit.userData.pad??0);break}hit=hit.parent}}pos=null}
 el.onwheel=e=>{e.preventDefault();zoom=Math.max(.45,Math.min(2,zoom+e.deltaY*.001));draw()}
 preview={s,r,p,camera,draw,rotate:()=>{turn+=.5;draw()}};draw()
}

// Combine static surfaces by material into a small set of draw calls.
function batch(p){
 p.updateWorldMatrix(true,true);let inv=p.matrixWorld.clone().invert(),map=new Map()
 p.traverse(o=>{if(!o.isMesh||o.material.map)return;let c=o.material.color.getHex();let b=map.get(c)||[[],[]];map.set(c,b);let a=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();a.applyMatrix4(new T.Matrix4().multiplyMatrices(inv,o.matrixWorld))
 for(let j of [0,1]){let v=a.attributes[j?'normal':'position'].array;for(let value of v)b[j].push(value)}a.dispose()})
 free(p);p.clear();map.forEach(([pts,normals],c)=>{let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pts,3));g.setAttribute('normal',new T.Float32BufferAttribute(normals,3));mesh(p,g,c)})
}
let world=null,keys={},quality=innerWidth<760?0:1,camStyle=0,still=false
const spots=[[[-6,3],[0,-7.3],[6,-4],[6.45,4.05],[-5.73,7.47]],[[-6,3],[6,3],[0,-.75],[0,-7.95],[-5.73,7.47]]]
function destroyWorld(){keys={};if(world){cancelAnimationFrame(world.frame);dispose(world.r,world.s);world=null}}
function setupWorld(){
 destroyWorld();let el=$('#walk'),r;try{r=renderer(el)}catch{el.hidden=true;$('#fallback').hidden=false;return}
 let s=new T.Scene(),camera=new T.PerspectiveCamera(63,1,.09,85),sun=lighting(s),rig=group(s)
 const wood=0x713d27,plank=0x955338
 s.fog=new T.FogExp2(0x10344b,.021)
 // Photograph-free scenic backdrop on a rotating panorama beyond the open rails
 let bg=getComputedStyle($('#sky')).backgroundImage.match(/url\(["']?([^"')]+)["']?\)/)
 if(bg&&(location.protocol!=='file:'||bg[1].startsWith('data:'))){
 let panorama=new T.TextureLoader().load(bg[1]);panorama.wrapS=T.MirroredRepeatWrapping;panorama.repeat.set(4,1);panorama.colorSpace=T.SRGBColorSpace
 let backdrop=mesh(s,new T.CylinderGeometry(36,36,33,72,1,true),new T.MeshBasicMaterial({map:panorama,side:T.BackSide,fog:false}),0,5,0);backdrop.rotation.y=.44
 }
 function lightTexture(c1,c2){
 let tile=document.createElement('canvas');tile.width=tile.height=96;let g=tile.getContext('2d'),radial=g.createRadialGradient(48,48,0,48,48,48);radial.addColorStop(0,c1);radial.addColorStop(1,c2);g.fillStyle=radial;g.fillRect(0,0,96,96);return new T.CanvasTexture(tile)
 }
 let halo=lightTexture('#ffb44faa','#ff840000'),shade=lightTexture('#140701de','#14070100')
 function shadow(x,z,w,h){let a=mesh(s,new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:shade,transparent:true,depthWrite:false}),x,.048,z);a.rotation.x=-PI/2;return a}
 let movingShadow=shadow(0,0,1.45,1.05)
 
 const floor=box(s,0x42201a,0,-.1,0,14,.18,16);floor.name='floor'
 let board=document.createElement('canvas');board.width=1024;board.height=512;let ctx=board.getContext('2d')
 for(let i=0;i<16;i++){ctx.fillStyle='hsl('+(18+Math.random()*6)+' 46% '+(24+Math.random()*10)+'%)';ctx.fillRect(0,i*32,1024,31);for(let j=0;j<48;j++){ctx.fillStyle=j%2?'#1d0c061a':'#ffc49113';ctx.fillRect(Math.random()*1100-180,i*32+Math.random()*31,Math.random()*300,Math.random()*1.4)}}
 let tex=new T.CanvasTexture(board);tex.colorSpace=T.SRGBColorSpace;tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.repeat.set(2,3);tex.anisotropy=4;floor.material.map=tex;floor.material.color.set(0xffffff)
 for(let j of [-1,1]){
 for(let k=-8;k<=8;k+=4){let a=group(rig,j*6.75,0,k);cyl(a,wood,0,2.5,0,.21,5,.3,10)
 for(let y of [.18,.32,3.62,4.14,4.35])cyl(a,G,0,y,0,.34,.076,.34,10)
 for(let i of [-1,1])box(a,wood,0,4.08,i*.65,.21,1.93,.2).rotation.x=i*.85}
 for(let k=-8;k<8;k+=.42)box(rig,D,j*6.68,.47,k,.082,.92,.09)
 for(let y of [.18,.88,4.56]){box(rig,plank,j*6.68,y,0,.24,.16,16);box(rig,G,j*6.68,y+.094,0,.16,.03,16)}
 for(let k=-6.5;k<6.6;k+=.42)box(rig,D,k,.47,j*7.89,.082,.92,.09)
 box(rig,wood,0,.92,j*7.88,13.8,.14,.2)
 box(rig,0x43231c,j*3.7,5.95,0,8.2,.23,17).rotation.z=-j*.34
 for(let z=-8;z<=8;z+=4){box(rig,wood,0,4.68,z,14,.32,.34);box(rig,G,0,4.51,z,14,.05,.26);box(rig,wood,3.6*j,5.78,z,7.8,.3,.22).rotation.z=-j*.34}
 }
 for(let x of [-5.6,-2.6,2.6,5.6])for(let z of [-6,-1.8,3.6,7]){let u=group(rig,x,3.64,z);
 let light=put(s,new T.Sprite(new T.SpriteMaterial({map:halo,depthWrite:false,blending:T.AdditiveBlending,opacity:.57})),x,3.65,z);light.scale.set(1.9,2.1,1);cyl(u,G,0,.59,0,.018,1.2);cyl(u,0xffdc82,0,0,0,.235,.56,.26,6)
 for(let j of [-1,1])cyl(u,G,0,j*.31,0,.28,.09,.28,6)
 cyl(u,R,0,-.5,0,.045,.37,.08);around(6,(i,a)=>cyl(u,D,.24*Math.sin(a),0,.24*Math.cos(a),.015,.58))}
 for(let x of [-3.6,3.6])for(let z of [-4,3])put(s,new T.PointLight(0xffad4e,13,9),x,3.15,z)
 // Woven runner and geometric inlays
 for(let i=0;i<3;i++)box(rig,[G,D,zone?0x802827:0x10514e][i],0,.001+i*.005,0,2.4-.12*i,.01,15.9)
 for(let i=-7;i<=7;i++){box(rig,G,0,.022,i,.31,.01,.31).rotation.y=.785;box(rig,D,0,.032,i,.24,.009,.24).rotation.y=.785;for(let j of [-1,1])box(rig,G,j*.92,.022,i,.09,.01,.09).rotation.y=.785}
 let objects=[],targets=spots[zone];targets.forEach(([x,z],i)=>{
 shadow(x,z,i===4?2.2:3.65,i===4?1.5:3.3)
 let q=group(s,x,0,z),a=group(q,0,.94,0),num=zone*4+i
 if(i===4){if(!zone){a.position.y=0;avatar(a,oldLook,true);q.rotation.y=.56}else{a.position.y=.09;drumTeacher(a);a.scale.setScalar(.78);q.rotation.y=.5}}
 else{
 let mat=num===6; if(!mat){cyl(q,D,0,.39,0,.58,.78,.85,8);for(let y of [.11,.73,.93])cyl(q,G,0,y,0,y===.11?.91:1.17,.06,undefined,12);cyl(q,wood,0,.84,0,1.18,.16,1.18,12)}
 a.position.y=mat?.06:.99;let k=['book','mount','faith','flower','band','clock','circle','palace'][num]
 model(a,k,[4,'',0,4,0,0,0,4][num]);a.scale.setScalar([.61,.395,.52,1,.65,.69,.78,.405][num]);if(num===3)a.position.y=1.66
 if(num===0||num===4||num===5)q.rotation.y=x<0?.58:-.58
 }
 if(i!==4||zone)batch(q);q.userData.station=i;objects.push(q)
 })
 if(zone===1){buildingSign(s,'โซน 3 • วิเศษสุดเครื่องกระดาษ','#743e1b',3.77,-10.19,4.24,.8).userData.portal=true;for(let j of [-1,1])box(rig,verm,j*1.48,1.63,-7.13,.24,3.27,.28);box(rig,G,0,3.26,-7.13,3.62,.235,.34);box(rig,0xe69c4a,0,1.52,-7.28,2.79,3.07,.12);box(rig,D,0,1.52,-7.18,.046,3.07,.09)}
 batch(rig);rig.scale.set(1.55,1,1.5);floor.scale.set(1.55,1,1.5)
 let corners=group(s)
 for(let h of [-1,1])for(let j of [-1,1]){
 let a=group(corners,8.57*h,0,j*7.76)
 for(let u of [-1,1])box(a,D,0,.22,u*.87,.6,.44,.14)
 box(a,wood,0,.49,0,.88,.14,2.38)
 cyl(a,J,0,.49,1.65,.31,.89,.192)
 bloom(a,.49,3,zone?G:0xf7afbe).position.set(0,1.32,1.65)
 }
 batch(corners)
 let actor=zone?group(s):avatar(s,oldLook,true);if(zone)drumTeacher(actor);actor.visible=false
 let player=avatar(s,visitor.look),others=new Map(),w=world={r,s,el,camera,actor,player,objects,movingShadow,x:0,z:9.88,angle:0,pitch:.13,goal:null,near:-1,others,targets}
 function size(){let x=el.clientWidth,y=el.clientHeight;if(!x||!y)return;r.setSize(x,y,false);camera.aspect=x/y;camera.updateProjectionMatrix()}
 size();w.size=size;let drag=null
 el.onpointerdown=e=>{if(story)return;drag=[e.clientX,e.clientY,w.angle,w.pitch];el.setPointerCapture(e.pointerId)}
 el.onpointermove=e=>{if(!drag)return;w.angle=drag[2]+(e.clientX-drag[0])*.006;w.pitch=Math.min(.86,Math.max(-.42,drag[3]-(e.clientY-drag[1])*.005))}
 el.onpointerup=e=>{if(drag&&Math.hypot(e.clientX-drag[0],e.clientY-drag[1])<6){let hit=pick(el,camera,s,e).find(h=>h.object.userData.portal||h.object===floor||stationOf(h.object));if(hit){if(hit.object.userData.portal)return onward(1);if(hit.object===floor)w.goal=[hit.point.x,hit.point.z];else focusAt(stationOf(hit.object).userData.station)}}drag=null}
 let last=0,foot=0
 function stationOf(o){while(o&&!objects.includes(o))o=o.parent;return o}
 function can(x,z){return Math.abs(x)<9.73&&Math.abs(z)<11.13&&targets.every(([a,b],i)=>Math.hypot(a-x,b-z)>(i===4?.72:i===2&&zone?1.99:1.34))}
 function frame(t){
 if(w!==world)return;w.frame=requestAnimationFrame(frame);if(t-last<(quality?25:45))return
 let dt=Math.min(.06,(t-last)/1000);last=t;if(modal.open||document.hidden)return;if(story){poseForStory(w,t);return}
 let vx=+(keys.KeyD||keys.ArrowRight||0)-(keys.KeyA||keys.ArrowLeft||0),vz=+(keys.KeyW||keys.ArrowUp||0)-(keys.KeyS||keys.ArrowDown||0)
 let dx=vx*Math.cos(w.angle)+vz*Math.sin(w.angle),dz=vx*Math.sin(w.angle)-vz*Math.cos(w.angle)
 if(vx||vz)w.goal=null;if(w.goal){dx=w.goal[0]-w.x;dz=w.goal[1]-w.z;if(Math.hypot(dx,dz)<.18)w.goal=null}
 let l=Math.hypot(dx,dz)
 if(l>.01){let speed=Math.min(l,dt*(movingFast(w)?5.95:3.45)),x=w.x+dx/l*speed,z=w.z+dz/l*speed,ox=w.x,oz=w.z;if(can(x,w.z))w.x=x;if(can(w.x,z))w.z=z;if(ox===w.x&&oz===w.z)w.goal=null;else if(t-foot>410){tone(95,.06,.018);foot=t}}
 if(zone===1&&w.z< -9.99&&Math.abs(w.x)<2.1){onward(1);return}
 let sn=Math.sin(w.angle),cs=Math.cos(w.angle)
 movingShadow.visible=!!camStyle;movingShadow.position.set(w.x,.052,w.z)
 player.position.set(w.x,0,w.z);player.visible=camStyle===1
 stride(w,t,l>.01,l>.01?Math.atan2(dx,dz):PI-w.angle)
 if(!camStyle){camera.position.set(w.x,1.72,w.z);camera.rotation.order='YXZ';camera.rotation.set(-w.pitch,-w.angle,0)}
 else if(camStyle===1){camera.position.set(w.x-3.95*sn,2.98+2.6*(w.pitch-.13),w.z+3.95*cs);camera.lookAt(w.x+sn,1.06,w.z-cs)}
 else{camera.position.set(0,4.2,11.18);camera.lookAt(0,.64,-2);player.visible=true}
 camera.updateMatrixWorld()
 let best=3.1;w.near=-1
 function label(el,x,y,z){worldPin(w,el,x,y,z)}
 targets.forEach(([x,z],i)=>{let dist=Math.hypot(w.x-x,w.z-z);if(dist<best){best=dist;w.near=i}
 let e=$('#tag'+i);label(e,x,i===4?2.17:i===2&&zone?1.35:2.5,z);e.classList.toggle('on',dist<3.1)})
 if(zone===1&&w.z< -9.35&&Math.abs(w.x)<2.4)promptAt(w,'โซน 3','เข้าชมเรือนช่างของอากงชุน',()=>onward(1))
 else if(w.near===4)promptAt(w,zone?'คุณตาตะโพน':'คุณตาอิน',zone?'มาเล่นดนตรีกับตาไหม':'หลานอยากเรียนเรื่องไหนกับตาดี',talkGuide)
 else promptAt(w)
 if(!zone)objects[4].children[0].children[0].pose(t,0,w.near===4)
 showPeers(w,t,label);playerTag(w);
 let dot=$('#dot');dot.style.left=(50+w.x*4.1)+'%';dot.style.top=(50+w.z*3.71)+'%';dot.style.rotate=w.angle+'rad';r.render(s,camera)
 }
 frame(100)
}
function focusAt(i,open=true){if(modal.open)closeBox();leaveStory();let w=world;if(w){let [x,z]=w.targets[i];w.goal=null;w.x=x===0?0:x-Math.sign(x)*1.55;w.z=z+(i===2&&zone?3.2:i===3&&zone?2:2.18);w.angle=Math.atan2(x-w.x,w.z-z);w.pitch=.19;if(camStyle===2)camStyle=1}
 if(open)i===4?talkGuide():visitStation(i+zone*4)
}
addEventListener('resize',()=>{world?.size();preview?.draw()})
