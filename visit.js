// Title folio. Content and primary action appear only after the cover turns.
const frontMatter='นิทรรศการจากหนังสือชุด จารึกรัก จำหลักลาย นำเสนอเรื่องราว และชวนคุณออกสำรวจโบราณราชประเพณี คติความเชื่อ และความงดงามของงานประณีตศิลป์ไทยในพระราชพิธีสำคัญผ่านภารกิจและการเรียนรู้แบบอินเทอร์แอคทีฟ'
function finial(){
 const wing='<path d="M4 84Q26 90 41 109L41 89Q28 87 25 74Q37 84 47 82L50 114Q31 113 16 102Z M27 113Q39 120 50 118L50 130H27Z M39 129V152M46 129V152M30 152H51M17 155H163"/>'
 return '<svg class="shrineMark" viewBox="0 0 180 166" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true">'+wing+'<g transform="translate(180 0) scale(-1 1)">'+wing+'</g><path d="M90 3V30M85 29H95M82 35H98M79 41H101M90 37Q82 62 55 74L49 68Q48 81 60 82L90 60L120 82Q132 81 131 68L125 74Q98 62 90 37ZM90 67Q76 86 48 96L43 91L44 101L56 105L90 85L124 105L136 101L137 91L132 96Q104 86 90 67ZM58 105H122V151H58ZM52 111H128M52 146H128M65 111V146M115 111V146M74 145V122L90 112L106 122V145M80 144V124L90 118L100 124V144M90 121V144M45 161H135"/><path fill="currentColor" d="M90 12L94 22L90 27L86 22ZM90 91L94 97L90 102L86 97ZM27 43L30 52L38 55L30 57L27 66L25 57L16 55L25 52ZM153 43L156 52L164 55L156 57L153 66L151 57L142 55L151 52Z"/></svg>'
}
function coverPage(){
 stage.innerHTML='<section class="libraryHome"><div id="folio" class="folio"><div id="spread" aria-live="polite"></div><button class="binding" id="cover" onclick="openFolio()" aria-label="เปิดหนังสือ นิทรรศการมีชีวิต จารึกรัก จำหลักลาย"><span class="silkTab"></span><span class="gilt">'+['nw','ne','sw','se'].map(c=>'<i class="'+c+'">❖</i>').join('')+finial()+'<span class="coverKicker">นิทรรศการมีชีวิต</span><strong>จารึกรัก<br>จำหลักลาย</strong><span class="coverRule">✦</span><span class="coverSub">โรงเรียนพิทยาลงกรณ์พิทยาคม</span></span></button></div><div id="folioSteps">'+btn(icon('book')+' แตะเพื่อเปิดหนังสือ','openFolio()','readCover')+'</div>'+creditPanel()+'</section>'
 stage.scrollTop=0
}
function openFolio(){
 let cover=$('#cover'),book=$('#folio')
 if(!cover||cover.disabled)return
 cover.disabled=true;book.classList.add('unseal');$('#folioSteps').innerHTML=''
 tone(523,.45,.045);P.fx()
 setTimeout(()=>{if(book!==$('#folio'))return;cover.hidden=true;book.classList.add('unbound');bookPage(1)},still?0:790)
}
function bookPage(n){
 let resume=db.get('active'),about=n===1
 if(!about)P.fx()
 let steps=[['เดินชม','W A S D หรือลูกศร • แตะพื้นเพื่อเดิน'],['มองรอบตัว','ลากเมาส์หรือนิ้วบนฉาก'],['พูดคุย / เรียนรู้','เข้าใกล้แล้วกด Enter หรือ Space bar หรือแตะปุ่ม'],['วิ่ง / นั่ง','กด Shift ค้างเพื่อวิ่ง หรือ X เพื่อนั่งและลุก'],['แผนที่ / สมุด','กด M หรือ P เพื่อเปิด'],['พักกิจกรรม','กด Esc หรือแตะ ×']]
 let guideRows=arr=>'<div class="howTo">'+arr.map(([a,b])=>'<div><strong>'+a+'</strong><span>'+b+'</span></div>').join('')+'</div>'
 let left=about?'<h2>จารึกรัก จำหลักลาย</h2><img src="assets/house.png" alt="เรือนไทยริมสระบัว"><span>๓ เรือน　✦　๑๒ ภารกิจ</span>':'<h2>คู่มือการเข้าชม</h2>'+guideRows(steps.slice(0,3))
 let right=about?'<h2>นิทรรศการมีชีวิต</h2>'+rule+'<p>'+frontMatter+'</p>':'<h2>สำรวจและจดจำ</h2>'+guideRows(steps.slice(3))
 $('#spread').innerHTML='<div class="book readingBook"><div class="page left">'+left+'</div><div class="page right">'+right+'</div></div>'
 $('#folioSteps').innerHTML=about?btn('ดูคู่มือการเข้าชมนิทรรศการ '+icon('arrow'),'bookPage(2)','main','id="folioNext"')+btn('ปิดหนังสือ','coverPage()','plain'):btn(icon('wand')+' เข้าชมนิทรรศการ','cast()','main','id="folioNext"')+(resume?btn('เดินทางต่อ • '+esc(resume.nick)+' ('+resume.done.length+'/12)','resumeVisit()'):'')+btn('กลับไปอ่านคำโปรย','bookPage(1)','plain')
 $('#folioNext')?.focus?.({preventScroll:true});stage.scrollTop=0
}
// Painted signs are meshes in each temple's local coordinate system, just above the doorway.
function buildingSign(parent,text,tint,at=4.68,depth=3.68,width=5.12,height=1.06){
 let wood=box(parent,0x462318,0,at,depth,width+.15,height+.14,.15)
 for(let y of [-1,1])box(parent,G,0,at+y*(height*.5+.04),depth+.08,width+.18,.067,.065)
 for(let side of [-1,1])box(parent,G,side*(width*.5+.045),at,depth+.08,.06,height+.11,.06)
 let canvas=document.createElement('canvas');canvas.width=1152;canvas.height=240
 let c=canvas.getContext('2d');c.fillStyle=tint;c.fillRect(0,0,1152,240)
 c.fillStyle='#fff2c4';c.textAlign='center';c.textBaseline='middle';c.font='bold '+(text==='ร้านค้า'?151:112)+'px "Leelawadee UI","Thonburi",Tahoma,sans-serif';c.fillText?.(text,576,128,985)
 c.fillStyle='#e5b963';c.font='66px Georgia';for(let x of [50,1102])c.fillText?.('✦',x,122)
 let tex=new T.CanvasTexture(canvas);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4
 let sign=mesh(parent,new T.PlaneGeometry(width,height),new T.MeshBasicMaterial({map:tex}),0,at,depth+.09)
 sign.name='ป้าย '+text;parent.userData.signText=text
 return sign
}
function worldPin(w,el,x,y,z){
 let p=new T.Vector3(x,y,z).project(w.camera)
 el.hidden=p.z<0||p.z>1||Math.abs(p.x)>1||Math.abs(p.y)>1
 el.style.left=(1+p.x)*50+'%';el.style.top=(1-p.y)*50+'%'
}
function promptAt(w,who,what,run){
 let el=$('#nearTalk');if(!el)return
 if(!who){el.hidden=true;w.talk=null;return}
 if(!el.hidden&&w.talk?.who===who&&w.talk?.what===what)return
 w.talk={who,what,run};el.hidden=false
 el.innerHTML='<span><b>'+esc(who)+'</b><small>'+esc(what)+'</small></span><span class="keys"><kbd>Enter</kbd><kbd>Space</kbd></span>'
}
function usePrompt(){if(world?.talk){let f=world.talk.run;promptAt(world);keys={};f();return true}return false}
function findData(obj,key){while(obj){if(obj.userData?.[key]!=null)return obj.userData[key];obj=obj.parent}return -1}
function talkGuide(){
 if(zone===2){P.opening=true;P.open(0);P.intro();return}
 chat('พบกันอีกครั้ง',zone?'มาลองตีตะโพนแล้วฟังเพื่อนในวงกันไหม หรืออยากลองหมุนนาฬิกาย่ำยามก่อนดี':'อยากลองประดิษฐ์ดอกไม้จันทน์ หรือเปิดสมุดมาดูคำราชาศัพท์กับตาดี',btn(zone?'ฟังเสียงเครื่องดนตรี':'ทำดอกไม้จันทน์',zone?'focusAt(0)':'focusAt(3)','main')+btn(zone?'หมุนนาฬิกา':'เปิดสมุด',zone?'focusAt(1)':'focusAt(0)')+btn('ดูภารกิจ','missionBoard()')+btn('เดินเล่นต่อ','leaveStory()'),4)
}
function isActionKey(e){return ['Enter','NumpadEnter','Space'].includes(e.code)||e.key==='Enter'||e.key===' '}


