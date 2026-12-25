// Common entry card, short guided introductions and cowrie currency.
const topics=[
 'การถวายอาลัยผ่านคำราชาศัพท์ พระเมรุมาศ ศาสนา และดอกไม้จันทน์',
 'หน้าที่ของเครื่องดนตรีไทย การประโคมย่ำยาม และมหรสพในพระราชพิธี',
 'ความกตัญญูในพิธีกงเต๊ก งานฝีมือช่าง และพระราชกรณียกิจที่ช่วยผู้คน'
]
const zoneGuides=['คุณตาอิน','คุณตาตะโพน','อากงชุน']
function shellMoney(n){
 return '<span class="cowrie" aria-label="'+n+' เบี้ย" title="'+n+' เบี้ย"><svg viewBox="0 0 44 38" aria-hidden="true"><g transform="rotate(-24 22 19)"><ellipse cx="22" cy="20" rx="19" ry="14" fill="#8c522e"/><ellipse cx="22" cy="18" rx="19" ry="14" fill="#ffe3af" stroke="#b98144"/><path d="M5 18Q11 2 29 7Q14 6 10 17Z" fill="#fffaf0"/><path d="M5 19Q23 14 39 19Q23 25 5 19" fill="#572715"/>'+[10,14,18,22,26,30,34].map(x=>'<path d="M'+x+' 13l1 5m0 3-1 4" stroke="#bb8251" stroke-width="1.4" stroke-linecap="round"/>').join('')+'</g></svg><b>'+n+'</b></span>'
}
let entrance=-1
function enter(i){
 if(i===3)return toShop()
 if(![0,1,2].includes(i))return
 if(i!==zone&&exitGuard(()=>enter(i),'ไปโซน '+(i+1)))return
 if(zone===i)return beginZone(i)
 if(world?.town){
  let [x,z]=gates[i]
  world.goal=null;world.route=[];world.dest=-1
  if(Math.hypot(world.x-x,world.z-z)<1.24){world.x=x;world.z=z+2}
 }
 if(zone===1&&world&&world.z< -9.4)world.z=-8.9
 entrance=i
 let amount=120+(i===2?105:0)
 openBox('โซน '+(i+1)+' · '+zones[i],'<section class="entryCard"><div class="entryScene z'+i+'">'+finial()+'<div><small>'+zoneGuides[i]+' รอต้อนรับที่</small><h3>'+rooms[i]+'</h3></div></div><h4>เรียนรู้เรื่อง</h4><p>'+topics[i]+'</p><div class="entryFacts"><div><small>ภารกิจหลัก</small><strong>4 ภารกิจ</strong></div><div><small>เบี้ยสูงสุด</small><strong>'+shellMoney(amount)+' เบี้ย</strong></div></div><small>'+(i===2?'รวม 120 เบี้ยจากภารกิจหลัก และ 105 เบี้ยจาก 7 โครงการย่อย<br>':'')+'ครบ 4 จุดแล้ว เช็กเอาต์ด้วยคำตอบและสรุปสั้น ๆ</small>'+row(btn('พร้อมแล้ว '+icon('arrow'),'readyZone()','main','id="readyZone"')+btn('ไว้ก่อน','closeBox()','plain'))+'</section>')
 $('#readyZone')?.focus?.()
}
function readyZone(){
 if(entrance<0||!modal.open)return
 let i=entrance;entrance=-1;P.fx();beginZone(i)
}
const greetings=[
 ['หลานรู้ไหมว่า ปวงชนชาวไทยร่วมอาลัยในหลวงรัชกาลที่ 9\nผ่านทั้งถ้อยคำและดอกไม้','ตาอยากให้หลานช่วยทำช่อดอกไม้จันทน์พร้อมบัตร ใน 4 ภารกิจ\nเสร็จแล้วนำไปใส่กล่องถวายความอาลัยที่ลานจารึกรัก'],
 ['เคยได้ยินเสียงดนตรีในพระราชพิธีไหมหลาน\nบางเสียงช่วยบอกเวลา บางเสียงช่วยให้ทั้งวงเล่นพร้อมกัน','เตร๊งเตรงต้องบรรเลงถวาย หลานช่วยเขาใน 4 ภารกิจ\nหาเพื่อน รู้เวลา ซ้อมให้พร้อม แล้วขึ้นเวที'],
 ['ถ้าจะเล่าเรื่องของคนที่เราคิดถึงด้วยกระดาษ\nหลานจะทำอะไรให้เขาสักชิ้นดี','อากงเตรียมไว้ 4 ภารกิจ\nเริ่มจากกงเต๊กคืออะไร แล้วพับของไปทีละชิ้น จนถึงโครงการพระราชดำริ']
]
const prompts=[
 ['เริ่มจากคำก่อนนะหลาน\nเติมคำในบัตรถวายอาลัยให้เหมาะกับผู้ที่เรากล่าวถึง','คราวนี้บังคับรอกยกชิ้นส่วนพระเมรุมาศ\nสังเกตว่าองค์ไหนอยู่ตรงกลางนะ','ไปยืนสงบนิ่งกับสี่ศาสนา\nแล้วกลับมาปักหมุดวันทำบุญกัน','มาตัด ม้วน และมัดดอกไม้จันทน์ด้วยกันนะ\nลองนึกดูว่าดอกไม้นี้สื่อความรู้สึกอะไร'],
 ['เตร๊งเตรงระนาดน้อยยังหาเพื่อนไม่ครบวง\nช่วยฟังเสียงแล้วพาเพื่อนขึ้นเวทีที','ลองหมุนเข็มนาฬิกาดูนะ\nแล้วตีมโหระทึกให้ครบหกรอบของวัน','ตาจะชวนหลานเล่นกับวงดนตรี\nพอเห็นการ์ดสีทองตรงไหน ลองตีตรงนั้นดู','สามเวทีที่สนามหลวงขาดคนช่วย\nไปเชิดหนัง เชิดหุ่น และเล่นเปียโนกัน']
]
function welcomeStep(step=0){
 const z=zone,line=greetings[z][step]
 let choices=step===0?btn('ถัดไป '+icon('arrow'),'welcomeStep(1)','main'):btn('ไปกับคุณตา','tourMode(true)','main')+btn('เดินสำรวจเอง','tourMode(false)')+btn('ดูภารกิจ','missionBoard()')
 chat(rooms[z],line,choices,4,line.replace('ที่ 9','ที่เก้า').replace('4 ภารกิจ','สี่ภารกิจ').replace('\n',' | '),balanceLine())
}
function guideNext(){
 let j=[0,1,2,3].find(j=>!visitor.done.includes(zone*4+j))
 if(j==null)return needsExit()?showExit(zone):missionBoard()
 if(zone===2)return P.next()
 let line=prompts[zone][j]
 chat(stations[zone*4+j],line,btn('ไปทำภารกิจ','focusAt('+j+')','main')+btn('เลือกจุดอื่น','missionBoard()')+btn('เดินเอง','guide=false;leaveStory();refreshHUD()'),4,line.replace('\n',' | '),balanceLine())
}
function movingFast(w){return !!(w?.running||keys.ShiftLeft||keys.ShiftRight)}
function motionBar(){
 let el=document.createElement('div');el.id='motionBar';hud.append(el)
 el.innerHTML=btn('วิ่ง','toggleMotion(false)','sm','id="jog" aria-pressed="false" title="กด Shift ค้างเพื่อวิ่ง"')+btn('นั่งพัก','toggleMotion(true)','sm','id="rest" aria-pressed="false" title="กด X เพื่อนั่งหรือลุก"')
}
function toggleMotion(seat){
 let w=world;if(!w||w.trying||story||modal.open||w.paper&&P.active)return
 if(seat){
  w.sitting=!w.sitting;w.goal=null;w.route=[];w.dest=-1;w.arrive=null;keys={}
  if(w.sitting){w.running=false;w.seatDir=w.player?.rotation.y??0}
 }else{w.running=!w.running;w.sitting=false}
 motionState(w)
}
function motionState(w){
 for(let [id,on,a,b] of [['jog',w.running,'เดิน','วิ่ง'],['rest',w.sitting,'ลุกขึ้น','นั่งพัก']]){
  let el=$('#'+id);if(el){el.textContent=on?a:b;el.setAttribute('aria-pressed',String(!!on))}
 }
}
function stride(w,t,moving,dir){
 let v=w.player
 if(moving&&w.sitting){w.sitting=false;motionState(w)}
 v.rotation.y=w.sitting?w.seatDir:dir
 v.pose(t,moving?(movingFast(w)?1.6:1):0,t<(w.wave||0),false,w.sitting)
}
function guidePaper(step){
 if(step===0)return P.call(greetings[2][0],[['ถัดไป','introMore']],'','piano')
 return P.call(greetings[2][1],[['ไปกับอากง','intro'],['เดินสำรวจเอง','walk'],['ดูภารกิจ','missions']],'','piano')
}

