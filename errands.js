// ภารกิจระหว่างทาง: คุยกับชาวเมือง ดูว่าต้องใช้เครื่องมืออะไร ไปซื้อที่ร้าน แล้วกลับมาทำ
const errands=[
 {id:'sandal',icon:'🌼',who:'ป้าจันทน์',name:'ดอกไม้จันทน์ริมทาง',at:[-3.9,-8.4],need:['scissors'],pay:20,look:[1,5,6,0,6,0,2,2,0],ask:'ป้าทำดอกไม้จันทน์แจกคนที่มาถวายอาลัย คนมาเยอะจนตัดไม่ทัน ช่วยป้าสักดอกได้ไหม',lack:'งานนี้ต้องตัดกระดาษ แต่ป้ามีกรรไกรเล่มเดียว หนูต้องมีกรรไกรของตัวเองก่อนนะ',learn:'ดอกไม้จันทน์พระราชทานในงานพระบรมศพ มีประชาชนจิตอาสาช่วยกันทำทั่วประเทศ',gift:['🌼','ดอกไม้จันทน์ของป้าจันทน์'],go:q=>Hands.sandalwood({title:q.name,goal:'ช่วยป้าจันทน์ทำดอกไม้แจกผู้มาถวายอาลัย',done:()=>doneErrand(q)})},
 {id:'lotus',icon:'🪷',who:'พี่ผกา',name:'ดอกบัวกระดาษประดิษฐ์',at:[21.4,-14.6],need:['paper','glue'],pay:25,look:[0,3,1,1,3,1,4,1,0],ask:'ดอกบัวสดเหี่ยวเร็ว พี่เลยทำดอกบัวกระดาษไว้บูชา อยู่ได้นานและใช้ซ้ำได้ มาลองพับกลีบกันไหม',lack:'ต้องใช้กระดาษสีบัวพับกลีบ กับกาวแป้งเปียกไว้ติด',learn:'ดอกบัวเป็นเครื่องบูชาในพุทธศาสนา งานดอกไม้ประดิษฐ์เป็นหนึ่งในงานช่างไทย',gift:['🪷','ดอกบัวกระดาษ'],go:q=>Hands.lotus(()=>doneErrand(q))},
 {id:'garland',icon:'💐',who:'น้องมะลิ',name:'เก็บดอกไม้ร้อยมาลัย',at:[-5.6,9.8],need:['basket'],pay:20,look:[0,4,0,2,1,1,0,1,0],ask:'หนูจะร้อยมาลัยถวายหน้าพระบรมฉายาลักษณ์ ช่วยเก็บดอกไม้เรืองแสงข้างทางให้หนูห้าดอกได้ไหมคะ',lack:'ถือมือเปล่าดอกไม้จะช้ำ ต้องมีตะกร้าสานก่อนค่ะ',learn:'พระบรมฉายาลักษณ์คือภาพถ่าย พระบรมสาทิสลักษณ์คือภาพวาด',gift:['💐','มาลัยดอกมะลิ'],count:[()=>visitor.flags.pick?.length||0,5,'ดอกไม้'],go:q=>Hands.garland(()=>doneErrand(q))},
 {id:'fish',icon:'🐟',who:'น้องปลา',name:'ให้อาหารปลาที่สระบัว',at:[-8.8,-20.8],need:['fish'],pay:15,look:[1,2,0,0,4,2,1,0,0],ask:'ปลาในสระหิวแล้ว โปรยอาหารช้า ๆ ให้หน่อย ถ้าโปรยเยอะไปน้ำจะเสียนะ',lack:'อาหารปลาหมดถุงพอดี ที่ร้านแม่ค้าพิกุลมีขาย',learn:'อาหารที่เหลือทำให้น้ำเน่าและออกซิเจนลดลง กังหันน้ำชัยพัฒนาในโซน 3 ช่วยแก้ปัญหานี้',gift:['🐟','เหรียญเพื่อนปลา'],go:q=>Hands.fishes(()=>doneErrand(q))},
 {id:'sweep',icon:'🧹',who:'ลุงใจดี',name:'จิตอาสากวาดลาน',at:[6.7,-17.4],need:['broom'],pay:15,look:[2,1,6,0,5,0,3,0,0],ask:'คนมาไหว้ที่ลานทั้งวัน ใบไม้เต็มไปหมด ลุงกวาดคนเดียวไม่ไหว',lack:'ไม้กวาดลุงมีอันเดียว หาไม้กวาดทางมะพร้าวมาช่วยกันหน่อย',learn:'ช่วงงานพระบรมศพ มีจิตอาสาช่วยแจกน้ำ เก็บขยะ และรับส่งผู้คนรอบสนามหลวง',gift:['💛','ริบบิ้นจิตอาสา'],go:q=>Hands.sweep(()=>doneErrand(q))},
 {id:'bow',icon:'🏹',who:'ครูราม',name:'ซ้อมยิงธนูแบบพระราม',at:[12.2,-15.2],need:['bow'],pay:30,look:[2,0,0,0,2,0,1,0,0],ask:'รู้ไหมว่าทำไมฝรั่งเรียกพระมหากษัตริย์ไทยว่า King Rama ยิงให้โดนเป้า แล้วครูจะเล่าให้ฟังทีละเรื่อง',lack:'ต้องมีธนูไม้ไผ่ของตัวเองก่อน ดูในตู้อาวุธฝึกซ้อมที่ร้านนะ',learn:'พระรามคืออวตารของพระนารายณ์ ใช้ศรเป็นอาวุธ ชื่อ King Rama มาจากความเชื่อเรื่องสมมติเทพ',gift:['🎯','ตราศิษย์ครูราม'],go:q=>Hands.archery(()=>doneErrand(q))},
 {id:'garden',icon:'🌻',who:'ตาปลูก',name:'ปลูกดาวเรืองริมทาง',at:[-21.4,-30.2],need:['hoe'],pay:20,look:[2,1,6,1,1,2,3,0,0],ask:'ตาอยากให้ทางเดินเป็นสีเหลือง สีวันพระราชสมภพของในหลวงรัชกาลที่ ๙ ช่วยตาปลูกดาวเรืองทีสิ',lack:'ดินแข็งนะหลาน ใช้มือขุดไม่ไหว ต้องมีจอบน้อยสักเล่ม',learn:'ก่อนงานถวายพระเพลิง คนไทยปลูกดาวเรืองให้บานพร้อมกันทั่วประเทศ',gift:['🌻','เมล็ดดาวเรือง'],go:q=>Hands.garden(()=>doneErrand(q))},
 {id:'mask',icon:'👹',who:'ช่างขวัญ',name:'ลงสีหัวโขน',at:[17.6,-41.2],need:['brush'],pay:20,look:[0,2,3,1,4,1,2,1,0],ask:'คืนนี้โขนขึ้นเวที แต่หัวทศกัณฐ์ยังไม่ได้ลงสีเลย ช่วยฉันหน่อยได้ไหม',lack:'พู่กันฉันขนหลุดหมดแล้ว ต้องใช้พู่กันช่างเขียนของเธอ',learn:'สีหัวโขนบอกตัวละคร ทศกัณฐ์หน้าเขียว หนุมานหน้าขาว',gift:['👹','หัวโขนจิ๋ว'],go:q=>Hands.mask(()=>doneErrand(q))},
 {id:'khon',icon:'🗡️',who:'พี่เขน',name:'ซ้อมโขนยกรบ',at:[6.2,-37.8],need:['sword'],pay:25,look:[1,0,0,0,0,0,6,2,0],ask:'พี่ซ้อมชุดยกรบอยู่ แต่คู่ซ้อมไม่มา มารับดาบให้พี่หน่อย',lack:'มือเปล่าซ้อมไม่ได้ ต้องมีดาบไม้ฝึกโขน ถ้ามีโล่หวายด้วยจะพลาดได้มากขึ้น',learn:'โขนในงานมหรสพสมโภชเล่นเรื่องรามเกียรติ์ ท่ารบต้องซ้อมให้ตรงกันทุกจังหวะ',gift:['🎭','ผ้าคาดเอวนักรบ'],go:q=>Hands.khon(()=>doneErrand(q))},
 {id:'lamp',icon:'🏮',who:'ลุงโคม',name:'จุดโคมก่อนถึงเรือนอากง',at:[-6.2,-41],need:['lamp'],pay:20,look:[1,1,6,0,2,0,3,0,0],ask:'ทางไปเรือนอากงมืด ช่วยลุงจุดโคมริมถนนให้ครบหกดวงที',lack:'ต้องมีโคมต่อไฟไว้ต่อเปลวไปแต่ละดวง',learn:'โคมแดงของชาวจีนสื่อถึงความสว่างและความเป็นมงคล ชุมชนจีนในไทยร่วมถวายอาลัยด้วยพิธีกงเต๊ก',gift:['🏮','โคมแดงจิ๋ว'],count:[()=>visitor.flags.lit?.length||0,6,'โคม'],go:q=>doneErrand(q)}
]
locals.push(...errands.map((q,i)=>[q.at[0],q.at[1],q.who,q.name,i]))
const active=id=>visitor.flags.started?.[id]&&!visitor.flags.side?.[id]
function goErrand(i){if(modal.open)closeBox();if(!world?.town)lobby();if(!world?.town)return localTalk(i);let [x,z]=errands[i].at;townRoute(world,x,z+2,104+i)}
function backToErrand(){let i=errands.findIndex(q=>q.id===visitor.flags.want);if(modal.open)closeBox();if(world?.boutique)Boutique.leave();if(i>=0)goErrand(i)}
function walkSpot(x,z,what){if(modal.open)closeBox();if(world?.town)townRoute(world,x,z,what==='altar'?304:-1)}
function arriveAt(w,n){if(n>=300)return altar();localTalk(n-100)}
function localTalk(i){
 let q=errands[i],f=visitor.flags,done=f.side?.[q.id],miss=q.need.filter(id=>!hasGear(id)),start=f.started?.[q.id]
 let tools='<div class="needs">'+q.need.map(id=>{let g=gearOf(id),h=hasGear(id);return '<span class="'+(h?'have':'miss')+'">'+g.icon+' '+g.name+'<b>'+(h?'✓ มีแล้ว':'ยังไม่มี • '+g.price+' เบี้ย')+'</b></span>'}).join('')+'</div>'
 let head='<div class="npcTalk"><i>'+q.icon+'</i><div>',body,act
 if(done){body='<p>ขอบใจมากนะที่มาช่วย</p>'+info(q.learn);act=(q.id==='lamp'?'':btn('ช่วยอีกครั้ง','startErrand('+i+')'))+btn('เดินต่อ','closeBox()','main')}
 else if(miss.length){f.want=q.id;save();refreshHUD();body='<p>'+q.ask+'</p><p class="lack">'+q.lack+'</p>'+tools;act=btn('ไปซื้อที่ร้านค้า','toShop()','main')+btn('ไว้ก่อน','closeBox()')}
 else if(q.count&&start&&q.count[0]()<q.count[1]){body='<p>ได้'+q.count[2]+'แล้ว '+q.count[0]()+' จาก '+q.count[1]+' มองหาจุดเรืองแสงในเมือง</p>';act=btn('ไปต่อ','closeBox()','main')+btn('ดูแผนที่','townMap()')}
 else{body='<p>'+(q.count&&start?'ครบแล้ว มาทำขั้นสุดท้ายกัน':q.ask)+'</p>'+tools;act=btn(q.count&&!start?'รับงาน':'ลงมือทำ','startErrand('+i+')','main')+btn('ไว้ก่อน','closeBox()')}
 openBox(q.who+' • '+q.name,head+body+'<small>ค่าตอบแทน '+(done?'ได้รับแล้ว':q.pay+' เบี้ย และของที่ระลึก')+'</small></div></div>'+row(act))
 if(!muted)say(done?'ขอบใจมากนะที่มาช่วย':miss.length?q.lack:q.ask)
}
function startErrand(i){
 let q=errands[i],f=visitor.flags;if(!q.need.every(hasGear))return localTalk(i)
 f.started??={};let first=!f.started[q.id];f.started[q.id]=true;save()
 if(q.count&&!f.side?.[q.id]&&q.count[0]()<q.count[1]){closeBox();refreshHUD();return notify(q.id==='lamp'?'เดินไปที่โคมมืดบนถนนหน้าเรือนอากง แล้วกด Space bar':'มองหาดอกไม้เรืองแสงข้างทาง เดินผ่านแล้วเก็บได้เลย')}
 closeBox();q.go(q)
}
function doneErrand(q){
 let f=visitor.flags;f.side??={};let first=!f.side[q.id];f.side[q.id]=true;if(f.want===q.id)delete f.want;save()
 if(first){earn(q.pay,q.name);giveGift('e-'+q.id,q.gift[0],q.gift[1],'จาก'+q.who)}
 refreshHUD()
 openBox('งานสำเร็จ • '+q.name,'<div class="resultCard"><div class="giftPop"><i>'+q.gift[0]+'</i><small>'+(first?'ได้รับ':'มีแล้ว')+'</small><b>'+q.gift[1]+'</b></div><div><p><b>'+q.who+'เล่าให้ฟัง</b>'+q.learn+'</p>'+(first?'<p><b>ค่าตอบแทน</b>'+q.pay+' เบี้ย</p>':'')+'</div></div>'+row(btn('เดินต่อ','closeBox()','main')+btn('งานอื่น ๆ','errandList()')))
}
function errandList(){
 let f=visitor.flags
 openBox('ภารกิจระหว่างทาง','<div class="errandList">'+errands.map((q,i)=>{let done=f.side?.[q.id],ok=q.need.every(hasGear);return '<button type="button" onclick="goErrand('+i+')" class="'+(done?'done':'')+'"><i>'+q.icon+'</i><span><b>'+q.name+'</b><small>'+q.who+' • ใช้ '+q.need.map(id=>gearOf(id).icon+gearOf(id).name).join(' ')+'</small></span><em>'+(done?'✓ เสร็จ':ok?'พร้อมทำ':q.pay+' เบี้ย')+'</em></button>'}).join('')+'</div>'+row(btn('แผนที่','townMap()')+btn('เดินต่อ','closeBox()','main')),true)
}
// ---------- เป้าหมายถัดไป ----------
function nextAim(){
 let f=visitor.flags,i=errands.findIndex(q=>q.id===f.want)
 if(i>=0){let q=errands[i],miss=q.need.find(id=>!hasGear(id));return miss?{label:'↗ ซื้อ'+gearOf(miss).name,why:'สำหรับช่วย'+q.who,at:gates[3],go:()=>walkTo(3)}:{label:'↗ กลับไปหา'+q.who,why:'เครื่องมือครบแล้ว',at:q.at,go:()=>goErrand(i)}}
 let z=counts(visitor.done).findIndex(n=>n<4)
 if(z>=0)return {label:'↗ โซน '+(z+1)+' '+rooms[z],why:chapters[z][2],at:gates[z],go:()=>walkTo(z)}
 if(purse().gifts.some(g=>g[0]==='box')){let j=errands.findIndex(q=>!f.side?.[q.id]);if(j>=0)return {label:'↗ ช่วย'+errands[j].who,why:errands[j].name,at:errands[j].at,go:()=>goErrand(j)}}
 return {label:'↗ ลานจารึกรัก',why:'นำของครบสามอย่างไปวาง',at:[0,-13],go:toAltar}
}
function followAim(){nextAim().go()}
function townHint(w){
 let n=nextAim()
 if(!hasGear('compass'))return 'เดินด้วย W A S D หรือลูกศร • M เปิดแผนที่ • Enter / Space คุยและทำภารกิจ'
 let dx=n.at[0]-w.x,dz=n.at[1]-w.z,a=Math.atan2(dx,-dz)-w.angle
 return '🧭 '+['↑','↗','→','↘','↓','↙','←','↖'][((Math.round(a/(PI/4))%8)+8)%8]+' '+n.label.slice(2)+' อีก '+Math.round(Math.hypot(dx,dz))+' ก้าว'
}
// ---------- ผู้คนและของเก็บในเมือง ----------
function localPeople(w,t,project){
 if(!w.people){
  w.people=errands.map((q,i)=>{
   let [x,z]=q.at,a=avatar(w.s,q.look);a.position.set(x,.03,z);a.userData.local=i
   let stall=group(w.s,x+(x>0?1.5:-1.5),0,z-.2);stall.userData.local=i
   box(stall,0x8a4a26,0,.8,0,1.5,.08,.8);for(let h of [-1,1])box(stall,D,h*.62,.4,0,.08,.8,.7);box(stall,[0xc2475c,0x2f7f73,0xd9982f][i%3],0,.62,.41,1.5,.36,.02)
   let g=gearShape(stall,q.need[0]);g.position.set(0,.84,0);batch(stall);solids.push([x+(x>0?1.5:-1.5),z-.2,.85])
   let e=document.createElement('button');e.type='button';e.className='label npcTag';e.hidden=true;e.onclick=()=>goErrand(i);$('#hud').append(e)
   return {a,x,z,e}})
 }
 let best=2.5,near=-1
 w.people.forEach((p,i)=>{
  let d=Math.hypot(p.x-w.x,p.z-w.z);p.a.visible=d<24
  if(d<24){p.a.rotation.y=d<7?Math.atan2(w.x-p.x,w.z-p.z):0;p.a.pose(t,0,d<4,false,false)}
  if(d<17){let s=visitor.flags.side?.[errands[i].id],txt=(s?'✓ ':visitor.flags.want===errands[i].id?'❓ ':'❗ ')+errands[i].who;if(p.e.textContent!==txt)p.e.textContent=txt;project(p.e,p.x,2.35,p.z)}else p.e.hidden=true
  if(d<best){best=d;near=i}
 })
 if(near>=0){let q=errands[near];return promptAt(w,q.who,visitor.flags.side?.[q.id]?'ทักทาย':q.name,()=>localTalk(near))}
 if(active('lamp')){let i=lanternSpots.findIndex(([x,z],i)=>Math.hypot(x-w.x,z-w.z)<2.3&&!visitor.flags.lit?.includes(i));if(i>=0)return promptAt(w,'โคมดวงที่ '+(i+1),'จุดโคม',()=>lightLamp(w,i))}
 if(Math.hypot(w.x-PLAZA[0],w.z-PLAZA[1])<3.2)return promptAt(w,'ลานจารึกรัก','ดูกล่องถวายความอาลัย',altar)
 if(!w.sitting&&!w.goal){let i=benches.findIndex(([x,z])=>Math.hypot(x-w.x,z-w.z)<1.55);if(i>=0)return promptAt(w,'ม้านั่ง','นั่งพัก',()=>restAt(w,i))}
 promptAt(w)
}
const restTalk=['กงเต๊กหลวงถวายในหลวงรัชกาลที่ ๙ จัดที่พระที่นั่งดุสิตมหาปราสาท ๕ ครั้ง','ประโคมย่ำยามเริ่ม ๖ โมงเช้า และเว้นทุก ๓ ชั่วโมง','“พระเมรุ” อ่านว่า พระ-เมน','พสกนิกร หมายถึง คนที่อยู่ในแผ่นดินเดียวกัน','ในหลวงรัชกาลที่ ๙ ทรงพระราชนิพนธ์เพลงไว้ ๔๘ เพลง']
function restAt(w,i){let [x,z,a]=benches[i];w.bench=[w.x,w.z];w.x=x;w.z=z;w.dir=a;w.seatDir=a;w.sitting=true;keys={};motionState(w);notify('นั่งพัก • '+restTalk[i%restTalk.length]+' • กดเดินเพื่อลุก')}
function lightLamp(w,i){(visitor.flags.lit??=[]).push(i);save();w.life.lamps[i].material.color.set(0xffb23f);w.life.lamps[i].material.emissive.set(0xff7a1e);tone(660,.5);let n=visitor.flags.lit.length;notify('จุดแล้ว '+n+'/6 ดวง');if(n===6)setTimeout(()=>doneErrand(errands.find(q=>q.id==='lamp')),700)}
function townLife(w,t){
 let f=visitor.flags,L=w.life
 if(!L){
  L=w.life={shells:[],flowers:[],lamps:[]}
  shellSpots.forEach(([x,z],i)=>{let g=group(w.s,x,.55,z);ball(g,0xfff0cf,0,0,0,.2,.15,.27);box(g,0x8a5a35,0,-.12,0,.05,.05,.38);ring(g,G,0,0,0,.36,.025).rotation.x=0;batch(g);g.visible=!f.shells?.includes(i);L.shells.push(g)})
  flowerSpots.forEach(([x,z],i)=>{let g=group(w.s,x,.1,z);cyl(g,0x4d8a4f,0,.25,0,.03,.5,.03,5);bloom(g,.36,2,[0xfff6df,0xe5637d,0xf7b62f][i%3]).position.y=.55;ring(g,0xffe27a,0,.04,0,.6,.05);batch(g);g.visible=false;L.flowers.push(g)})
  lanternSpots.forEach(([x,z],i)=>{let g=group(w.s,x,0,z),on=f.lit?.includes(i);cyl(g,D,0,1.2,0,.07,2.4,.09,8);box(g,D,.25,2.35,0,.6,.06,.06);L.lamps.push(mesh(g,new T.SphereGeometry(.34,14,10),new T.MeshStandardMaterial({color:on?0xffb23f:0x59332c,emissive:on?0xff7a1e:0}),.5,1.95,0));cyl(g,G,.5,2.3,0,.13,.08,.13,8);solids.push([x,z,.3])})
  let g=group(w.s,PLAZA[0],0,PLAZA[1]);cyl(g,0xfff0cf,0,.22,0,1.5,.44,1.6,8);cyl(g,0xb06b34,0,.62,0,1.05,.4,1.15,8);cyl(g,G,0,.86,0,1.12,.08,1.12,8);box(g,0x7d2435,0,1.05,0,1.3,.32,.9);box(g,G,0,1.23,0,1.36,.05,.96)
  around(8,(i,a)=>bloom(g,.2,2,0xffd04f).position.set(Math.sin(a)*1.3,.5,Math.cos(a)*1.3));batch(g)
  let gifts=[0,1,2].map(z=>{let q=group(g,(z-1)*.42,1.28,0);if(z===0){cyl(q,0x6f9a4a,0,.12,0,.02,.24);bloom(q,.17,2,0xfff0cf).position.y=.26}if(z===1){let a=group(q);instrument(a,0);a.scale.setScalar(.16)}if(z===2){box(q,W,0,.12,0,.26,.24,.2);let r=cyl(q,0xa63a2a,0,.31,0,.02,.16,.24,4);r.rotation.y=PI/4}return q})
  put(w.s,new T.PointLight(0xffd27a,14,9),0,3,PLAZA[1])
  w.altar=()=>gifts.forEach((q,z)=>q.visible=!!visitor.flags.placed?.includes(z));w.altar()
 }
 if(w.bench&&!w.sitting){[w.x,w.z]=w.bench;w.bench=null}
 let tt=still?0:t*.001
 L.shells.forEach((g,i)=>{if(!g.visible)return;g.rotation.y=tt*1.6+i;g.position.y=.55+Math.sin(tt*2+i)*.08
  if(Math.hypot(g.position.x-w.x,g.position.z-w.z)<.95){g.visible=false;(f.shells??=[]).push(i);purse().coins+=2;save();tone(988,.15);setTimeout(()=>tone(1319,.25),80);drawCard();notify('เก็บเบี้ยหอยได้ +2 เบี้ย')}})
 let pick=active('garland')
 L.flowers.forEach((g,i)=>{g.visible=!!pick&&!f.pick?.includes(i)&&(f.pick?.length||0)<5;if(g.visible&&Math.hypot(g.position.x-w.x,g.position.z-w.z)<1.1){(f.pick??=[]).push(i);save();tone(784,.2);notify(f.pick.length<5?'เก็บดอกไม้แล้ว '+f.pick.length+'/5':'ดอกไม้ครบแล้ว กลับไปหาน้องมะลิได้เลย');if(f.pick.length>=5){f.want='garland';refreshHUD()}}})
}