// Pikul's shop is a separate, walkable interior. Only confirmed trades change the saved look.
const shelves=[[-4.7,3.35],[-4.7,0],[-4.7,-3.35],[4.7,-3.35],[4.7,0],[4.7,3.35]]
const merchantLook=[1,1,0,1,9,1,1,6,0]
function dressed(index,base=visitor.look){
 let a=outfit(base),[,k,v]=stock[index];a[k]=v
 if(index===2)a[3]=1
 if(index===1)a[5]=0
 return a
}
function shopSet(w){
 let {s}=w,frame=group(s),back=group(s),sides=[group(s),group(s)],teak=0x673828,velvet=0x763747,turq=0x14514f,cream=0xffe4ac
 s.background=new T.Color(0x321f29);lighting(s)
 let floor=box(s,teak,0,-.17,5,14,.26,26);floor.userData.floorShop=true
 for(let j=0;j<52;j++)box(frame,[0xaf7053,0xa96a50,0xb97855,0xb97a5c][j%4],0,-.04,-7.75+j/2,14,.08,.49)
 box(frame,velvet,0,.012,5.2,5,.026,24.6)
 for(let h of [-1,1]){
 for(let x of [2.11,2.3])box(frame,G,h*x,.033,5.2,.032,.014,24.5)
 for(let j=-6;j<=17;j++)box(frame,G,h*2.21,.04,j,.11,.017,.11).rotation.y=.785
 let side=sides[+(h>0)]
 box(side,turq,h*6.77,2.64,5,.2,5.3,26)
 for(let z=-7;z<=17;z+=2){
 box(side,teak,6.55*h,2.6,z,.24,5.2,.17)
 box(side,G,6.41*h,2.65,z,.05,5.24,.035)
 }
 for(let z of [-5.7,-1.7,1.7,5.7,10.4,15.2]){
 let light=group(side,h*5.18,4.12,z)
 cyl(light,G,0,.65,0,.022,1.3);ball(light,0xffc864,0,0,0,.34,.45,.34)
 for(let k of [-1,1])cyl(light,D,0,.4*k,0,.18,.10)
 cyl(light,G,0,-.57,0,.035,.31,.075)
 }
 for(let i=0;i<7;i++){
 let roll=group(back,h*(2.22+i*.55),2.4,-6.73)
 box(roll,[0xcd7372,0xb78032,0x277066,0xc2a476,0x544b85,0x9b4556,0x175357][i],0,0,0,.53,3.7,.119)
 for(let y of [-1.67,-1.51,1.49,1.66])box(roll,G,0,y,.063,.54,.054,.03)
 for(let j=-2;j<=2;j++)box(roll,G,0,j*.49,.066,.165,.165,.03).rotation.z=PI/4
 }
 }
 box(back,teak,0,2.67,-7.1,14,5.4,.23)
 for(let y of [.17,4.47,5.1])box(back,G,0,y,-6.7,13.8,.095,.16)
 // Gilded oval mirror, sales counter and fitting dais.
 let mirror=group(back,0,2.34,-6.65);mirror.scale.x=.68
 for(let [r,z,c] of [[2.13,0,D],[2.01,.07,G],[1.92,.15,0x83aeaa]])cyl(mirror,c,0,0,z,r,.09,r,48).rotation.x=PI/2
 for(let h of [-1,1])box(mirror,0xcde6d6,h*.27,0,.21,.072,3.12,.02).rotation.z=-.4
 box(frame,teak,0,.485,-3.82,4.4,.95,.82);box(frame,G,0,.99,-3.82,4.55,.11,.94)
 box(frame,turq,0,.49,-3.39,4.21,.72,.05)
 for(let i=-4;i<=4;i++)box(frame,G,i*.46,.48,-3.34,.22,.22,.05).rotation.z=.785
 for(let j=0;j<4;j++)box(frame,[velvet,cream,turq,G][j],1.56,1.1+j*.088,-3.78,.8,.088,.6)
 for(let [r,y,c] of [[1.76,.08,teak],[1.68,.144,G],[1.59,.185,turq]])cyl(frame,c,0,y,0,r,.085,r,48)
 ring(frame,G,0,.23,0,1.43,.024)
 around(16,(i,a)=>{let m=box(frame,G,Math.cos(a)*1.28,.236,Math.sin(a)*1.28,.102,.012,.102);m.rotation.y=.785-a})
 w.walls=[back,...sides];for(let shape of [frame,...w.walls])batch(shape);buildingSign(back,'เรือนพิกุล','#68344a',3.89,-6.13,3.48,.74)
 for(let i=6;i<10;i++){
  let tray=group(s,-1.84+.43*(i-6),1.09,-3.72);tray.userData.shelf=i
  box(tray,G,0,0,0,.41,.06,.41);box(tray,0x315053,0,.05,0,.398,.05,.395)
  let gem=group(tray,0,.21,0);gem.scale.setScalar(i>7?.47:1.45);jewelShape(gem,i);batch(tray)
 }
 showCases(w);w.seller=avatar(s,merchantLook);w.seller.position.set(0,.12,-4.54);w.seller.userData.seller=true
 let glow=put(s,new T.PointLight(0xffdf99,15,8),0,4.4,1.5)
 w.exhibits=shelves.map(([x,z],i)=>{
 let q=group(s,x,0,z);q.userData.shelf=i
 cyl(q,teak,0,.25,0,.97,.45,1.07,16);cyl(q,G,0,.49,0,1,.069,1.03);cyl(q,velvet,0,.55,0,.96,.07)
 let doll=avatar(q,dressed(i,[1,i%2?1:3,0,0,6,1,2,0,0]));doll.position.y=.61;doll.rotation.y=x<0?.88:-.88
 doll.pose(0);batch(q)
 return q})
 w.player=avatar(s,visitor.look);w.player.position.set(0,0,w.z)
}
function shop(){
 if(exitGuard(shop,'ไปร้านค้า'))return
 if(world?.boutique)return Boutique.tryOn(0)
 if(modal.open)closeBox();stopFitting();leaveStory();if(zone>=0)eventLog('ออก')
 destroyWorld();zone=-2;keys={};guide=false;tools();startTune()
 stage.innerHTML='<canvas id="boutique" class="walk" aria-label="ร้านค้าเรือนพิกุล เดินเลือกสินค้าหรือแตะหุ่นเพื่อลองชุด"></canvas><div id="flatStore" hidden></div>'
 let arrows='<div class="arrowpad"><span></span>'+['W','','A','S','D'].map((k,i)=>k?btn('↑ ←↓→'[i],'','','onpointerdown="keys.Key'+k+'=1" onpointerup="keys={}" onpointercancel="keys={}" onpointerleave="keys={}"'):'<span></span>').join('')+'</div>'
 hud.innerHTML='<div class="glass status"><strong>ร้านค้า • เรือนพิกุล</strong><small id="shopBalance"></small></div><div id="shopWalk">'+arrows+stock.slice(0,6).map(([n],i)=>btn(n,'Boutique.tryOn('+i+')','label shopPin','id="item'+i+'" hidden')).join('')+gearCases.map((n,i)=>btn(n,'gearShop('+i+')','label shopPin casePin','id="case'+i+'" hidden')).join('')+btn('แม่ค้าพิกุล','Boutique.greet()','label shopPin','id="keeper" hidden')+'<div class="dock glass">'+btn('🧺 เครื่องมือ','gearShop(0)')+btn('👘 เครื่องแต่งกาย','browseStore()')+btn(icon('group')+' คุยกับแม่ค้า','Boutique.greet()')+btn(icon('home')+' ออกจากร้าน','Boutique.leave()')+'</div></div><section id="fittingRoom" class="glass" hidden></section>'
 installHUD();$('#questRail').hidden=true
 let el=$('#boutique'),w=world={boutique:true,el,s:new T.Scene(),camera:new T.PerspectiveCamera(52,1,.08,64),others:new Map(),x:0,z:15.4,angle:0,pitch:.29,dir:PI,goal:null,near:-1,trying:false,spin:0}
 $('#shopBalance').innerHTML=shellMoney(purse().coins)
 try{w.r=renderer(el)}catch{el.hidden=true;w.flat=true;$('#flatStore').hidden=false;w.size=()=>{};Boutique.tryOn(0);syncState();return}
 shopSet(w)
 w.size=()=>{let x=el.clientWidth,y=el.clientHeight;if(!x||!y)return;w.r.setSize(x,y,false);w.camera.aspect=x/y;w.camera.updateProjectionMatrix()}
 w.size();Boutique.bind(w)
 let last=-100
 function loop(t){
 if(world!==w)return;w.frame=requestAnimationFrame(loop)
 if(t-last<(quality?25:39)||document.hidden||modal.open)return
 let dt=Math.min(.065,(t-last)*.001);last=t;Boutique.frame(w,t,dt)
 }
 loop(100);syncState();let want=errands.find(q=>q.id===visitor.flags.want),miss=want?.need.find(n=>!hasGear(n));if(miss)gearShop(gearOf(miss).box);else notify('ตู้โชว์เครื่องมืออยู่สองข้างทางเข้า เดินลึกเข้าไปมีชุดให้ลองจ้ะ')
}
const Boutique={
 leave(){if(!world?.boutique)return;lobby();if(world?.town){world.x=gates[3][0];world.z=gates[3][1]+2.6;world.dir=0;world.angle=0;world.shopped=true;syncState()}},
 greet(){
 let text='แวะดูตู้โชว์ก่อนไหมจ๊ะ มีกรรไกร ตะกร้า โคม ดาบไม้ และธนู ใครจะไปช่วยงานระหว่างทางต้องมีเครื่องมือติดตัวนะจ๊ะ ส่วนชุดสวย ๆ ลองฟรีได้ทุกชิ้นเลย'
 openBox('แม่ค้าพิกุล','<p>'+text+'</p><small>ซื้อเมื่อกดยืนยัน ขายคืนได้ครึ่งราคา</small>'+row(btn('ดูเครื่องมือ','gearShop(0)','main')+btn('ดูเครื่องแต่งกาย','browseStore()')+btn('ดูเครื่องประดับ','browseStore(1)')+btn('เดินดูต่อ','closeBox()')));if(!muted)say(text)
 },
 bind(w){
 let el=w.el,drag
 el.onpointerdown=e=>{drag={x:e.clientX,y:e.clientY,angle:w.angle,spin:w.spin,pitch:w.pitch};el.setPointerCapture(e.pointerId)}
 el.onpointermove=e=>{if(!drag)return;let dx=e.clientX-drag.x
 if(w.trying){w.spin=drag.spin+dx*.014;return}
 w.angle=drag.angle+dx*.007;w.pitch=Math.min(.68,Math.max(.11,drag.pitch+(e.clientY-drag.y)*.006))}
 el.onpointercancel=()=>drag=null
 el.onpointerup=e=>{let a=drag;drag=null;if(!a||w.trying||Math.hypot(e.clientX-a.x,e.clientY-a.y)>7)return
 for(let h of pick(el,w.camera,w.s,e)){
 if(w.walls.some(o=>!o.visible&&h.object.parent===o))continue
 let cab=findData(h.object,'cabinet');if(cab>=0)return gearShop(cab)
 let i=findData(h.object,'shelf');if(i>=0)return i>=6?seeItem(i):this.tryOn(i)
 if(findData(h.object,'seller')===true||h.point.z< -3.22&&Math.abs(h.point.x)<2.24)return this.greet()
 if(h.point.y<.29){w.goal=[h.point.x,h.point.z];return}
 }}
 },
 switchLook(w,look){
 if(w.flat){$('#flatStore').innerHTML=paperDoll(look)+'<p>'+stock[w.selection][0]+'</p>';return}
 let old=w.player;w.player=avatar(w.s,look);w.player.position.copy(old.position);w.player.rotation.y=old.rotation.y;w.s.remove(old);free(old)
 },
 tryOn(i){
 let w=world;if(!w?.boutique||!stock[i])return
 keys={};w.goal=null;promptAt(w);if(!w.trying)w.spin=0
 if($('#motionBar'))$('#motionBar').hidden=true;w.trying=true;w.selection=i;w.original=false
 $('#shopWalk').hidden=true;$('#fittingRoom').hidden=false
 this.switchLook(w,dressed(i));this.panel();tone(660,.18,.048)
 },
 original(){
 let w=world;w.original=!w.original;this.switchLook(w,w.original?visitor.look:dressed(w.selection));this.panel()
 },
 panel(text=''){
 let w=world,i=w.selection,[name,k,v,c]=stock[i],p=purse(),own=p.owned.includes(i),equipped=visitor.look[k]===v
 let confirm=own?(equipped?'<b>สวมอยู่แล้ว</b>':btn('สวมชุดนี้','trade('+i+',"wear")','main'))+btn('ขายคืน '+c/2+' เบี้ย','Boutique.confirmSale('+i+')','sm'):p.coins>=c?btn('ซื้อและสวม '+c+' เบี้ย','trade('+i+',"buy")','main'):'<span>ขาดอีก '+(c-p.coins)+' เบี้ย</span>'
 $('#shopBalance').innerHTML=shellMoney(p.coins)
 let view=stock.map(([n,j,u,c,color],idx)=>btn('<i style="background:'+color+'">'+(j===7?'✦':j===8?'☂':'❖')+'</i><span>'+n+'<small>'+(p.owned.includes(idx)?'เป็นเจ้าของ':c+' เบี้ย')+'</small></span>','Boutique.tryOn('+idx+')',idx===i?'on':'','aria-pressed="'+(idx===i)+'"')).join('')
 $('#fittingRoom').innerHTML='<div class="fitHead"><strong>ห้องลองชุด</strong>'+shellMoney(p.coins)+''+btn('×','Boutique.finish()','circle','aria-label="ออกจากห้องลองชุด"')+'</div><div class="samples">'+view+'</div><div class="fitTitle" aria-live="polite">'+(text|| (w.original?'ชุดเดิมของฉัน':(own?'กำลังสวมลอง • ':'ลองฟรี • ')+name))+'</div>'+
 (!w.flat?row(btn('↶','world.spin-=.64','turnDoll','aria-label="หมุนซ้าย"')+btn(w.original?'ลองอีกครั้ง':'เทียบชุดเดิม','Boutique.original()','sm')+btn('↷','world.spin+=.64','turnDoll','aria-label="หมุนขวา"')):'<small>ภาพตัวอย่างแบบย่อ • เปิด WebGL 2 เพื่อดูเครื่องประดับและหมุนตัว</small>')+
 '<div class="fitPay">'+(w.original?'<small>เลือกลองอีกครั้งก่อนซื้อ</small>':confirm)+'</div>'+row(btn('รายละเอียด','seeItem('+i+')','sm')+(w.flat?'':btn('เดินเลือกต่อ','Boutique.finish()','sm'))+btn('ออกจากร้าน','Boutique.leave()','sm'))
 },
 confirmSale(i){openBox('ขายคืนให้แม่ค้าพิกุล','<p>'+stock[i][0]+' • จะได้รับคืน '+stock[i][3]/2+' เบี้ย</p>'+row(btn('ยกเลิก','closeBox()')+btn('ยืนยันขายคืน','closeBox();trade('+i+',"sell")','main')))},
 finish(){
 let w=world;if(w.flat)return this.leave()
 this.switchLook(w,visitor.look);if($('#motionBar'))$('#motionBar').hidden=false;w.trying=false;w.original=false;$('#shopWalk').hidden=false;$('#fittingRoom').hidden=true;w.camera.clearViewOffset();keys={}
 },
 key(e){let w=world;if(e.repeat)return
 if(e.code==='Escape'){e.preventDefault();return w.trying?this.finish():this.leave()}
 if(isActionKey(e)){e.preventDefault();if(!w.trying&&!usePrompt())gearShop(0);return}
 if(w.trying){
 if(e.code==='ArrowLeft'||e.code==='ArrowRight'){e.preventDefault();w.spin+=e.code==='ArrowLeft'?-.48:.48}
 return}
 if(e.code==='KeyP')journal();if(e.code==='KeyB')this.tryOn(0)
 },
 frame(w,t,dt){
 let c=w.camera,v=w.player,compact=innerWidth<=760&&!(innerHeight<=560&&innerWidth>innerHeight),project=(...a)=>worldPin(w,...a)
 if(w.trying){
 for(let part of w.walls)part.visible=true;let width=w.el.clientWidth,height=w.el.clientHeight,room=$('#fittingRoom').getBoundingClientRect?.()
 let u=compact?.5:Math.max(.15,(room?.left||width*.62)/width/2),h=compact?Math.max(.18,((room?.top||height*.53)+48)/height/2):.53
 let portion=compact?Math.max(.22,(room?.top||height*.53)/height-.12):.81
 c.setViewOffset(width,height,width*(.5-u),height*(.5-h),width,height)
 let distance=Math.max(3.18,(v.look[8]===4?3.18:2.84)/portion,2.35/c.aspect)
 c.position.set(0,1.83,distance);c.lookAt(0,1.42,0)
 v.position.set(0,.23,0);v.rotation.y=w.spin;v.pose(t)
 }else{
 let a=+(keys.KeyD||keys.ArrowRight||0)-(keys.KeyA||keys.ArrowLeft||0),b=+(keys.KeyW||keys.ArrowUp||0)-(keys.KeyS||keys.ArrowDown||0)
 let sn=Math.sin(w.angle),cs=Math.cos(w.angle),dx=a*cs+b*sn,dz=a*sn-b*cs
 if(a||b)w.goal=null
 if(w.goal){dx=w.goal[0]-w.x;dz=w.goal[1]-w.z;if(Math.hypot(dx,dz)<.12)w.goal=null}
 let len=Math.hypot(dx,dz)
 if(len>.02){
 let d=Math.min(len,dt*(movingFast(w)?6.8:4.5)),x=w.x+dx/len*d,z=w.z+dz/len*d
 if(z>16.9&&Math.abs(x)<1.75)return this.leave()
 let ok=(x,z)=>Math.abs(x)<5.89&&z> -5.5&&z<16.86&&caseSpots.every(([u,v])=>Math.abs(u-x)>1.08||Math.abs(v-z)>2.2)&&!(z< -2.95&&Math.abs(x)<2.64)&&shelves.every(([u,v])=>Math.hypot(u-x,v-z)>1.17)
 let px=w.x,pz=w.z;if(ok(x,w.z))w.x=x;if(ok(w.x,z))w.z=z
 if(w.x===px&&w.z===pz)w.goal=null
 w.dir=Math.atan2(dx,dz)}
 v.position.set(w.x,Math.hypot(w.x,w.z)<1.72?.23:.04,w.z);stride(w,t,len>.02,w.dir)
 let dist=compact?7:5.2
 let cx=w.x-sn*dist,cz=w.z+cs*dist
 c.position.set(cx,1.46+Math.tan(w.pitch)*dist,cz);c.lookAt(w.x+sn,1.15,w.z-cs)
 w.walls[0].visible=cz> -6.1;w.walls[1].visible=cx> -6.36;w.walls[2].visible=cx<6.36
 c.updateMatrixWorld()
 let best=3;w.near=-1;w.cabinet=caseSpots.findIndex(([x,z])=>Math.abs(x-w.x)<3.4&&Math.abs(z-w.z)<2.25)
 caseSpots.forEach(([x,z],i)=>project($('#case'+i),x,3.1,z))
 shelves.forEach(([x,z],i)=>{let d=Math.hypot(w.x-x,w.z-z);if(d<best){best=d;w.near=i}
 project($('#item'+i),x,3.03,z)})
 let by=Math.hypot(w.x,w.z+4.54)<3.7
 project($('#keeper'),0,2.66,-4.54)
 if(by)promptAt(w,'แม่ค้าพิกุล','สวัสดีจ้ะ อยากลองชุดไหนก่อนดี',()=>this.greet())
 else if(w.cabinet>=0)promptAt(w,gearCases[w.cabinet],'เปิดตู้ดูเครื่องมือและราคา',()=>gearShop(w.cabinet))
 else if(w.near>=0)promptAt(w,stock[w.near][0],'ลองสวมกับตัวละครของฉัน',()=>this.tryOn(w.near))
 else promptAt(w)
 }
 w.seller.visible=!w.trying;w.seller.pose(t,0,Math.hypot(w.x,w.z+4.54)<3.8)
 c.updateMatrixWorld();playerTag(w)
 if(!w.trying)showPeers(w,t,project)
 for(let o of w.others.values()){o.visible=!w.trying;if(w.trying)o.tag.hidden=true}
 w.r.render(w.s,c)
 }
}