const shopDetails=['ผ้าไหมสีเขียวเข้ม ตัดกับขอบทองได้สวย','โจงกระเบนสีน้ำเงิน เหมาะกับเสื้อสีอ่อน','สไบสีบัวบานพาดจากไหล่ลงมาถึงเอว','ปิ่นดอกพิกุลสีทองสองข้าง','ร่มบัวสีชมพู ประดับปลายซี่ด้วยลูกปัดทอง','มงกุฎยอดดาวประดับพลอยแดง','ต่างหูหยกรูปหยดน้ำ ห้อยจากหมุดทองเล็ก ๆ','กิ๊บผูกโบสีคราม แต้มมุกตรงกลาง','สร้อยมุกสีงาช้างกับจี้ทับทิม','กรอบแว่นทองทรงกลม ประดับดอกไม้ด้านข้าง']
function jewelShape(target,i){
 if(i===6){ball(target,G,0,0,0,.043);cyl(target,G,0,-.075,0,.009,.119);ball(target,0x43e1be,0,-.14,0,.058,.085,.057);ball(target,W,.019,-.115,.04,.016)}
 if(i===7){for(let h of [-1,1]){ball(target,0x3866c2,h*.083,.018,0,.088,.069,.042).rotation.z=h*.46;box(target,0x28479e,.046*h,-.07,0,.062,.151,.02).rotation.z=h*.33}ball(target,W,0,0,.044,.045)}
 if(i===8){for(let k=-6;k<=6;k++){let a=k*.23;ball(target,W,.196*Math.sin(a),-.12*Math.cos(a),.209*Math.cos(a),.028)}ball(target,G,0,-.164,.23,.063);ball(target,0xd63356,0,-.164,.264,.044)}
 if(i===9){for(let h of [-1,1])ring(target,G,.145*h,0,0,.116,.014).rotation.x=0
 box(target,G,0,.008,0,.064,.024,.019);let b=group(target,.253,.089,.02);b.rotation.x=1.57;bloom(b,.088,3,0xffac83)}
}
function browseStore(filter=0){
 let p=purse(),items=stock.map(([name,k,v,c,col],i)=>filter===1&&k!==7||filter===2&&p.coins<c&&!p.owned.includes(i)?'':btn('<span class="gemTile" style="--gem:'+col+'">'+['❖','◈','✤','✿','☂','♛','❧','⋈','◌','◎'][i]+'</span><span><b>'+name+'</b><small>'+shopDetails[i]+'</small></span>'+shellMoney(c)+(p.owned.includes(i)?'<small>ซื้อแล้ว</small>':''),'seeItem('+i+')','ware')).join('')
 openBox('ร้านค้าของแม่ค้าพิกุล','<div class="waresTop">'+shellMoney(p.coins)+btn('🧺 เครื่องมือและอาวุธ','gearShop(0)','sm')+btn('ทั้งหมด','browseStore()',filter?'sm':'sm on')+btn('เครื่องประดับ','browseStore(1)',filter===1?'sm on':'sm')+btn('ซื้อได้ตอนนี้','browseStore(2)',filter===2?'sm on':'sm')+'</div><div class="wareList">'+(items||'<p>ยังมีเบี้ยไม่พอ ลองสวมฟรีก่อนได้นะจ๊ะ</p>')+'</div>'+row(btn('คุยกับแม่ค้าพิกุล','Boutique.greet()')+btn('เดินดูต่อ','closeBox()')),true)
}
function seeItem(i){
 let [name,k,v,c,col]=stock[i]
 openBox(name,'<div class="itemPreview"><p>'+shopDetails[i]+'</p>'+shellMoney(c)+'<p>มีอยู่ '+shellMoney(purse().coins)+'</p></div>'+row(btn('ลองสวมฟรี','closeBox();Boutique.tryOn('+i+')','main')+btn('ถามแม่ค้า','pikulAdvice('+i+')')+btn('ดูชิ้นอื่น','browseStore()')))
}
function pikulAdvice(i){
 let [name,k,v,c]=stock[i],n=purse().coins,owned=purse().owned.includes(i)
 let line=owned?'ชิ้นนี้หนูมีอยู่แล้วจ้ะ ถ้าอยากเปลี่ยนลุคก็หยิบมาใส่ได้เลย':n<c?'ขาดอีก '+(c-n)+' เบี้ยจ้ะ ลองสวมดูก่อนได้ แล้วค่อยกลับมาเมื่อพร้อมนะ':'ชิ้นนี้ราคา '+c+' เบี้ย ถ้าซื้อแล้วจะเหลือ '+(n-c)+' เบี้ยจ้ะ'
 openBox('แม่ค้าพิกุล','<h3>'+name+'</h3><p>'+line+'</p>'+row(btn('ลองสวม','closeBox();Boutique.tryOn('+i+')','main')+btn('มีชิ้นไหนพอดีกับเบี้ยที่มีบ้าง','browseStore(2)')+btn('ชิ้นอื่น ๆ','browseStore()')))
 if(!muted)say(line)
}
function townWork(q,i){
 let p=q.a
 if(i===3){
  let table=group(p.parent,q.x,.075,q.z+.82);q.table=table;table.userData.local=i
  let inst=group(table);instrument(inst,0);inst.scale.setScalar(.69);batch(inst)
  for(let h of [-1,1]){let stick=group(p.elbows[h===1?1:0],0,-.25,.045)
   cyl(stick,D,0,-.225,0,.018,.53);ball(stick,W,0,-.478,0,.059,.047,.062)}
 }
 if(i===4){
  let table=group(p.parent,q.x,0,q.z+.63);q.table=table;table.userData.local=i
  box(table,D,0,.886,0,1.48,.09,.74);for(let h of [-1,1])box(table,D,h*.55,.43,0,.095,.88,.56)
  for(let j=0;j<3;j++)box(table,[W,G,0x76b2ab][j],-.43+.14*j,.95+j*.018,0,.39,.016,.38).rotation.y=j*.13
  let paper=group(p.elbows[1],0,-.257,0);box(paper,0xffe4be,0,-.09,0,.23,.29,.015);box(paper,R,0,-.09,.013,.022,.29,.01)
 }
}
function workPose(q,i,t){
 let a=q.a,time=still?0:t*.001
 a.pose(t,0,false,false,i===3)
 if(i===3){
  for(let j=0;j<2;j++){
   let f=Math.pow(Math.max(0,Math.cos(6*time+PI*j)),4)
   a.arms[j].rotation.set(-1.18+.16*f,0,(j?1:-1)*(.25+.13*Math.cos(time*2.1)))
   a.elbows[j].rotation.x=-.37+.16*f
  }
  a.head.rotation.x=.21+.046*Math.sin(time*6)
 }else if(i===4){
  let u=Math.sin(time*2.5);a.arms[0].rotation.x=-1.09;a.arms[1].rotation.x=-1.18+.3*u
  a.elbows[1].rotation.x=-.58+.4*u;a.head.rotation.x=.17+.12*u
 }else if(i===0){a.arms[0].rotation.x=-1.03+.11*Math.sin(time*2);a.head.rotation.x=.15}
}


