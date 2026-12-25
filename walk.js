// เมืองจารึกรัก: ผังตาราง ถนนตั้ง 3 สาย ถนนขวาง 3 สาย พบกันเฉพาะที่สี่แยก จึงไม่มีถนนทับกัน
// หน่วยเป็นเมตรโดยประมาณ  +z คือทางเข้า  -z คือด้านในเมือง
const TOWN={x:28.4,top:-61.6,bottom:13.2},PLAZA=[0,-16,5.2]
const crossX=[-25,0,25],crossZ=[2,-26,-46]
const roads=(()=>{
 let list=[],W=3.2,A=4
 // ถนนกลางเมือง หยุดที่ขอบลานและขอบสี่แยกทุกแห่ง
 for(let [a,b] of [[TOWN.bottom,3.6],[.4,-11],[-21,-24.4],[-27.6,-44.4],[-47.6,-53.2]])list.push({x:0,z:(a+b)/2,w:A,l:a-b,tint:0xc98a4b,name:'กลาง'})
 // ถนนเลียบเมืองซ้ายและขวา
 for(let x of [-25,25])for(let [a,b] of [[.4,-24.4],[-27.6,-44.4]])list.push({x,z:(a+b)/2,w:W,l:a-b,tint:0xb9a06e,name:'เลียบเมือง'})
 // ถนนขวาง
 for(let z of crossZ)for(let h of [-1,1]){let from=2,to=23.4,tint=z===2?(h<0?0x3f9484:0xb46a9b):z===-26?(h<0?0xc4a052:0xc05a55):0xcf8447;list.push({x:h*(from+to)/2,z,w:to-from,l:W,tint,flat:true,name:'ขวาง'})}
 // ทางเข้าเรือน
 list.push({x:-14,z:-.45,w:3,l:1.7,tint:0x3f9484},{x:14,z:-.45,w:3,l:1.7,tint:0xb46a9b},{x:14,z:-28.5,w:3,l:1.8,tint:0xc05a55})
 return list
})()
const detours=[
 [-7.6,-11.4,'ท่าน้ำบัวหลวง','flower','สังเกตกลีบที่ซ้อนจากด้านในออกมา แล้วจดสิ่งที่เห็นไว้ในสมุด'],
 [16,7.6,'ศาลาระนาด','band','ลองแตะลูกระนาด ฟังเสียงสูงต่ำ แล้วเก็บเสียงที่ชอบไว้ในใจ'],
 [-11,-38,'ลานหุ่นกระดาษ','book','เมื่อกระดาษแผ่นเดียวถูกพับ ขอบและสันทำให้กระดาษตั้งเป็นรูปทรงได้'],
 [7.4,-32.6,'สวนฆ้องวง','band','มองจากด้านบน จะเห็นลูกฆ้องเรียงล้อมที่นั่งของผู้ตี'],
 [-20,-52,'สวนบัวริมคลอง','flower','หมุนดอกไม้ดูจากมุมบน ลองนับจำนวนกลีบที่เห็นในแต่ละชั้น'],
 [21.5,-51.5,'ระเบียงชมวัง','palace','มองหายอดสูงตรงกลาง แล้วเทียบกับยอดที่อยู่รายรอบ']
]
const POND=[-14.5,-16.8,4.7]
// ม้านั่ง [x, z, ทิศที่หันหน้า]
const benches=[[-3.4,9.2,PI/2],[3.4,9.2,-PI/2],[-7,-1.6,0],[7,-1.6,0],[-4.6,-21.2,.7],[4.6,-21.2,-.7],[-20.8,-14,PI/2],[21,-10,PI/2],[-3.4,-33.5,PI/2],[3.4,-36,-PI/2],[-21,-41.6,PI/2],[21.4,-40,PI/2],[-8.6,-48.9,0],[8.8,-48.9,0],[15,-51,.2]]
const pavilions=[[16,7.6,1],[-17,8,-1],[-19.6,-21.2,-1],[21,-33,1]]
const lanternSpots=[[-20,-43.6],[-13,-48.4],[-6.4,-43.6],[6.4,-48.4],[13,-43.6],[20,-48.4]]
const flowerSpots=[[-21,6.2],[-11.6,10.6],[-4.6,6.4],[5.2,11.2],[10.6,9.6],[21.4,6.4],[6.4,-6.4],[-6.4,-5.4]]
const shellSpots=[[0,7],[-9,2],[9,2],[-20,2],[20,2],[25,-8],[-25,-12],[0,-8],[25,-19],[-25,-22],[-12,-26],[8,-26],[21,-26],[0,-39],[-25,-37],[25,-36],[-16,-46],[16,-46],[0,-50],[-23,11]]
let solids=[],cover=[] // cover: ต้นไม้และศาลาที่ต้องหลบเมื่อบังตัวผู้เล่น
const onRoad=(x,z,m=0)=>roads.some(r=>Math.abs(x-r.x)<r.w/2+m&&Math.abs(z-r.z)<r.l/2+m)||Math.hypot(x-PLAZA[0],z-PLAZA[1])<PLAZA[2]+m||crossX.some(a=>crossZ.some(b=>Math.abs(x-a)<2+m&&Math.abs(z-b)<1.6+m))

