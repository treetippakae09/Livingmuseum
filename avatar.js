// Appearance is a list of palette and mesh indices. Only bounded indices travel to the room.
const dressOptions=[
 ['สีผิว',['#ffe3c0','#edb180','#cc895c','#995739','#70412d']],
 ['ทรงผม',['แสกข้าง','มวยสูง','บ๊อบสั้น','หางม้า','ลอนสั้น','ผมยาว']],
 ['สีผม',['#291921','#582e24','#9e5632','#b59a71','#263352','#79334c','#ede5d0']],
 ['เครื่องแต่งกาย',['เสื้อคอตั้ง','สไบเฉียง','เสื้อแขนสั้น','ผ้าพาดไหล่']],
 ['สีเสื้อ',['#188e83','#b72e45','#4d62bd','#d99b32','#7b4f9e','#e78387','#f4efdb','#243648']],
 ['ท่อนล่าง',['โจงกระเบน','ผ้าซิ่น','ขายาว']],
 ['สีผ้านุ่ง',['#23223e','#692232','#14424b','#6c3781','#a5572e','#e1c894']],
 ['เครื่องประดับ',['ไม่ใส่','ดอกไม้','แว่นตา','ปิ่นทอง','ต่างหู','แว่นกับดอกไม้']],
 ['เครื่องถือ',['ไม่ถือ','พัดจีบ','โคมไฟ','ดอกบัว']]
]
const defaultLook=[1,1,0,1,0,1,1,1,0]
function outfit(a){return dressOptions.map((v,i)=>Number.isInteger(a?.[i])&&a[i]>=0&&a[i]<v[1].length?a[i]:defaultLook[i])}
const paint=(a,i)=>parseInt(dressOptions[i][1][a[i]].slice(1),16)
function avatar(s,look,old=false){
 let a=outfit(look),root=group(s),body=group(root),skin=paint(a,0),hair=paint(a,2),shirt=paint(a,4),cloth=paint(a,6),silk=0xf4bd65,head=group(body,0,1.58,0),arms=[],legs=[]
 let hands=[]
 function trim(u,y,r,col=silk){return cyl(u,col,0,y,0,r,.033)}
 ball(head,skin,0,.015,.015,.38,.395,.36)
 ball(head,hair,0,.165,-.025,.405,.33,.395)
 for(let h of [-1,1]){
   ball(head,skin,.36*h,0,0,.068,.088,.059)
   ball(head,0xba6449,h*.208,-.077,.304,.057,.024,.019)
   ball(head,0x321921,h*.147,.014,.351,.041,.059,.022)
   ball(head,W,h*.141,.039,.37,.012)
   ball(head,hair,h*.148,.12,.342,.079,.017,.014).rotation.z=h*-.14
   if([2,5].includes(a[7]))ring(head,0x492819,h*.145,.012,.38,.112,.012).rotation.x=0
   if(a[7]===4){ball(head,G,h*.385,-.092,.03,.04);ball(head,W,h*.385,-.16,.03,.034,.052,.032)}
   let arm=group(body,.317*h,1.158,0);arm.rotation.z=h*.18;arms.push(arm)
   ball(arm,skin,0,-.275,0,.083,.262,.085)
   let length=a[3]===2?.19:.354
   cyl(arm,shirt,0,-length/2,0,.114,length,.105)
   ball(arm,shirt,0,0,0,.114,.086,.113);trim(arm,-length,.11);trim(arm,-.438,.086)
   ball(arm,skin,0,-.51,.01,.092,.101,.09);hands.push(group(arm,0,-.51,.06))
   let leg=group(root,.141*h,.62,0);legs.push(leg)
   cyl(leg,skin,0,-.28,0,.09,.55,.079)
   if(a[5]!==1){let l=a[5]===0?.31:.51;cyl(leg,cloth,0,-l/2,0,.153,l,.122);trim(leg,-l,.123);if(!a[5])ball(leg,cloth,0,-.134,0,.174,.216,.2)}
   ball(leg,0x3c2522,0,-.542,.063,.122,.08,.178);ball(leg,G,0,-.503,.146,.095,.023,.042)
 }
 let smile=ring(head,0x8a3c2f,0,-.107,.354,.066,.013,PI);smile.rotation.x=PI;smile.scale.y=.65
 let mouth=ball(head,0x7f382f,0,-.13,.358,.05,.023,.012);mouth.visible=false
 if([2,5].includes(a[7]))box(head,0x492819,0,.024,.38,.072,.022,.022)
 if(old){for(let j of [-1,1])ball(head,hair,j*.052,-.086,.373,.075,.026,.03).rotation.z=-j*.22}
 if(a[1]===1){ball(head,hair,0,.493,-.1,.229,.214,.226);trim(head,.385,.245)}
 if([2,5].includes(a[1])){let lg=a[1]===5;ball(head,hair,0,lg?-.187:.028,-.197,.406,lg?.61:.406,.25);for(let j of [-1,1])ball(head,hair,.33*j,0,.095,.084,.278,.109)}
 if(a[1]===3){ball(head,hair,0,.22,-.409,.17);ball(head,hair,0,-.056,-.509,.187,.417,.148).rotation.x=.24;ball(head,silk,0,.264,-.44,.192,.066,.16)}
 if(a[1]===4)around(12,(i,r)=>ball(head,hair,.337*Math.sin(r),.26+.03*(i%2),.314*Math.cos(r),.123))
 else for(let j=0;j<4;j++)ball(head,hair,-.214+j*.119,.265+.017*j,.257,.129,.179,.107).rotation.z=-.73
 if([1,5].includes(a[7])){let u=group(head,-.346,.207,.173);u.rotation.z=.97;u.rotation.x=1.1;bloom(u,.192,3,0xffb3af)}
 if(a[7]===3){cyl(head,G,.248,.373,0,.015,.54).rotation.z=-.9;ball(head,G,.451,.54,0,.063);ball(head,0xe54c50,.45,.54,.045,.038)}
 cyl(body,skin,0,1.26,0,.126,.2)
 cyl(body,shirt,0,.925,0,.324,.564,.257,28).scale.z=.74
 cyl(body,shirt,0,1.204,0,.164,.092,.329).scale.z=.75
 trim(body,1.246,.165)
 if(a[3]===1||a[3]===3){
 let color=a[3]===1?0xf9cc7a:cloth
 for(let j of [-1,1]){
 let sash=group(body,0,.952,.222*j);sash.rotation.z=-.73
 box(sash,color,0,0,0,.189,.763,.044)
 for(let k of [-1,1])box(sash,G,k*.08,0,j*.025,.012,.761,.008)
 for(let y=-.27;y<.3;y+=.124)box(sash,a[3]===1?shirt:G,0,y,j*.026,.052,.052,.009).rotation.z=PI/4}
 box(body,color,.229,.867,-.26,.157,.75,.057).rotation.x=.15
 }else for(let i=0;i<4;i++)ball(body,G,0,.811+.103*i,.221,.022)
 if(a[5]===1){cyl(body,cloth,0,.399,0,.295,.548,.338).scale.z=.83;for(let y of [.16,.21,.52])trim(body,y,.342-.078*(y-.16)).scale.z=.84;around(14,(i,r)=>{let u=group(body,Math.sin(r)*.324,.294,Math.cos(r)*.271);u.rotation.y=r;box(u,silk,0,0,0,.043,.043,.01).rotation.z=.785})}
 trim(body,.641,.299).scale.set(1,2,.85);ball(body,G,0,.637,.258,.079,.063,.028);ball(body,shirt,0,.636,.286,.043,.039,.015)
 let prop=hands[0]
 if(a[8]===1){for(let i=-5;i<=5;i++){let z=group(prop);z.rotation.z=i*.184;box(z,i%2?R:0xd45643,0,.201,0,.077,.244,.021);box(z,G,0,.135,.014,.014,.31,.017)}}
 if(a[8]===2){ring(prop,G,0,-.1,0,.094,.013).rotation.x=0;cyl(prop,0xffb63f,0,-.303,0,.142,.305,.142,8);for(let y of [-.15,-.452])trim(prop,y,.15);cyl(prop,R,0,-.55,0,.024,.16,.047)}
 if(a[8]===3){bloom(prop,.235,4,0xffbbb7).position.y=.273;cyl(prop,0x4d8a51,0,.125,0,.016,.264)}
 extras3D(a,head,prop);for(let u of [head,...legs,...arms]){if(u===head)continue;batch(u)}
 root.hand=arms[1];root.head=head;root.look=a;root.pose=(t,move=0,waving=false,talking=false)=>{
 let m=still?0:move,v=Math.sin(t*.011)*m
 body.position.y=.048*Math.abs(v)+(still?0:Math.sin(t*.0027)*.009)
 legs[0].rotation.x=.54*v;legs[1].rotation.x=-.54*v
 arms[0].rotation.x=a[8]?.74:-.47*v;arms[1].rotation.x=.47*v
 arms[1].rotation.z=waving?2.09+(still?0:.26*Math.sin(t*.013)):talking?.68:.18
 head.rotation.x=still?0:talking?.06*Math.sin(t*.008):.018*Math.sin(t*.003)
 mouth.visible=talking&&!still;mouth.scale.y=.013+.025*Math.abs(Math.sin(t*.016))
 }
 root.pose(0);return root
}
let fitting=null,tabDress=0,trial=[],spin=.18,fitIndex=0
function stopFitting(){if(!fitting)return;cancelAnimationFrame(fitting.frame);dispose(fitting.r,fitting.s);fitting=null}
function wardrobe(){
 stopFitting();closeBox();destroyWorld();zone=-1;hud.innerHTML='';tools();tabDress=0;spin=.18
 trial=outfit(visitor.look);if(!visitor.look){let i=dressOptions[4][1].findIndex(c=>parseInt(c.slice(1),16)===Number(visitor.color));if(i>=0)trial[4]=i}
 stage.innerHTML='<main class="tailor"><div class="ward"><section class="mirror"><div class="eyebrow">ห้องแต่งตัว</div><h2>'+esc(visitor.nick)+'</h2><canvas id="doll" aria-label="ลากเพื่อหมุนตัวละคร"></canvas><div class="turn">'+btn('↶','spin-=.6','circle')+'<span>ลากเพื่อหมุนดูชุด</span>'+btn('↷','spin+=.6','circle')+'</div></section><section class="closet"><h2>แต่งตัวก่อนเข้าเมือง</h2><div id="wardChoices"></div><div class="wardEnd">'+btn('สุ่มชุด','randomDress()')+btn('เข้าเมือง · Enter '+icon('arrow'),'wear()','main')+'</div></section></div></main>'
 startTune();let el=$('#doll')
 try{
 let r=renderer(el),s=new T.Scene(),cam=new T.PerspectiveCamera(32,1,.1,45);lighting(s);put(s,new T.DirectionalLight(0xffb569,1.2),-1,2,-3)
 let podium=group(s);cyl(podium,G,0,-.058,0,.986,.083,1);cyl(podium,0x19484a,0,-.014,0,.949,.041);ring(podium,G,0,.013,0,.818,.015);around(30,(_,a)=>box(podium,G,Math.cos(a)*.89,.01,Math.sin(a)*.89,.041,.021,.041).rotation.y=.78-a)
 let f=fitting={r,s};tools();let drag=null;el.onpointerdown=e=>{drag=[e.clientX,spin];el.setPointerCapture(e.pointerId)};el.onpointermove=e=>{if(drag)spin=drag[1]+(e.clientX-drag[0])*.019};el.onpointerup=el.onpointercancel=()=>drag=null
 function frame(t){if(f!==fitting)return;f.frame=requestAnimationFrame(frame);if(t-f.last<32||!f.doll)return;f.last=t
 let w=el.clientWidth,h=el.clientHeight;if(!w||!h)return;if(f.w!==w||f.h!==h){f.w=w;f.h=h;r.setSize(w,h,false);cam.aspect=w/h;cam.position.set(0,1.6,Math.max(4.85,3.16/cam.aspect));cam.lookAt(0,1.1,0);cam.updateProjectionMatrix()}
 f.doll.rotation.y=spin;f.doll.pose(t,0,t<950+f.changed);r.render(s,cam)}
 f.frame=requestAnimationFrame(frame)
 }catch{el.style.display='none';el.insertAdjacentHTML('afterend','<div id="flatLook"></div>')}
 dressMenu()
}
function switchDress(i){tabDress=i;dressMenu(false)}
function randomDress(){trial=dressOptions.map(([,arr],i)=>{let a=arr.map((x,j)=>j).filter(j=>unlocked(i,j));return a[Math.floor(Math.random()*a.length)]});dressMenu()}
function changeDress(i,j){if(!unlocked(i,j))return notify("แลกชิ้นนี้ด้วยเบี้ยที่ร้านค้าก่อน");trial[i]=j;dressMenu()}
function dressMenu(change=true){
 let sections=[[0,1,2],[3,4,5,6],[7,8]]
 $('#wardChoices').innerHTML='<div class="wardTabs">'+['หน้าตาและผม','ชุดไทย','ของตกแต่ง'].map((v,i)=>btn(v,'switchDress('+i+')',tabDress===i?'lit':'plain')).join('')+'</div>'+sections[tabDress].map(i=>{
 let [title,list]=dressOptions[i]
 return '<div class="swatch"><b>'+title+'</b><div>'+list.map((name,j)=>!unlocked(i,j)?'':btn(name[0]==='#'?(trial[i]===j?'✓':''):name,'changeDress('+i+','+j+')',(name[0]==='#'?'paint ':'sm ')+(trial[i]===j?'active':''),'aria-pressed="'+(trial[i]===j)+'" aria-label="'+(name[0]==='#'?title+' '+(j+1):name)+'" '+(name[0]==='#'?'style="background:'+name+'"':''))).join('')+'</div></div>'}).join('')
 if(!change)return
 if(fitting){let f=fitting;if(f.doll){f.s.remove(f.doll);free(f.doll)}f.doll=avatar(f.s,trial);f.changed=performance.now()}
 else if($('#flatLook'))$('#flatLook').innerHTML=paperDoll(trial)
}
function paperDoll(a){let c=i=>dressOptions[i][1][a[i]];return '<svg style="width:125px;height:170px" viewBox="0 0 100 150"><path fill="'+c(6)+'" d="M30 90H70L78 142H22Z"/><path fill="'+c(4)+'" d="M26 52H74L85 91H15Z"/><circle cx="50" cy="32" r="28" fill="'+c(0)+'"/><path fill="'+c(2)+'" d="M20 30Q22 -8 64 5Q82 12 79 33L47 13Z"/><circle cx="40" cy="34" r="3"/><circle cx="60" cy="34" r="3"/><path d="M43 44Q50 51 57 44" fill="none" stroke="#41212a" stroke-width="2"/></svg>'}
function wear(){visitor.look=trial.slice();visitor.color=String(paint(trial,4));save();send({op:'look',look:visitor.look});stopFitting();lobby()}

// Only the storyteller has a face. Exhibit models retain the original instrument.
function drumTeacher(p){
 instrument(p,4)
 let face=group(p,0,.98,.678)
 for(let j of [-1,1]){
  ball(face,W,j*.217,.06,0,.159,.174,.068)
  ball(face,black,j*.217,.06,.048,.115,.141,.06)
  ball(face,W,j*.217-.036,.106,.105,.03)
  ring(face,0x472817,j*.217,.06,.055,.173,.018).rotation.x=0
  ball(face,W,j*.232,.284,-.039,.138,.031,.047).rotation.z=j*.18
  ball(face,0xf78364,j*.362,-.095,-.009,.074,.031,.032)
 }
 box(face,0x472817,0,.057,.09,.093,.025,.027)
 ring(face,black,0,-.105,.031,.09,.022,PI).rotation.x=PI
 for(let j of [-1,1])ball(face,W,j*.098,-.091,.081,.126,.048,.039).rotation.z=-j*.21
 batch(p)
}
