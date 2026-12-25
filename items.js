// ระบบไอเทม: ของที่ซื้อจากร้าน ของที่ระลึกจากภารกิจ และแถบข้อมูลผู้เล่นด้านบน
const gearCases=['ตู้งานประดิษฐ์','ตู้เครื่องใช้','ตู้อาวุธฝึกซ้อม','ตู้นักเดินทาง']
const gear=[
 {id:'scissors',icon:'✂️',name:'กรรไกรทอง',price:15,box:0,desc:'ตัดกระดาษเป็นกลีบดอกไม้'},
 {id:'glue',icon:'🧴',name:'กาวแป้งเปียก',price:8,box:0,desc:'ติดกลีบกระดาษให้แน่น'},
 {id:'paper',icon:'📄',name:'กระดาษสีบัว',price:8,box:0,desc:'กระดาษสีชมพูสำหรับพับกลีบบัว'},
 {id:'brush',icon:'🖌️',name:'พู่กันช่างเขียน',price:10,box:0,desc:'ลงสีหัวโขนและลายไทย'},
 {id:'basket',icon:'🧺',name:'ตะกร้าสาน',price:12,box:1,desc:'ใส่ดอกไม้ที่เก็บระหว่างทาง'},
 {id:'lamp',icon:'🏮',name:'โคมต่อไฟ',price:12,box:1,desc:'จุดโคมริมถนนให้สว่าง'},
 {id:'hoe',icon:'⛏️',name:'จอบน้อย',price:15,box:1,desc:'ขุดดินปลูกดอกไม้และผัก'},
 {id:'broom',icon:'🧹',name:'ไม้กวาดทางมะพร้าว',price:8,box:1,desc:'กวาดใบไม้ในลาน'},
 {id:'sword',icon:'🗡️',name:'ดาบไม้ฝึกโขน',price:20,box:2,desc:'ใช้ซ้อมท่ารบกับคณะโขน'},
 {id:'bow',icon:'🏹',name:'ธนูไม้ไผ่',price:25,box:2,desc:'ใช้ซ้อมยิงเป้าแบบพระราม'},
 {id:'shield',icon:'🛡️',name:'โล่หวาย',price:15,box:2,desc:'พลาดจังหวะซ้อมโขนได้เพิ่ม 3 ครั้ง'},
 {id:'fish',icon:'🍚',name:'อาหารปลา',price:5,box:3,desc:'โปรยให้ปลาที่สระบัว'},
 {id:'shoes',icon:'👟',name:'รองเท้าเดินไว',price:30,box:3,desc:'เดินและวิ่งในเมืองเร็วขึ้น'},
 {id:'lens',icon:'🔍',name:'แว่นขยายนักสืบ',price:20,box:3,desc:'ขอคำใบ้ได้โดยไม่เสียเบี้ย'},
 {id:'compass',icon:'🧭',name:'เข็มทิศนำทาง',price:10,box:3,desc:'บอกทิศและระยะไปยังเป้าหมายถัดไป'}
]
const caseSpots=[[-4.75,8.2],[-4.75,12.7],[4.75,8.2],[4.75,12.7]]
const gearOf=id=>gear.find(g=>g.id===id)
function hasGear(id){return !!visitor&&(purse().gear||[]).includes(id)}
const START_COINS=30
purse=function(){
 let f=visitor.flags
 if(!f.bag){let wins={};for(let i of visitor.done)wins[i]=10;for(let j of f.folds?.done||[])wins[12+j]=5;f.bag={wins,coins:Object.values(wins).reduce((a,b)=>a+b,0),faults:{},owned:[]}}
 let b=f.bag;b.gear??=[];b.gifts??=[]
 if(!b.start){b.start=true;b.coins+=START_COINS}
 return b
}
const oldPenalty=penalty
penalty=function(hint=false,k=missionId()){if(hint&&hasGear('lens'))return 0;return oldPenalty(hint,k)}
function earn(n,label){purse().coins+=n;save();income(n,label);refreshHUD()}
function giveGift(id,icon,name,from){let b=purse();if(!b.gifts.some(g=>g[0]===id)){b.gifts.push([id,icon,name,from]);save()}refreshHUD()}

