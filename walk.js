// Walkable waterfront, two exhibition houses and the paper workshop beyond the garden.
const detours=[
 [-12,10,'ท่าน้ำบัวหลวง','flower','สังเกตกลีบที่ซ้อนจากด้านในออกมา แล้วลองวาดดอกบัวในสมุดของตัวเอง'],
 [12,6,'ศาลาระนาด','band','ลองแตะลูกระนาด ฟังเสียงสูงต่ำ แล้วเก็บเสียงที่ชอบไว้ในใจ'],
 [-5,-16,'ลานหุ่นกระดาษ','book','เมื่อกระดาษแผ่นเดียวถูกพับ ขอบและสันทำให้กระดาษตั้งเป็นรูปทรงได้'],
 [5,-16,'สวนฆ้องวง','band','มองจากด้านบน จะเห็นลูกฆ้องเรียงล้อมที่นั่งของผู้ตี'],
 [-10,-26,'สวนบัวริมคลอง','flower','หมุนดอกไม้ดูจากมุมบน ลองนับจำนวนกลีบที่เห็นในแต่ละชั้น'],
 [10,-26,'ระเบียงชมวัง','palace','มองหายอดสูงตรงกลาง แล้วเทียบกับยอดที่อยู่รายรอบ']
]
function promenade(s,plaza,rig){
 const deck=0xb08059,rail=0x683321,grass=0x386958
 box(rig,0x492b2a,0,-.51,-11,32,.8,50)
 box(plaza,0x826145,0,-.07,-11,32,.124,50)
 for(let i=-15;i<16;i+=2)for(let j=-35;j<=13;j+=2)box(plaza,[0xad815d,0xae7952,0xb58b64,0xa77756][Math.abs(i*j+4*i+j)%4],i,-.038,j,1.974,.086,1.974)
 function walk(x,z,len,theta,width,tint){
 let q=group(plaza,x,.025,z);q.rotation.y=theta
 box(q,tint,0,0,0,width,.026,len)
 for(let h of [-1,1])box(q,G,h*(width/2-.084),.023,0,.062,.019,len)
 for(let j=1;j<len;j+=1.2)for(let h of [-1,1])box(q,G,h*.167,.032,j-len/2,.421,.019,.068).rotation.y=-h*.56
 }
 walk(0,-13.5,41,0,2.24,0x9d5823)
 let shade=group(s),trees=group(s),lamps=group(s)
 function lantern(x,z,height=2.32){
 let q=group(lamps,x,0,z)
 cyl(q,D,0,height/2,0,.064,height,.082);cyl(q,G,0,.14,0,.173,.206,.21)
 cyl(q,0xffca70,0,height,0,.212,.556,.218,8)
 for(let k of [-1,1])cyl(q,rail,0,height+.288*k,0,.26,.058)
 cyl(q,G,0,height+.43,0,.024,.225,.32,8)
 }
 function tree(x,z,big=1){
 let a=group(trees,x,0,z);a.scale.setScalar(big)
 cyl(a,D,0,1.28,0,.135,2.55,.251,7)
 for(let j of [-1,1])cyl(a,D,.355*j,1.98,0,.092,1.12,.155,7).rotation.z=-j*.86
 around(7,(i,b)=>mesh(a,new T.IcosahedronGeometry(1.12+(i%3)*.16,0),[0x285248,0x417959,0x276050,0x599567][i%4],Math.sin(b)*.85,2.97+(i%3)*.5,Math.cos(b)*.92))
 }
 function bower(x,z,side){
 let p=group(shade,x,.01,z)
 for(let i of [-1,1])for(let j of [-1,1]){
 cyl(p,rail,i*2.02,1.78,j*1.96,.106,3.53,.141,10)
 for(let y of [.23,3.29])cyl(p,G,i*2.02,y,j*1.96,.155,.091)
 }
 box(p,G,0,3.56,0,4.91,.135,4.88)
 for(let i of [-1,1]){
 let u=group(p,i*1.21,4.23,0);u.rotation.z=-i*.478
 box(u,side<0?0x167569:0xa73632,0,0,0,2.88,.149,5.34)
 for(let j of [-1,1])box(u,G,0,.02,2.68*j,2.92,.167,.08)
 for(let k=0;k<14;k++)box(u,rail,0,.11,k*.374-2.43,2.89,.045,.064)
 }
 cyl(p,G,0,4.97,0,.02,.63,.116)
 }
 for(let h of [-1,1]){
 let tint=h<0?0x10685f:0xa03435
 if(h<0){
 walk(-2.5,.5,Math.hypot(5,13),Math.atan2(5,13),1.96,tint)
 walk(-3.5,6.5,Math.hypot(7,3),Math.atan2(7,3),1.85,0x803262)
 walk(-9.5,7.5,Math.hypot(5,5),-Math.PI/4,1.48,0x7e4933)
 }else walk(h*4.5,1.5,14.21,-h*.686,1.96,tint)
 for(let [x,z,len] of [...(h>0?[[6,6,12]]:[]),[5,-16,10],[5,-26,10]]){box(plaza,0x7e4933,x*h,.026,z,len,.025,1.43)
 for(let m of [-1,1])box(plaza,G,x*h,.049,z+m*.642,len,.018,.042)}
 for(let k=0;k<4;k++){
 let [x,z]=gates[k];if(h===1)break
 let [cx,cz,angle]=gatePose(k),home=temple(s,cx,cz,k===3?0x77336b:k===2?0xa05728:k?0x932e31:0x117066,k===2?1.05:1)
 batch(home);home.rotation.y=angle;home.userData.gate=k
 buildingSign(home,k===3?'ร้านค้า':'โซน '+(k+1)+' • '+(k===2?zones[2]:rooms[k]),['#06473e','#752428','#743e1b','#602342'][k],4.52,3.67,k===3?3.4:6.85,k===3?1:1.2)
 cyl(plaza,G,x,.059,z,1.44,.047);cyl(plaza,[0x0e6559,0x912e39,0x9f5620,0x77336b][k],x,.085,z,1.36,.025)
 ring(plaza,G,x,.11,z,1.143,.031)
 put(s,new T.PointLight(0xffb465,27,8),x,2,z-.54)
 }
 for(let z of [9.6,3,-1.38,-13.57,-18.5,-23.35,-28.67,-32.16])lantern(h*2.47,z,1.65)
 for(let z of [-33,-29,-23,-18,-13,-8,-3,1,6,11]){lantern(h*15.31,z);tree(h*17.86,z+1.17,.79+Math.random()*.49)}
 for(let z of [-32,-20,1,11])for(let j of [0,1]){
 if([-20,1,11].includes(z)&&h<0||z===1&&!j)continue;let x=h*(7.87+j*4.91);cyl(rig,grass,x,.072,z,1.25,.122,1.42,14);tree(x,z,.9)
 }
 for(let z of [-26,6])bower(h*(z<0?10:12),z===6&&h<0?10:z,h)
 for(let j=0;j<20;j++){
 let z=j*2.5-35.12;box(rig,D,h*15.9,.49,z,.174,1.16,.177)
 box(rig,G,h*15.9,1.12,z,.244,.081,.246)
 let pad=group(rig,h*(16.49+j%3*.72),-.392,z+.61)
 cyl(pad,grass,0,0,0,.68,.047,.66,10)
 if(j%2===0)bloom(pad,.58,3,0xff9e9e).position.y=.077
 }
 box(rig,rail,h*15.89,.916,-11,.097,.133,50)
 for(let j=0;j<4;j++){
 let house=temple(rig,h*25,-32+12*j,j%2?0x356369:0x822f23,.83);house.rotation.y=-h*PI/2
 }
 for(let q of [-22,-10]){box(rig,rail,h*2.73,2.95,q,.189,5.9,.221);box(rig,G,h*2.73,5.61,q,.31,.145,.304)}
 }
 for(let z of [-22,-10]){
 box(rig,rail,0,5.94,z,6.42,.227,.234)
 for(let k=-3;k<=3;k++){
 if(Math.abs(k)<2)continue
 let a=group(lamps,k*.79,5.26+k*k*.036,z)
 cyl(a,D,0,.44,0,.018,.5);ball(a,k%2?0xe54d2d:0xffca70,0,0,0,.241,.334,.241);cyl(a,G,0,-.409,0,.044,.237)}
 }
 detours.forEach(([x,z,n,key],i)=>{
 let q=group(s,x,0,z),u=group(q,0,.911,0)
 cyl(q,rail,0,.447,0,.711,.86,.897,10);cyl(q,G,0,.857,0,1.114,.098,1.13)
 model(u,key,i===3?1:key==='band'?0:4);u.scale.setScalar(key==='palace'?.32:key==='flower'?.94:.653)
 if(key==='flower')u.position.y=1.62
 batch(q);q.userData.scenic=i;placard(q,n,0,.65,.916,1.94)
 })
 for(let q of [trees,shade,lamps])batch(q)
 for(let o of lamps.children)if(o.material.color.getHex()===0xffca70)o.material.emissive.set(0xff9638)
}
function canStroll(x,z){
 if(Math.abs(x)>15.39||z>13.3||z< -35.36)return false
 if(gates.some((g,i)=>onHouse(i,x,z)))return false
 if(detours.some(([a,b])=>Math.hypot(a-x,b-z)<1.26))return false
 return ![-32,-20,1,11].some(b=>!([-20,1,11].includes(b)&&x<0)&&(b===1?[12.78]:[7.87,12.78]).some(a=>Math.hypot(Math.abs(x)-a,z-b)<1.26))
}
// Grid search only on destination changes. Keep the requested building and intermediate stops distinct.
function townRoute(w,x,z,dest=-1){
 let sx=Math.round(w.x),sz=Math.round(w.z),tx=Math.round(x),tz=Math.round(z)
 if(!canStroll(tx,tz))return notify('ตรงนี้มีสิ่งจัดแสดง ลองเลือกพื้นว่างข้าง ๆ')
 let start=[sx,sz,null],list=[start],seen=new Set([sx+','+sz]),goal
 for(let i=0;i<list.length;i++){
 let node=list[i],[a,b]=node
 if(a===tx&&b===tz){goal=node;break}
 for(let [dx,dz] of [[0,-1],[1,0],[-1,0],[0,1],[1,-1],[-1,-1],[1,1],[-1,1]]){
 let u=a+dx,v=b+dz,key=u+','+v
 if(seen.has(key)||!canStroll(u,v)||!canStroll(a+dx*.5,b+dz*.5))continue
 if(gates.some(([gx,gz],j)=>dest!==j&&Math.hypot(gx-u,gz-v)<1.3))continue
 seen.add(key);list.push([u,v,node])
 }}
 if(!goal)return notify('ลองเดินออกจากขอบทางอีกนิด แล้วเลือกปลายทางอีกครั้ง')
 let path=[]
 while(goal[2]){path.unshift(goal.slice(0,2));goal=goal[2]}
 if(!path.length)path.push([tx,tz])
 w.route=path;w.goal=w.route.shift();w.dest=dest;keys={}
}
function wanderTo(i){
 if(modal.open)closeBox();if(!world?.town)return
 let [x,z]=detours[i];townRoute(world,x,z+2,4+i)
}
function viewStop(i){
 let [x,z,n,key,desc]=detours[i]
 visitor.flags.sights??=[];if(!visitor.flags.sights.includes(i)){visitor.flags.sights.push(i);save()}
 openBox(n,plot+'<p>'+desc+'</p>'+row(btn('วาดลงสมุด','Mat.sketch('+i+')','main')+btn('เดินชมต่อ','closeBox()'))+'<small>แวะชมแล้ว '+visitor.flags.sights.length+' / 6 แห่ง • ไม่ใช้ตัดสินการผ่านโซน</small>')
 showModel(key,i===3?1:key==='band'?0:4,'','#model',j=>key==='band'?hit(i===3?1:0,j):tone(440+j*25))
}
function townMap(){
 openBox('แผนที่เมืองริมน้ำ','<div class="travelMap">'+
 mapArt()+btn('ร้านค้า','toShop()','shopPin','style="left:27%;top:75%"')+
 [[50,9,2],[30,58,0],[80,60,1],[18,89,3],[82,80,4],[35,41,5],[71,44,6],[18,24,7],[82,24,8]].map(([x,y,j])=>btn(j<3?'โซน '+(j+1)+'<br>'+['เรือนถ้อยคำ','เรือนดนตรี','เรือนช่าง'][j]:(visitor.flags.sights?.includes(j-3)?'✓ ':'')+detours[j-3][2],j<3?'walkTo('+j+')':'wanderTo('+(j-3)+')',j<3?'housePin':'sm','style="top:'+y+'%;left:'+x+'%"')).join('')+
 '<b>ทางเข้า</b></div><p>เลือกป้ายเพื่อเดินไปตามทาง แวะชมได้ทุกจุด กดปุ่มเดินเมื่ออยากเปลี่ยนทาง</p>'+row(btn('ดูสมุดภาพ','Mat.album()')+btn('อยู่ที่เดิม','closeBox()')),true)
}