function promenade(s,plaza,rig){
 const rail=0x683321,grass=0x5f8f58,stone=0xe9d3a2,edge=0xfff0c9
 solids=[];cover=[]
 let cx=0,cz=(TOWN.top+TOWN.bottom)/2,wide=TOWN.x*2+1.8,long=TOWN.bottom-TOWN.top+1.8
 box(rig,0x5a4030,cx,-.55,cz,wide+.6,.86,long+.6)
 box(plaza,grass,cx,-.07,cz,wide,.12,long)
 // แปลงหญ้าสลับสี ให้เห็นระยะทางเวลาเดิน
 for(let i=-6;i<=6;i++)for(let j=0;j<17;j++)if((i+j)%2===0)box(plaza,0x679a5e,i*4.4,-.008,11-j*4.4,4.4,.012,4.4)
 roads.forEach(r=>{
  box(plaza,r.tint,r.x,.012,r.z,r.w,.03,r.l)
  let across=r.flat
  for(let h of [-1,1])across?box(plaza,edge,r.x,.03,r.z+h*(r.l/2-.09),r.w,.03,.14):box(plaza,edge,r.x+h*(r.w/2-.09),.03,r.z,.14,.03,r.l)
  let n=Math.floor((across?r.w:r.l)/1.5)
  for(let k=1;k<n;k++){let v=(k/n-.5)*(across?r.w:r.l);across?box(plaza,stone,r.x+v,.032,r.z,.07,.012,r.l-.5):box(plaza,stone,r.x,.032,r.z+v,r.w-.5,.012,.07)}
 })
 for(let x of crossX)for(let z of crossZ){let w=x?3.2:4;box(plaza,stone,x,.014,z,w,.034,3.2);let q=box(plaza,0xb06b34,x,.036,z,1.35,.012,1.35);q.rotation.y=PI/4;box(plaza,G,x,.045,z,.6,.012,.6).rotation.y=PI/4}
 // ลานจารึกรักกลางเมือง
 cyl(plaza,stone,PLAZA[0],.02,PLAZA[1],PLAZA[2],.05,PLAZA[2],40);ring(plaza,G,0,.05,PLAZA[1],PLAZA[2]-.18,.05);ring(plaza,0xb06b34,0,.05,PLAZA[1],3.4,.09)
 around(16,(i,a)=>{let q=box(plaza,i%2?0xb06b34:0x3f9484,Math.sin(a)*4.2,.05,PLAZA[1]+Math.cos(a)*4.2,.62,.02,.62);q.rotation.y=a+PI/4})
 let shade=group(s),trees=group(s),lamps=group(s),props=group(s)
 function lantern(x,z,height=2.1){
  let q=group(lamps,x,0,z)
  cyl(q,D,0,height/2,0,.064,height,.082,8);cyl(q,G,0,.14,0,.173,.206,.21,8)
  cyl(q,0xffca70,0,height,0,.212,.556,.218,8)
  for(let k of [-1,1])cyl(q,rail,0,height+.288*k,0,.26,.058,.26,8)
  cyl(q,G,0,height+.43,0,.024,.225,.32,8)
 }
 function tree(x,z,big=1,flower=0){
  let a=group(trees,x,0,z);a.scale.setScalar(big)
  cyl(a,D,0,1.28,0,.135,2.55,.251,7)
  for(let j of [-1,1])cyl(a,D,.355*j,1.98,0,.092,1.12,.155,7).rotation.z=-j*.86
  around(6,(i,b)=>mesh(a,new T.IcosahedronGeometry(1.1+(i%3)*.16,0),flower?[0xf3b23f,0xe99a2f,0xf7c95e][i%3]:[0x2f6350,0x47855e,0x2f6d58,0x67a56f][i%4],Math.sin(b)*.85,2.97+(i%3)*.5,Math.cos(b)*.92))
  batch(a);cover.push([a,x,z,2.1*big])
 }
 function bower(x,z,side){
  let p=group(shade,x,.01,z)
  for(let i of [-1,1])for(let j of [-1,1]){cyl(p,rail,i*2.02,1.78,j*1.96,.106,3.53,.141,10);for(let y of [.23,3.29])cyl(p,G,i*2.02,y,j*1.96,.155,.091);solids.push([x+i*2.02,z+j*1.96,.42])}
  box(p,G,0,3.56,0,4.91,.135,4.88);box(p,0xb98a57,0,.03,0,4.6,.06,4.6)
  for(let i of [-1,1]){let u=group(p,i*1.21,4.23,0);u.rotation.z=-i*.478;box(u,side<0?0x167569:0xa73632,0,0,0,2.88,.149,5.34)
   for(let j of [-1,1])box(u,G,0,.02,2.68*j,2.92,.167,.08);for(let k=0;k<10;k++)box(u,rail,0,.11,k*.52-2.34,2.89,.045,.064)}
  cyl(p,G,0,4.97,0,.02,.63,.116)
  cover.push([p,x,z,2.9])
  // ม้านั่งยาวในศาลา
  if(Math.abs(x-16)>1)for(let i of [-1,1]){box(p,0x8f4f2c,i*1.55,.5,0,.56,.1,3);for(let j of [-1,1])box(p,D,i*1.55,.25,j*1.2,.4,.5,.14)}
  batch(p)
 }
 gates.forEach(([x,z],k)=>{
  let [hx,hz,angle]=gatePose(k),home=temple(s,hx,hz,k===3?0x77336b:k===2?0xa05728:k?0x932e31:0x117066,k===2?1.05:1)
  batch(home);home.rotation.y=angle;home.userData.gate=k
  buildingSign(home,k===3?'ร้านค้า':k===0?'โซน 1 • เรือนถ้อยคำ':'โซน '+(k+1)+' • '+(k===2?zones[2]:rooms[k]),['#06473e','#752428','#743e1b','#602342'][k],k===3?5.25:4.52,3.67,k===3?5.25:k===0?5.45:6.85,k===3?1.48:1.15)
  cyl(plaza,G,x,.059,z,1.44,.047);cyl(plaza,[0x0e6559,0x912e39,0x9f5620,0x77336b][k],x,.085,z,1.36,.025);ring(plaza,G,x,.11,z,1.143,.031)
  put(s,new T.PointLight(0xffb465,27,9),x,2,z-.54)
 })
 // สระบัว
 let [px,pz,pr]=POND
 cyl(plaza,stone,px,.0,pz,pr+.35,.1,pr+.35,36);cyl(rig,0x2b7f92,px,.03,pz,pr,.09,pr,36);ring(rig,D,px,.09,pz,pr+.2,.12);solids.push([px,pz,pr+.35])
 for(let i=0;i<11;i++){let a=i*2.4,r=1+(i*1.37)%3.2,pad=group(rig,px+Math.sin(a)*r,.09,pz+Math.cos(a)*r);cyl(pad,0x4d9a63,0,0,0,.5,.03,.48,10);if(i%2)bloom(pad,.42,3,0xff9e9e).position.y=.05}
 box(rig,0x8f5a34,px+pr-.4,.22,pz,2.2,.1,1.5);for(let h of [-1,1])box(rig,D,px+pr-1.2,.1,pz+h*.6,.12,.7,.12)
 // ศาลเจ้าจำลองก่อนถึงเรือนอากง
 let joss=group(rig,14.4,0,-56.6);solids.push([14.4,-56.6,2.7],[14.4,-53.2,.75])
 box(joss,stone,0,.14,0,5.4,.28,4);box(joss,0xb33a2a,0,1.45,-.4,4,2.4,2.6);box(joss,0x5c1f18,0,1.25,.93,1.3,2,.06);box(joss,G,0,2.5,.95,2,.42,.08)
 for(let h of [-1,1]){cyl(joss,0xc9402c,h*2.2,1.4,1.4,.15,2.6,.17,10);for(let y of [.4,2.4])cyl(joss,G,h*2.2,y,1.4,.21,.12,.21,10);let u=group(joss,0,3.05,h*1.02);u.rotation.x=h*.5;box(u,0x2c7a64,0,0,0,5.6,.16,2.5);for(let k=-5;k<=5;k++)box(u,0x1d5a4a,k*.5,.1,0,.08,.07,2.5);let tip=box(joss,G,h*2.75,3.62,0,.6,.14,.2);tip.rotation.z=h*.6;ball(joss,0xe5432d,h*1.35,2.2,1.5,.26,.34,.26)}
 box(joss,G,0,3.62,0,5.4,.14,.22);cyl(joss,G,0,.5,3.4,.42,.42,.3,12);for(let k=-2;k<=2;k++)cyl(joss,0xc9402c,k*.13,.9,3.4,.018,.6,.018,5);cyl(joss,G,0,.18,3.4,.3,.3,.4,12)
 // ซุ้มโคมจีนนำสู่โซน 3
 for(let z of [-41.8,-49.4]){for(let h of [-1,1]){box(rig,0xa83324,h*2.55,2.5,z,.24,5,.24);box(rig,G,h*2.55,4.7,z,.36,.14,.36);solids.push([h*2.55,z,.4])}box(rig,0xa83324,0,5,z,6,.26,.28);box(rig,G,0,5.2,z,6.3,.1,.36);for(let k of [-2,-1,1,2]){let a=group(lamps,k*.95,4.35,z);cyl(a,D,0,.4,0,.018,.4,.018,5);ball(a,k%2?0xe54d2d:0xffca70,0,0,0,.25,.33,.25)}}
 // เวทีโขน
 let st=group(rig,9.8,0,-41.2);box(st,0x8b4a2a,0,.3,0,6.4,.6,3);box(st,G,0,.62,0,6.5,.06,3.1);box(st,0x7d2435,0,2.3,-1.35,6.2,3.4,.1);for(let h of [-1,1]){box(st,0xa83324,h*3.1,2.3,-1.2,.24,3.6,.24);let c=box(st,0xd6a13c,h*2.4,2.3,-1.26,.9,3.3,.1)}box(st,G,0,4.05,-1.25,6.6,.3,.3)
 for(let k of [-1,0,1]){let m=group(st,k*1.5,2.6,-1.24);ball(m,[0x3b8a55,0xf2efe4,0x4b7a3a][k+1],0,0,0,.38,.46,.12);cyl(m,G,0,.6,0,.02,.7,.32,8);for(let h of [-1,1])ball(m,black,h*.14,.05,.12,.06,.06,.03)}
 for(let k of [-2,-1,0,1,2])solids.push([9.8+k*1.35,-41.2,1.55])
 // ซุ้มยิงธนู
 for(let k of [-1,0,1]){let t=group(rig,15.4+k*2.3,0,-19.8);cyl(t,D,0,.75,-.1,.07,1.5,.07,6);for(let [r,c,z] of [[.75,0xfff2d8,0],[.55,0xc6402e,.03],[.36,0xfff2d8,.06],[.17,0xe5ae54,.09]]){cyl(t,c,0,1.5,z,r,.05,r,24).rotation.x=PI/2}solids.push([15.4+k*2.3,-19.8,.9])}
 for(let k=0;k<6;k++)box(rig,0xc79a54,11.8+k*1.45,.35,-21.2,1.4,.7,.4)
 // แปลงเกษตร
 let plot=group(rig,-18.6,0,-34.4);box(plot,0x7b4a2b,0,.05,0,6,.16,5);for(let i=0;i<5;i++)box(plot,0x94602f,0,.16,i*.95-1.9,5.6,.1,.42)
 for(let i=0;i<5;i++)for(let j=0;j<6;j++){let c=(i+j)%3;ball(plot,[0x5f9345,0xf2a532,0x86b04f][c],j*.95-2.4,.32,i*.95-1.9,.2,.24,.2)}
 solids.push([-20.2,-34.4,1.9],[-17,-34.4,1.9],[-18.6,-33.4,1.9],[-18.6,-35.6,1.9])
 // สวนดอกไม้ริมทาง
 for(let [x,z,c] of [[-10.6,8.2,0xf2b13a],[-13,6.2,0xf6cf5d],[8.4,8.8,0xf2b13a],[4.2,12,0xf6cf5d],[-6,11.8,0xf08a73],[12,-51,0xf2b13a],[-14,-56.6,0xf08a73],[6,-13.2+20.2,0xf6cf5d]]){for(let k=0;k<9;k++){let a=k*2.4,r=.24*Math.sqrt(k);cyl(props,0x4d8a4f,x+Math.sin(a)*r,.13,z+Math.cos(a)*r,.02,.26,.02,4);ball(props,c,x+Math.sin(a)*r,.29,z+Math.cos(a)*r,.1,.08,.1)}}
 benches.forEach(([x,z,a])=>{let q=group(props,x,0,z);q.rotation.y=a;box(q,0xa25d33,0,.47,0,1.9,.1,.6);box(q,0xa25d33,0,.86,-.3,1.9,.34,.08);for(let h of [-1,1]){box(q,D,h*.75,.23,0,.12,.46,.5);box(q,G,h*.75,.8,-.3,.1,.6,.1)}solids.push([x,z,.62])})
 pavilions.forEach(([x,z,h])=>bower(x,z,h))
 detours.forEach(([x,z,n,key],i)=>{
  let q=group(s,x,0,z),u=group(q,0,.911,0)
  cyl(q,rail,0,.447,0,.711,.86,.897,10);cyl(q,G,0,.857,0,1.114,.098,1.13)
  model(u,key,i===3?1:key==='band'?0:4);u.scale.setScalar(key==='palace'?.32:key==='flower'?.94:.653)
  if(key==='flower')u.position.y=1.62
  batch(q);q.userData.scenic=i;placard(q,n,0,.65,.916,1.94)
 })
 // ป้ายบอกทางที่สี่แยก
 function sign(x,z,lines){let q=group(s,x,0,z);cyl(q,D,0,1.15,0,.07,2.3,.09,8);ball(q,G,0,2.36,0,.12);lines.forEach((t,i)=>{let m=placard(q,t,0,2-.6*i,.1,1.5);m?.scale.set(1.25,.92,1)});solids.push([x,z,.4])}
 sign(-4.6,4.8,['← โซน 1','ร้านค้า →']);sign(4.4,-23.2,['โซน 2 →','← สวนเกษตร']);sign(-3.4,-44,['↑ โซน 3']);sign(4.6,4.8,['↑ โซน 2, 3'])
 for(let z of [11,6.9,-5,-29.5,-34,-39,-51])for(let h of [-1,1])lantern(h*2.6,z)
 for(let x of [-19,-8.5,8.5,19])for(let z of [4.2,-23.9,-28.2])if(!onRoad(x,z,.1))lantern(x,z)
 for(let z of [-4,-11,-18,-31,-37,-42])for(let h of [-1,1])lantern(h*22.9,z)
 // ต้นไม้ วางเฉพาะที่ว่าง ไม่บังถนน ประตู หรือจุดกิจกรรม
 let busy=(x,z)=>Math.abs(x)<6.6||onRoad(x,z,1.7)||errands.some(q=>Math.abs(q.at[0]-x)<3.4&&z-q.at[1]>-3&&z-q.at[1]<9.5)||!canStroll(x,z)||gates.some((g,i)=>onHouse(i,x,z,2)||Math.hypot(g[0]-x,g[1]-z)<3)||[...detours,...pavilions,...benches,...flowerSpots,...shellSpots,...locals].some(a=>Math.hypot(a[0]-x,a[1]-z)<2.9)||Math.hypot(x-9.8,z+38.5)<3.4||x>8&&x<20&&z<-11.5&&z>-21||z<-49&&x>-14.5&&x<-4
 let n=0
 for(let i=0;i<620&&n<46;i++){let x=Math.sin(i*12.9898)*27.4,z=TOWN.top+1+(Math.abs(Math.sin(i*78.233)*43758.5)%1)*(TOWN.bottom-TOWN.top-2);if(busy(x,z)||solids.some(q=>q[3]&&Math.hypot(q[0]-x,q[1]-z)<3.1))continue;let big=.78+(i%5)*.09;tree(x,z,big,n%6===5);solids.push([x,z,.55,1]);n++}
 // รั้วรอบเมืองและเรือนฝั่งตรงข้าม
 for(let h of [-1,1]){
  for(let z=TOWN.bottom+.4;z>TOWN.top-.8;z-=2.5){box(rig,D,h*(TOWN.x+.55),.49,z,.174,1.16,.177);box(rig,G,h*(TOWN.x+.55),1.12,z,.244,.081,.246)}
  box(rig,rail,h*(TOWN.x+.55),.916,cz,.097,.133,long)
  for(let j=0;j<5;j++){let house=temple(rig,h*38,-52+14*j,j%2?0x356369:0x822f23,.83);house.rotation.y=-h*PI/2}
  for(let j=0;j<13;j++){let pad=group(rig,h*(30.4+j%3*1.2),-.392,8-j*5.4);cyl(pad,0x386958,0,0,0,.68,.047,.66,10);if(j%2===0)bloom(pad,.58,3,0xff9e9e).position.y=.077}
 }
 for(let x=-TOWN.x;x<=TOWN.x;x+=2.58)for(let z of [TOWN.top-.7]){box(rig,D,x,.49,z,.174,1.16,.177);box(rig,G,x,1.12,z,.244,.081,.246)}
 box(rig,rail,0,.916,TOWN.top-.7,TOWN.x*2,.133,.097)
 for(let q of [lamps,props])batch(q)
 for(let o of lamps.children)if(o.material.color.getHex()===0xffca70)o.material.emissive.set(0xff9638)
}
function canStroll(x,z){
 if(Math.abs(x)>TOWN.x||z>TOWN.bottom||z<TOWN.top)return false
 if(Math.hypot(x-PLAZA[0],z-PLAZA[1])<1.75)return false
 if(gates.some((g,i)=>onHouse(i,x,z)))return false
 if(detours.some(([a,b])=>Math.hypot(a-x,b-z)<1.26))return false
 if(locals.some(([a,b])=>Math.hypot(a-x,b-z)<.62))return false
 return !solids.some(([a,b,r])=>Math.abs(a-x)<r&&Math.abs(b-z)<r&&Math.hypot(a-x,b-z)<r)
}
// หาเส้นทางแบบถ่วงน้ำหนัก: เดินบนถนนก่อน ตัดสนามหญ้าเมื่อจำเป็น
function townRoute(w,x,z,dest=-1){
 let sx=Math.round(w.x),sz=Math.round(w.z),tx=Math.round(x),tz=Math.round(z)
 if(!canStroll(tx,tz)){let best=null;for(let a=-3;a<=3;a++)for(let b=-3;b<=3;b++)if(canStroll(tx+a,tz+b)){let d=a*a+b*b;if(!best||d<best[0])best=[d,tx+a,tz+b]}
  if(!best)return notify('ตรงนี้มีสิ่งจัดแสดง ลองเลือกพื้นว่างข้าง ๆ');[,tx,tz]=best}
 let key=(a,b)=>(a+40)*200+b+100,cost=new Map([[key(sx,sz),0]]),from=new Map(),buckets=[[[sx,sz]]],goal=false
 for(let d=0;d<buckets.length&&!goal;d++)for(let i=0;i<(buckets[d]?.length||0);i++){
  let [a,b]=buckets[d][i],k=key(a,b);if(cost.get(k)<d)continue
  if(a===tx&&b===tz){goal=true;break}
  for(let [dx,dz] of [[0,-1],[1,0],[-1,0],[0,1],[1,-1],[-1,-1],[1,1],[-1,1]]){
   let u=a+dx,v=b+dz;if(!canStroll(u,v)||!canStroll(a+dx*.5,b+dz*.5))continue
   if(gates.some(([gx,gz],j)=>dest!==j&&Math.hypot(gx-u,gz-v)<1.3))continue
   let c=d+Math.round((dx&&dz?14:10)*(onRoad(u,v)?1:2.3)),n=key(u,v)
   if(c<(cost.get(n)??1e9)){cost.set(n,c);from.set(n,[a,b]);(buckets[c]??=[]).push([u,v])}}
 }
 if(!goal)return notify('ลองเดินออกจากขอบทางอีกนิด แล้วเลือกปลายทางอีกครั้ง')
 let path=[],at=[tx,tz];while(at&&!(at[0]===sx&&at[1]===sz)){path.unshift(at);at=from.get(key(...at))}
 // รวมช่วงตรงให้เดินลื่น
 path=path.filter((p,i)=>!path[i-1]||!path[i+1]||path[i+1][0]-p[0]!==p[0]-path[i-1][0]||path[i+1][1]-p[1]!==p[1]-path[i-1][1])
 if(!path.length)path.push([tx,tz])
 w.route=path;w.goal=w.route.shift();w.dest=dest;keys={};w.sitting=false
}
function wanderTo(i){
 if(modal.open)closeBox();if(!world?.town)return
 let [x,z]=detours[i];townRoute(world,x,z+2,4+i)
}
function viewStop(i){
 let [x,z,n,key,desc]=detours[i]
 visitor.flags.sights??=[];if(!visitor.flags.sights.includes(i)){visitor.flags.sights.push(i);save()}
 if(i===1)return ranatStop()
 openBox(n,plot+'<p>'+desc+'</p>'+noteFromStop(i)+'<small>แวะชมแล้ว '+visitor.flags.sights.length+' / 6 แห่ง • ไม่ใช้ตัดสินการผ่านโซน</small>')
 showModel(key,i===3?1:key==='band'?0:4,'','#model',j=>key==='band'?hit(i===3?1:0,j):tone(440+j*25))
}
const mapX=x=>50+x/(TOWN.x+1.6)*50,mapY=z=>(z-(TOWN.top-1.6))/(TOWN.bottom-TOWN.top+3.2)*100
function townMap(){
 let pin=(x,z,label,fn,cls,tip='')=>btn(label,fn,cls,'style="left:'+mapX(x)+'%;top:'+mapY(z)+'%" title="'+esc(tip)+'"')
 let side=visitor.flags.side||{}
 openBox('แผนที่เมืองจารึกรัก','<div class="travelMap bigMap">'+mapArt()+
 gates.map(([x,z],i)=>pin(x,z-4,i===3?'🛍️ ร้านค้า':'โซน '+(i+1)+'<br>'+['เรือนถ้อยคำ','เรือนดนตรี','เรือนอากง'][i],i===3?'toShop()':'walkTo('+i+')',i===3?'shopPin':'housePin z'+i)).join('')+
 errands.map((q,i)=>pin(q.at[0],q.at[1],(side[q.id]?'✓':q.icon),'goErrand('+i+')','errandPin'+(side[q.id]?' done':''),q.who+' • '+q.name)).join('')+
 detours.map(([x,z,n],i)=>pin(x,z,'✿','wanderTo('+i+')','sightPin',n)).join('')+
 pin(0,-16,'ลานจารึกรัก','walkSpot(0,-13,"altar")','sm')+
 '</div><div class="mapKey"><span>🟡 ภารกิจระหว่างทาง (ชี้หรือแตะเพื่อดูชื่อ)</span><span>✿ จุดแวะชม</span><span>🔴 คุณอยู่ที่นี่</span></div><p>แตะป้ายเพื่อเดินไปตามถนน แวะข้างทางได้ทุกจุด</p>'+row(btn('รายการภารกิจระหว่างทาง','errandList()','main')+btn('อยู่ที่เดิม','closeBox()')),true)
}
// ซ่อนต้นไม้หรือศาลาที่อยู่ระหว่างกล้องกับผู้เล่น
function clearView(w){
 let c=w.camera.position,dx=w.x-c.x,dz=w.z-c.z,L=dx*dx+dz*dz||1
 for(let [g,x,z,r] of cover){let t=((x-c.x)*dx+(z-c.z)*dz)/L;g.visible=!(t>-.25&&t<.93&&Math.hypot(c.x+dx*t-x,c.z+dz*t-z)<r)}
}