// ---------- แถบข้อมูลผู้เล่น ----------
function playerCard(){
 if(!visitor)return ''
 let b=purse(),items=[...b.gear.map(id=>[gearOf(id)?.icon,gearOf(id)?.name]),...b.owned.map(i=>['👘',stock[i]?.[0]])].filter(v=>v[0])
 let side=Object.keys(visitor.flags.side||{}).length
 return '<button type="button" class="pcMain" onclick="myItems()" aria-label="เปิดกระเป๋าของ '+esc(visitor.nick)+'"><span class="pcFace" style="--shirt:'+dressOptions[4][1][outfit(visitor.look)[4]]+'">'+esc([...visitor.nick][0]||'?')+'</span><span class="pcName"><small>ผู้จารึก</small><b>'+esc(visitor.nick)+'</b></span></button>'+
 '<span class="pcStat coin" title="จำนวนเบี้ย">'+shellMoney(b.coins)+'<small>เบี้ย</small></span>'+
 '<span class="pcStat" title="ภารกิจหลักที่ผ่าน"><b>'+visitor.done.length+'/12</b><small>ภารกิจหลัก</small></span>'+
 '<span class="pcStat" title="ภารกิจระหว่างทาง"><b>'+side+'/'+errands.length+'</b><small>ระหว่างทาง</small></span>'+
 '<button type="button" class="pcItems" onclick="myItems()" title="ไอเทมพิเศษจากร้านค้า"><small>ไอเทมพิเศษ</small><span>'+(items.length?items.slice(0,6).map(([a,n])=>'<i title="'+esc(n)+'">'+a+'</i>').join('')+(items.length>6?'<em>+'+(items.length-6)+'</em>':''):'<em>ยังไม่มี</em>')+'</span></button>'
}
function drawCard(){
 if(!visitor)return
 let el=$('#playerCard');if(!el){el=document.createElement('div');el.id='playerCard';el.className='glass';hud.append(el)}
 el.innerHTML=playerCard()
}
refreshHUD=function(){
 if(!visitor||!$('#hud')?.children.length)return
 let r=$('#questRail');if(!r)return
 drawCard()
 let rest=zone<0?[]:[0,1,2,3].filter(i=>!visitor.done.includes(i+4*zone))
 r.innerHTML=(zone>=0?btn('ภารกิจ '+(4-rest.length)+'/4','missionBoard()','sm'):btn('📜 ภารกิจ','questBook()','sm'))+btn('แชท'+(unread?' • '+unread:''),'talkRoom()','sm')+(zone===-1?rateButton():'')+(needsExit()?exitLink(zone):'')+(zone===2?btn('กระดานโครงการ','projectBoard()','sm'):'')+(zone>=0&&rest.length?btn('↗ '+(rest[0]+1)+' • '+stations[4*zone+rest[0]]+'<small>'+esc(missions[4*zone+rest[0]].goal)+'</small>',zone===2?'P.next()':'focusAt('+rest[0]+')','guideTip'):'')
 if(zone===-1)r.innerHTML+=btn(nextAim().label+'<small>'+esc(nextAim().why)+'</small>','followAim()','guideTip')
}
function myItems(tab=0){
 let b=purse(),body
 if(tab===0)body=b.gear.length||b.owned.length?'<div class="itemGrid">'+b.gear.map(id=>{let g=gearOf(id);return g?'<div class="itemTile"><i>'+g.icon+'</i><b>'+g.name+'</b><small>'+g.desc+'</small></div>':''}).join('')+b.owned.map(i=>'<div class="itemTile"><i>👘</i><b>'+stock[i][0]+'</b><small>'+shopDetails[i]+'</small></div>').join('')+'</div>':info('ยังไม่มีไอเทมจากร้านค้า ภารกิจระหว่างทางหลายงานต้องใช้เครื่องมือ เช่น กรรไกรสำหรับตัดกลีบดอกไม้จันทน์')
 else body=b.gifts.length?'<div class="itemGrid">'+b.gifts.map(([id,icon,name,from])=>'<div class="itemTile gift"><i>'+icon+'</i><b>'+esc(name)+'</b><small>'+esc(from)+'</small></div>').join('')+'</div>':info('ทำภารกิจสำเร็จแล้ว ผลงานที่ทำเองจะเก็บไว้ที่นี่')
 openBox('กระเป๋าของ '+esc(visitor.nick),'<div class="waresTop">'+shellMoney(b.coins)+btn('ของจากร้านค้า','myItems(0)',tab?'sm':'sm on')+btn('ผลงานของฉัน','myItems(1)',tab?'sm on':'sm')+'</div>'+body+row((zone===-2?'':btn('ไปร้านค้า','toShop()'))+btn('เดินต่อ','closeBox()','main')),true)
}
bag=function(){myItems(1)}