// Keep the original sheet's note column. The headings and note bodies share its 1,000-character limit.
function noteBundle(notes=visitor.notes||'',pages=visitor.flags.pages||{}){
 return [notes,...detours.map(([x,z,n],i)=>pages[i]?.trim()?'【'+n+'】 '+pages[i].trim():'')].filter(Boolean).join('\n')
}
function noteEntry(i,value){
 let pages=visitor.flags.pages??={},text=String(value)
 let summary=i<0?text:visitor.notes||'',copy={...pages}
 if(i>=0)copy[i]=text
 let size=noteBundle(summary,copy).length,err=$('#leafError')
 if(size>1000){
  err.textContent='สมุดเต็มแล้ว ลดข้อความอีก '+(size-1000)+' ตัวอักษรเพื่อบันทึก'
  return false
 }
 if(i>=0)pages[i]=text
 writeNote(summary);err.textContent=''
 let count=$('#wordsLeft');if(count)count.textContent='เหลือพื้นที่ '+(1000-size)+' ตัวอักษร'
 return true
}
function noteTitle(i){return i===-1?'บันทึกของฉัน':detours[i][2]}
function saveLeaf(i){
 if(!noteEntry(i,$('#leafBody').value))return
 flush();journal(i,false)
}
let ranatReturn=null
function journal(i=visitor.flags.lastPage??-1,edit=false){
 if(act===4&&lesson.discovered&&lesson.q===0)ranatReturn=lesson
 else if(!modal.open||zone!==1)ranatReturn=null
 if(!Number.isInteger(i)||i< -1||i>=detours.length)i=-1
 visitor.flags.lastPage=i;save()
 let pages=visitor.flags.pages||{},read=j=>j<0?visitor.notes||'':pages[j]||'',text=read(i)
 let toc=[-1,0,1,2,3,4,5].map(j=>btn('<span>'+String(j+2).padStart(2,'0')+'</span><strong>'+noteTitle(j)+'</strong><em>'+(read(j).trim()?'✓':'')+'</em>','journal('+j+')',i===j?'current':'','aria-current="'+(i===j?'page':'false')+'"')).join('')
 let count=1000-noteBundle().length
 let free=i<0?1000-noteBundle('x',pages).length+1:1000-noteBundle(visitor.notes||'',{...pages,[i]:'x'}).length+1
 let limit=Math.max(0,Math.min(i<0?1000:160,free))

 let content=edit?'<textarea id="leafBody" rows="6" maxlength="'+limit+'" aria-label="พิมพ์บันทึก" placeholder="เขียนสิ่งที่สังเกตเห็นด้วยคำของตัวเอง…" oninput="noteEntry('+i+',this.value)">'+esc(text)+'</textarea><small id="wordsLeft">เหลือพื้นที่ '+count+' ตัวอักษร'+(limit===0?' · กรุณาย่อบันทึกหน้าอื่นก่อน':'')+'</small><div id="leafError" role="alert"></div>'+btn('บันทึกหน้านี้','saveLeaf('+i+')','inkBtn'):
 '<div class="written">'+(text.trim()?esc(text):'<i>หน้านี้ยังว่างอยู่</i>')+'</div>'+btn(text.trim()?'แก้ไขบันทึก':'เขียนบันทึก','journal('+i+',true)','inkBtn')
 let pass=visitor.done.length===12&&[0,1,2].every(hasExit)
 openBox('สมุดเดินทาง','<div class="notebook"><section><small>จารึกรัก จำหลักลาย</small><h3>สารบัญ</h3><nav>'+toc+'</nav><small>✓ หน้าที่มีบันทึกแล้ว</small></section><section class="leaf"><small>หน้าที่ '+(i+2)+' / 7　•　'+esc(visitor.nick)+'</small><h3>'+noteTitle(i)+'</h3>'+content+'<footer>'+btn('‹ ก่อนหน้า','journal('+(i-1)+')','',i<0?'disabled':'')+btn('ถัดไป ›','journal('+(i+1)+')','',i===5?'disabled':'')+'</footer></section></div>'+(ranatReturn===lesson&&zone===1?row(btn('กลับไปทดลองระนาด','ranatReturn=null;instruments()','main')):'')+'<small id="noteStatus">'+noteMode()+'</small>'+row(btn('ตราและเช็กเอาต์','passport()')+btn('สมุดภาพ','Mat.album()')+btn('คำศัพท์','glossary()')+btn('สื่อจากหนังสือ','mediaList()')+btn('กระเป๋า','bag()')+(zone===2?btn('สมุดช่าง','P.notes()'):'')+rateButton()+(pass?btn('พิมพ์เกียรติบัตร','certificate()','main'):'')),true)
 noteStatus()
 if(edit)$('#leafBody')?.focus?.()
 if(!still)P.fx()
}
function noteFromStop(i){
 return row(btn('บันทึกเกร็ดความรู้ลงในสมุด','journal('+i+',true)','main')+btn('เดินชมต่อ','closeBox()'))
}
// Interactive 21-bar ranat ek. Seven bars per bank on phones.
const ranatPitch=['โด','เร','มี','ฟา','ซอล','ลา','ที']
function ranatBoard(){
 let bars=Array.from({length:21},(_,j)=>{
  let f=(j-10)/10,top=24-13*f*f+3*f,height=52-7*f
  return btn('<em></em><b>'+ranatPitch[j%7]+'</b><em></em>','playRanat('+j+')','slat b'+Math.floor(j/7),'aria-label="ลูกที่ '+(j+1)+' '+ranatPitch[j%7]+'" id="bar'+j+'" style="--level:'+top+'%;--len:'+height+'%;--ix:'+j+';--sub:'+(j%7)+'"')
 }).join('')
 let sticks=[0,1].map(j=>'<i class="beater hand'+j+'" id="mallet'+j+'"><i></i></i>').join('')
 return '<div class="ranatBox"><div class="octaves">'+['เสียงต่ำ','เสียงกลาง','เสียงสูง'].map((l,j)=>btn(l,'setOctave('+j+')','sm','id="oct'+j+'" aria-pressed="'+(j===0)+'"')).join('')+'</div><div id="ranat" data-oct="0">'+
 '<svg aria-hidden="true" viewBox="0 0 840 280" preserveAspectRatio="none"><defs><linearGradient id="lac" x2="0" y2="1"><stop stop-color="#b55429"/><stop offset="1" stop-color="#5f1e14"/></linearGradient></defs><path d="M365 195L350 251H311V262H529V251H490L475 195Z" fill="#592519" stroke="#edb457" stroke-width="4"/><path d="M9 16Q381 105 831 16L808 193Q419 310 32 193Z" fill="url(#lac)" stroke="#d79544" stroke-width="7"/><path d="M32 52Q420 132 808 52L800 140Q390 248 40 140Z" fill="#431711"/><path d="M32 174Q420 293 808 174" stroke="#ffcb65" stroke-width="7" fill="none"/>'+Array.from({length:17},(_,j)=>'<path d="M-7 0L0 -7L7 0L0 7Z" fill="#edb95d" transform="translate('+(76+43*j)+' '+(248-.66*(j-8)**2)+')"/>').join('')+'</svg>'+bars+sticks+'</div><div id="ranatHint" role="status">แตะลูกระนาดเพื่อลองตี ฟังเสียงจากต่ำไปสูง</div></div>'
}
function setOctave(j){
 let board=$('#ranat');board.dataset.oct=j
 for(let k of [0,1]){let s=$('#mallet'+k);s.style.left='';s.style.top=''}
 for(let h=0;h<3;h++)$('#oct'+h).setAttribute('aria-pressed',String(h===j))
}
let malletSide=0
function playRanat(j){
 let board=$('#ranat'),bar=$('#bar'+j)
 if(!board||!bar)return
 let x=bar.offsetLeft+bar.offsetWidth/2,y=bar.offsetTop+.38*bar.offsetHeight
 let k=malletSide=1-malletSide,stick=$('#mallet'+k)
 stick.style.left=x+'px';stick.style.top=y+'px'
 let hz=220*Math.pow(2,j/7)
 tone(hz,.46,.17,'sine',true);tone(hz*2.08,.18,.05,'sine',true);tone(hz*3.9,.07,.033,'sine',true)
 $('#ranatHint').textContent='ลูกที่ '+(j+1)+' · '+ranatPitch[j%7]+' · '+['เสียงต่ำ','เสียงกลาง','เสียงสูง'][Math.floor(j/7)]
 if(!still){
  stick.animate?.([{translate:'0 -30px'},{translate:'0 0',offset:.35},{translate:'0 -16px'}],{duration:280,easing:'ease-out'})
  bar.animate?.([{filter:'brightness(2.2)',transform:'translateY(4px)'},{filter:'brightness(1)',transform:'translateY(0)'}],{duration:380})
 }
 if(act===4&&lesson?.heard&&!lesson.heard.includes(0)){
  lesson.heard.push(0)
  let progress=$('#listenProgress')
  if(progress)progress.innerHTML=lesson.heard.length===3?btn('ลากเครื่องดนตรีเข้าวง','Mat.music()','main'):'ลองเล่นให้ครบสามชิ้น • '+lesson.heard.length+'/3'
 }
}
function ranatStop(){
 openBox('ศาลาระนาด · ลองตีระนาดเอก',ranatBoard()+'<p class="ranatFact"><b>รู้ไหมว่า</b> ลูกระนาดร้อยด้วยเชือกเป็น “ผืน” แล้วแขวนบนราง ระนาดเอกแบบดั้งเดิมมี 21 ลูก ลองตีลูกยาวกับลูกสั้นแล้วฟังว่าเสียงต่างกันอย่างไร</p><small>เสียงจำลองสำหรับทดลองฟังระดับเสียง</small>'+noteFromStop(1),true)
}