// ---------- ตู้โชว์ในร้าน ----------
function gearShape(p,id){
 let q=group(p),b=(c,...a)=>box(q,c,...a),k=(c,...a)=>cyl(q,c,...a),S=0xcfd8dc
 if(id==='scissors'){for(let h of [-1,1]){let a=group(q,0,.2,0);a.rotation.z=h*.3;box(a,S,0,.17,0,.05,.42,.02);ring(a,G,0,-.14,0,.09,.025).rotation.x=0}}
 if(id==='glue'){k(W,0,.17,0,.11,.3,.12,14);k(0x3f8f80,0,.17,0,.122,.13,.125,14);k(R,0,.37,0,.04,.12,.06,10)}
 if(id==='paper')for(let i=0;i<5;i++)b([0xf59ab4,0xffc6d4][i%2],0,.03+i*.03,0,.44,.02,.34).rotation.y=i*.12
 if(id==='brush'){let a=group(q,0,.26,0);a.rotation.z=.5;cyl(a,0xa3512d,0,0,0,.022,.5,.03,8);cyl(a,black,0,-.31,0,.035,.14,.004,8);cyl(a,G,0,-.23,0,.036,.05,.036,8)}
 if(id==='basket'){k(0xc18b4b,0,.14,0,.25,.24,.17,12);k(0x8a5a2b,0,.25,0,.26,.03,.26,12);ring(q,0x8a5a2b,0,.24,0,.22,.02,PI).rotation.x=0}
 if(id==='lamp'){ball(q,0xe5432d,0,.24,0,.18,.22,.18);for(let y of [.05,.43])k(G,0,y,0,.09,.05,.09,10)}
 if(id==='hoe'){let a=group(q,0,.28,0);a.rotation.z=-.4;cyl(a,0xa3703d,0,0,0,.022,.66,.022,8);box(a,0x77818a,.09,.29,0,.24,.05,.16)}
 if(id==='broom'){let a=group(q,0,.3,0);a.rotation.z=.3;cyl(a,0xa3703d,0,.1,0,.02,.6,.02,8);cyl(a,0xc79b4e,0,-.24,0,.03,.24,.14,8)}
 if(id==='sword'){let a=group(q,0,.3,0);a.rotation.z=-.7;box(a,0xd7a96c,0,.14,0,.06,.56,.025);box(a,G,0,-.15,0,.2,.04,.06);cyl(a,R,0,-.25,0,.026,.18,.026,8)}
 if(id==='bow'){let a=ring(q,0x9c6330,-.1,.3,0,.3,.02,PI);a.rotation.set(0,0,-PI/2);b(W,-.1,.3,0,.008,.6,.008);let r=box(q,D,.06,.3,.01,.52,.014,.014)}
 if(id==='shield'){let a=k(0xb98045,0,.28,0,.26,.05,.26,24);a.rotation.x=PI/2;let c=k(G,0,.28,.04,.09,.05,.09,16);c.rotation.x=PI/2}
 if(id==='fish'){k(0xb77740,0,.1,0,.2,.17,.13,14);ball(q,0xe9cf98,0,.18,0,.17,.07,.17)}
 if(id==='shoes')for(let h of [-1,1]){b(R,h*.11,.08,0,.14,.12,.36);b(W,h*.11,.02,0,.15,.04,.38);b(W,h*.11,.15,.02,.1,.02,.16)}
 if(id==='lens'){let a=group(q,0,.3,0);a.rotation.z=.6;ring(a,G,0,.08,0,.14,.025).rotation.x=0;cyl(a,D,0,-.18,0,.025,.26,.03,8)}
 if(id==='compass'){let a=k(G,0,.1,0,.2,.08,.2,24);k(W,0,.145,0,.17,.01,.17,24);b(R,0,.16,-.06,.04,.01,.13);b(black,0,.16,.06,.04,.01,.13)}
 return q
}
function showCases(w){
 let {s}=w
 caseSpots.forEach(([x,z],c)=>{
  let q=group(s,x,0,z),base=group(q);q.userData.cabinet=c
  box(base,0x5a2f22,0,.4,0,1.15,.8,3.5);box(base,G,0,.83,0,1.22,.07,3.56);box(base,[0x2f7f73,0xb5743a,0x8d2f3b,0x3f5a96][c],0,.88,0,1.08,.04,3.42)
  for(let h of [-1,1])for(let j of [-1,1])box(base,G,h*.55,1.6,j*1.7,.05,1.5,.05)
  box(base,G,0,2.36,0,1.2,.07,3.5);box(base,0x5a2f22,0,1.62,0,1.0,.04,3.3)
  let items=gear.filter(g=>g.box===c);items.forEach((g,i)=>{let a=gearShape(base,g.id),low=i<2;a.position.set(0,low?.92:1.65,(i%2?.8:-.8));a.scale.setScalar(low?1.25:1.12);a.rotation.y=x<0?PI/2:-PI/2})
  batch(base)
  let glass=new T.MeshStandardMaterial({color:0xcdeef0,transparent:true,opacity:.16,roughness:.1,depthWrite:false})
  mesh(q,new T.BoxGeometry(1.12,1.46,3.42),glass,0,1.61,0)
  let m=placard(q,gearCases[c],0,2.72,0,2.1);if(m)m.rotation.y=x<0?PI/2:-PI/2
  let l=put(s,new T.PointLight(0xffe2a6,7,5),x,3.2,z)
 })
}
function gearShop(c=0){
 let b=purse(),list=gear.filter(g=>g.box===c)
 openBox(gearCases[c],'<div class="waresTop">'+shellMoney(b.coins)+gearCases.map((n,i)=>btn(n.replace('ตู้',''),'gearShop('+i+')',i===c?'sm on':'sm')).join('')+btn('ชุดและเครื่องประดับ','browseStore()','sm')+'</div><div class="gearList">'+list.map(g=>{
  let own=hasGear(g.id),use=errands.filter(q=>q.need.includes(g.id)).map(q=>q.name).join(' / ')
  return '<div class="gearCard '+(own?'own':'')+(visitor.flags.want&&errands.find(q=>q.id===visitor.flags.want)?.need.includes(g.id)&&!own?' want':'')+'"><i>'+g.icon+'</i><div><b>'+g.name+'</b><small>'+g.desc+'</small>'+(use?'<small class="use">ใช้กับงาน: '+use+'</small>':'')+'</div>'+shellMoney(g.price)+(own?'<strong class="good">มีแล้ว</strong>':b.coins>=g.price?btn('ซื้อ','buyGear(\''+g.id+'\')','main'):'<strong class="short">ขาด '+(g.price-b.coins)+' เบี้ย</strong>')+'</div>'}).join('')+'</div>'+row(btn('หาเบี้ยได้จากไหน','coinHelp()','sm')+btn('เดินดูต่อ','closeBox()')+(world?.boutique?btn('ออกจากร้าน','Boutique.leave()'):'')),true)
}
function coinHelp(){openBox('วิธีหาเบี้ย',info('ภารกิจหลักในโซน ได้ 10–30 เบี้ย')+info('ภารกิจระหว่างทาง ได้ 15–25 เบี้ย')+info('เบี้ยหอยที่หมุนอยู่บนถนนในเมือง เดินผ่านแล้วเก็บได้ ชิ้นละ 2 เบี้ย')+info('ขายเครื่องแต่งกายคืนให้แม่ค้าพิกุลได้ครึ่งราคา')+row(btn('กลับไปดูตู้','gearShop(0)')+btn('เข้าใจแล้ว','closeBox()','main')))}
function buyGear(id){
 let g=gearOf(id),b=purse();if(!g||hasGear(id)||b.coins<g.price)return
 b.coins-=g.price;b.gear.push(id);save();tone(880);setTimeout(()=>tone(1174),120);refreshHUD();drawCard()
 if($('#shopBalance'))$('#shopBalance').innerHTML=shellMoney(b.coins)
 let q=errands.find(q=>q.id===visitor.flags.want)
 if(q&&q.need.every(hasGear))return openBox('ของครบแล้ว',info(g.icon+' '+g.name+' อยู่ในกระเป๋าแล้ว')+'<p>'+q.who+' รออยู่ที่งาน “'+q.name+'”</p>'+row(btn('กลับไปหา'+q.who,'backToErrand()','main')+btn('ซื้อของต่อ','gearShop('+g.box+')')))
 let next=q?.need.find(n=>!hasGear(n));gearShop(next?gearOf(next).box:g.box);notify('ซื้อ'+g.name+'แล้ว'+(next?' • ยังขาด'+gearOf(next).name:''))
}
