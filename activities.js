let tasks=[],lesson={},beatTimer=0,runId=0,practice=0,pattern={},chosen=-1
const tabs=(list,fn,on=-1)=>row(list.map((t,i)=>btn(t,fn+'('+i+')','sm '+(on===i?'on':''))).join(''))
function activity(i){
 backAct=-1;lesson={q:0,match:[],page:'world',level:-1,build:0,craft:0,window:-1,heard:[],times:1,hour:6,step:0,answers:[],dir:-1,route:0,stage:Math.floor(Math.random()*3)}
 if(i===0&&!visitor.done.includes(0))lesson.match=visitor.flags.wordMatches?.slice()||[];pattern={};chosen=-1;practice=0;tasks[i]()
}
function display(i,html,wide=true){openBox('<small>๐'+(i%4+1)+' / ๐๔</small>　'+stations[i],html,wide,i)}
function finish(i,detail){
 if(!visitor.done.includes(i)){win(i);visitor.done.push(i);eventLog('ผ่านกิจกรรม');refreshHUD()}
 let done=counts(visitor.done)[zone]===4
 openBox(done?(needsExit()?'ครบ 4 จุด • เหลือภารกิจเช็กเอาต์':'ประทับตราในสมุดแล้ว'):'ผ่านกิจกรรมที่ '+(i%4+1),'<div id="missionResult" class="centered">'+(done&&!needsExit()?'<span class="stamp">'+(zone?'◉':'✿')+'<br>'+zones[zone]+'</span>':'')+'</div>'+info(detail)+(done?'<p>'+(zone?'เสียงดนตรีบอกเวลาได้ และยังบอกความคิดถึงได้ด้วย อยากเก็บเสียงใดไว้ในสมุดของเรา':'คุณตาฝากไว้ว่า ทุกครั้งที่หลานตั้งใจอ่านออกเสียงชัด ๆ และเลือกคำให้ตรงความหมาย หลานก็กำลังช่วยดูแลภาษาไทย')+'</p>':'')+row((needsExit()?exitLink(zone):done?btn('เปิดสมุดเดินทาง','journal()','main')+portalLink():btn('ไปกิจกรรมถัดไป','nextPoint()','main'))+btn('เดินชมต่อ','closeBox()')+btn('กลับเมือง','lobby()')))
}
function wrong(s){penalty();notify(s)}
function tableAction(key,val){if(room)send({op:'action',key,val})}
function receiveAction(m){
 let l=lesson
 if(act===0&&m.key==='word'&&m.val===l.target&&!l.match.includes(m.val)){matchWord(m.val,l.target,true)}
 if(act===1&&m.key==='build'&&l.page==='build'&&m.val===l.build+1){l.build=m.val;cosmos()}
 if(act===2&&m.key==='window'&&l.window<0){l.window=m.val;religion()}
 if(act===3&&m.key==='flower'&&m.val===l.craft+1){l.craft=m.val;craft()}
}
function cosTab(i){lesson.page=['world','layers','cut','top','sky','build'][i];lesson.highlight='';lesson.action=false;cosmos()}
function cosmos(){
 let l=lesson,v=l.page,pages=['world','layers','cut','top','sky','build'],k='mount',n=l.highlight||'',mode=v,side=''
 let nav=tabs(['ดูทั้งจักรวาล','แยกชั้น','ผ่ากลาง','มองจากด้านบน','สวรรค์ ๖ ชั้น','เทียบกับพระเมรุมาศ'],'cosTab',pages.indexOf(v))
 if(v==='layers')side='<h3>ไตรภูมิ ๑๑ + ๑๖ + ๔</h3>'+['กามภูมิ ๑๑ • อบาย ๔ ได้แก่ นรก เปรต อสุรกาย ดิรัจฉาน มนุษย์ ๑ และสวรรค์ ๖ (ฉกามาพจร)','รูปภูมิ ๑๖ • รูปพรหม','อรูปภูมิ ๔ • ชั้นแสงใช้แทนภาวะไม่มีรูป'].map((x,i)=>'<p class="'+(l.count===i?'good':'')+'">'+x+' '+listen(x)+'</p>').join('')+btn('นับทีละกลุ่ม','lesson.count=((lesson.count??-1)+1)%3;cosmos()')
 else if(v==='sky'){
 let h=heavens[l.level];side='<h3>สำรวจสวรรค์ทั้งหกชั้น</h3>'+grid(heavens.map(([name],i)=>btn((i+1)+' '+name,'skyLevel('+i+')','sm '+(i===l.level?'on':''))).join(''))
 if(h){k='heaven';n=l.level;mode=l.action?(n===1?'top':'light'):'';side+=info(h[1]+' '+listen(h[0])+row(btn(h[2],'lesson.action=true;cosmos()'))+(l.action?h[3]:''))}
 side+=l.sky?btn('ประกอบพระเมรุมาศ','cosTab(5)','main'):btn('ลากชั้นสวรรค์ไปที่ยอดเขา','Mat.sky()','main')
 }else if(v==='build'){
 k='palace';n=l.build||1
 side='<h3>ประกอบแบบจำลอง • '+l.build+'/4</h3><p>เขาพระสุเมรุเป็นแรงบันดาลใจเชิงสัญลักษณ์ขององค์ประธาน จำนวนทิวเขาและบุษบกมีความหมายต่างกัน</p>'
 if(l.build===4)side+='<label>เทียบเงาเขาพระสุเมรุกับองค์ประธาน<input type="range" min="0" max="100" value="0" oninput="compareMeru(this.value)"></label>'
 if(!l.sky)side+=btn('ค้นหาวิมานพระอินทร์ก่อน','cosTab(4)','main')
 else if(l.build===4)side+=btn('เก็บผลการประกอบ','finish(1,parts.join(" • "))','main')
 else side+=btn('ลากชิ้นส่วนประกอบ','Mat.build()','main')
 side+=info(l.build?parts[l.build-1]:'ภาพตัวอย่างฐาน • เลือกชิ้นจากฐานขึ้นสู่ยอด แล้วจัดพื้นที่รอบนอก')
 }else{
 side='<h3>มองจากยอดเขาพระสุเมรุ</h3><p>ตรีกูฏคือภูเขา ๓ ลูกที่รองรับเขาพระสุเมรุ รอบนอกมีทิวเขาสัตตบริภัณฑ์ ๗ วงคั่นด้วยมหานทีสีทันดร ถัดไปคือมหาสมุทร ทวีปทั้ง ๔ และกำแพงจักรวาล</p>'+tabs(['ตรี','สัตต','คีรี','นที','มหา'],'highlightLand')+info(l.desc||'แตะส่วนของโมเดลเพื่อฟังชื่อ • เหนือ ↑ อุตตรกุรุทวีป / ตะวันออก → ปุพพวิเทหทวีป / ใต้ ↓ ชมพูทวีป / ตะวันตก ← อปรโคยานทวีป')+btn('สำรวจสวรรค์ ๖ ชั้น','cosTab(4)','main')}
 display(1,('<div class="taskGuide">'+(l.sky?'② กดประกอบพระเมรุมาศ แล้วเลือกจากฐานขึ้นไป':'① เปิดสวรรค์ ๖ ชั้น แล้วหาชั้นที่อยู่บนยอดเขา')+'</div>')+drawer('มุมมองเพิ่มเติม',nav)+'<div class="split"><div>'+plot+row(btn('หมุน','preview?.rotate()','sm')+btn('กลับสู่โต๊ะ','cosTab(0)','sm'))+'<small>แบบจำลองตามคติไตรภูมิที่ปรากฏในหนังสือ • สี สัดส่วน วิมานและดอกไม้แสงใช้เพื่อการอธิบาย</small></div><div>'+side+'</div></div>'+drawer('คำบอกจำนวนและคำที่มักเข้าใจคลาดเคลื่อน',row(numbers.map((s,i)=>listen(s,(i+1)+' '+s)).join(''))+extra.slice(4,7).map(([w,r,d])=>'<p>'+listen(r,w)+' '+d+'</p>').join('')))
 showModel(k,n,mode);if(l.page==='build'&&l.sky&&l.build<4)Mat.build()
}
function compareMeru(v){
 if(!preview)return
 let p=preview.p,g=p.getObjectByName('comparison')
 if(!g){g=group(p);g.name='comparison';mountain(g);g.traverse(m=>{if(m.material){m.material.transparent=true;m.material.depthWrite=false}})}
 p.children.forEach(m=>{if(m!==g)m.traverse(q=>{if(q.material){q.material.transparent=true;q.material.opacity=1-.008*v}})})
 g.traverse(m=>{if(m.material)m.material.opacity=v*.01});preview.draw()
}
function highlightLand(i){lesson.highlight=['ตรี','สัตต','เขา','นที','มหา'][i];lesson.desc=['ตรี หมายถึง สาม','สัตต หมายถึง เจ็ด','คีรี หมายถึง ภูเขา','นที หมายถึง น้ำหรือแม่น้ำ','มหา หมายถึง ใหญ่ ดูขอบเขตห้วงน้ำ'][i];lesson.page=i===0?'cut':'world';cosmos()}
function skyLevel(i){lesson.level=i;lesson.action=false;cosmos()}
function place(i){if(i!==lesson.build)return wrong('ลองพิจารณาว่าส่วนใดรองรับชิ้นนี้');lesson.build++;tableAction('build',lesson.build);cosmos();if(lesson.build===4)notify('ประกอบครบแล้ว • ลองเลื่อนแถบเปรียบเทียบ แล้วกดเก็บผลการประกอบ')}
function religion(){
 let i=lesson.window,f=faith[i]
 display(2,'<div class="taskGuide">① เปิดหน้าต่างสักบาน　② เลือกคำที่ตรงกับบทบาทของพระองค์</div>'+'<h3>'+extra[7][0]+' '+listen(extra[7][0])+listen(extra[7][1],'ฟังช้า',true)+'</h3><p>'+extra[7][1]+' • ในหลวงรัชกาลที่ ๙ ทรงทำนุบำรุงศาสนาต่าง ๆ ที่ประชาชนนับถือ</p><div class="split"><div>'+(f?plot+info(f[0]+' • '+f[1]+' '+listen(f.join(' '))):'<h3>เปิดบานหน้าต่างหนึ่งบาน</h3><p>ดูตัวอย่างพระราชกรณียกิจจากเอกสารประกอบ แต่ละบานนำเสนอศาสนสถานเชิงสัญลักษณ์</p>')+'</div><div>'+grid(faith.map(([n],j)=>btn(n,'lesson.window='+j+';tableAction("window",'+j+');religion()',i===j?'on':'')).join(''),'third')+(f?btn('ลากคำเข้าคู่ความหมาย','Mat.faithTask()','main'):'')+'</div></div>'+drawer('ต่างศรัทธา ร่วมรำลึก','แต่ละศาสนามีแนวปฏิบัติต่างกัน กำหนดวันต่อไปนี้เป็นวาระบำเพ็ญพระราชกุศลในพระบรมมหาราชวัง'+row(extra.slice(9,13).map(([w,r,d])=>listen(r,d+' • '+w+' '+r)).join('')))+drawer('ภาพที่ประชาชนเก็บไว้',extra.slice(13,16).map(([w,r,d])=>'<p>'+listen(r||w,w)+' '+d+'</p>').join('')))
 if(f)showModel('faith',i)
}
function craft(){
 let l=lesson,k=l.craft,step=['เลือกกลีบ','พับกลีบ','จัดกลีบรอบเกสร','ยึดก้าน']
 let body=btn('เปิดโต๊ะดอกไม้จันทน์','Mat.flower()','main')
 display(3,'<div class="taskGuide">ทำตามภาพทีละขั้น แล้วเติมตัวสะกดให้ดอกไม้</div>'+'<div class="split"><div>'+plot+'</div><div><p>เสียง “จัน” ที่คุณตาฝากไว้ เขียนอย่างไร</p>'+row(listen('ดอก-ไม้-จัน','ดอกไม้จัน<b>ทน์</b>')+listen('ดวง-จัน','ดวงจัน<b>ทร์</b>'))+'<p>ไม้จันทน์มีกลิ่นหอม จึงเป็นที่มาของชื่อดอกไม้ ทุกวันนี้ใช้วัสดุอื่นประดิษฐ์ได้ ส่วนดวงจันทร์สะท้อนแสงอยู่ในสระ</p>'+body+'</div></div>');showModel('flower',k);Mat.flower()
}
function hit(i,j=0){let hz=[392,261,103,1520,140][i]*[1,1.125,1.33,1.5][j%4],d=[.29,1.4,.42,j?.13:1,.32][i];tone(hz,d,.19,'sine',true);tone(hz*(i===1?2.78:i===3?1.52:2.08),d*.65,.063,'sine',true)}
function guessSound(i){
 let correct=[0,1,4][lesson.challenge]
 if(i!==correct)return wrong(hints[lesson.challenge])
 lesson.discovered=true;hear(lesson.challenge)
}
function instruments(){
 let l=lesson,k=[0,1,4][l.q],i=l.heard.length
 if(l.challenge===undefined)l.challenge=Math.floor(Math.random()*3)
 if(!l.discovered){let clue=hints[l.challenge];display(4,'<h3>เสียงนี้มาจากเครื่องใด</h3>'+info(clue)+row(listen(clue,'ฟังคำใบ้')+btn('ฟังเสียงสังเคราะห์','hit('+[0,1,4][l.challenge]+')'))+btn('ลากเครื่องดนตรีให้ตรงคำบรรยาย','Mat.music()','main')+btn('ทดลองเล่นเครื่องดนตรีก่อน','lesson.discovered=true;instruments()','sm'),false);return}
 
 let side=info(['ระนาดเอกดำเนินทำนองอย่างคล่องแคล่ว ผืนระนาดแบบดั้งเดิมมี 21 ลูก ร้อยด้วยเชือกแขวนบนราง','ฆ้องวงใหญ่บรรเลงทำนองหลักให้เพื่อนในวง','ตะโพนกำกับจังหวะหน้าทับด้วยมือทั้งสอง'][l.q])+(i<3?'<p id="listenProgress">ลองเล่นให้ครบสามชิ้น • '+i+'/3</p>':btn('ลากเครื่องดนตรีเข้าวง','Mat.music()','main'))
 display(4,'<div class="split"><div>'+(k===0?ranatBoard()+row(btn('บันทึกเกร็ดความรู้ลงในสมุด','journal(1,true)','sm')):plot)+'<p>'+hints[l.q]+' '+listen(hints[l.q],'ฟังคำใบ้')+'</p><small>เสียงทดลองสังเคราะห์ ใช้เปรียบเทียบจังหวะเท่านั้น</small></div><div>'+row([0,1,4].map((v,j)=>btn((l.heard.includes(j)?'✓ ':'')+band[v],'hear('+j+')',l.q===j?'on':'')).join(''))+side+info('ปี่พาทย์พิธี • ปี่ในและตะโพน<br>ปี่พาทย์นางหงส์เครื่องใหญ่ • ปี่ชวาและกลองทัดคู่ ไม่มีตะโพน')+row(clipBtn(1)+clipBtn(2))+'</div></div>');if(k!==0)showModel('band',k,'','#model',j=>{hit(k,j);if(!l.heard.includes(l.q))hear(l.q)})
}
function hear(i){lesson.q=i;if(!lesson.heard.includes(i))lesson.heard.push(i);instruments();hit([0,1,4][i])}
function clockGame(){
 let l=lesson,h=l.hour
 let face='<div class="clock" id="clock">'+Array.from({length:24},(_,i)=>'<span style="left:'+(50+43*Math.sin(i*PI/12))+'%;top:'+(50-43*Math.cos(i*PI/12))+'%;color:'+(i>=6&&i<6+l.times*3&&i%3===0?'#ffcf73':'white')+'">'+i+'</span>').join('')+'<i id="hand"></i><strong id="hour"></strong></div><input type="range" id="hr" min="0" max="23" aria-label="เวลา" value="'+h+'" oninput="setHand(+this.value)"><p class="centered">'+Array.from({length:l.times},(_,i)=>String(6+i*3).padStart(2,'0')+'.00').join(' • ')+'</p>'
 let panel=l.times<6?'<h3>ค้นหารอบที่ '+(l.times+1)+' จาก 6</h3>เลื่อนเข็มจากรอบล่าสุดไปอีก ๓ ชั่วโมง แล้วกดยืนยัน'+row(btn('ดูวิธีเลื่อนเข็ม','notify("ลากเข็มตามเข็มนาฬิกาไปอีกสามช่อง หรือใช้แถบเลื่อนด้านล่าง")')+btn('ยืนยันเวลา','roundTime()','main')):btn(l.step?'จัดวงเริ่มและปิดการประโคม':'ลากบัตรเวลา 19.00 น.','Mat.clock()','main')+btn('สาธิตลำดับหนึ่งรอบ','sequence()')+'<div id="seq"></div>'
 display(5,'<div class="split"><div>'+face+'</div><div><p>การประโคมย่ำยามประกอบพระอิสริยยศและบอกเวลาปฏิบัติหน้าที่ ในงานพระบรมศพรัชกาลที่ ๙ มีทุกวันในช่วงสวดพระอภิธรรม ๑๐๐ วัน หลังจากนั้นตามวาระพระราชพิธี</p>'+panel+clipBtn(0)+'</div></div>'+drawer('ภายในหนึ่งรอบ • ดูผังและฟังคำบรรยาย',ensembles.map((n,i)=>'<p>'+listen(n,n)+' '+music[i]+'</p>').join('')+'แตรสังข์ → ปี่ไฉนกลองชนะ → แตรสังข์ → ปี่ไฉนกลองชนะ → แตรสังข์ → ปี่พาทย์นางหงส์เครื่องใหญ่ มีมโหระทึกต่อเนื่องในช่วงสองวงแรกสลับกัน')+drawer('ขยายดูทั้งวงและเพลงในเล่ม','สังข์ ๔ ขอน แตรงอน ๑๐ คัน แตรฝรั่ง ๑๐ คัน ปี่ไฉน ๑ เลา เปิงมาง ๑ ลูก กลองชนะแดงลายทอง ๔๐ ใบ มโหระทึก ๒ ใบ<p>วงนางหงส์มีปี่ชวา ระนาดเอก ระนาดทุ้ม ระนาดเอกเหล็ก ระนาดทุ้มเหล็ก ฆ้องวงใหญ่ ฆ้องวงเล็ก กลองทัด ๒ ลูก และฉิ่ง ๑ คู่</p>เพลงเรื่องนางหงส์ในเล่มมีพราหมณ์เก็บหัวแหวน สาวสอดแหวน กระบอกทอง คู่แมลงวันทอง และแมลงวันทอง')+drawer('วาระอื่นและการแต่งกาย','๗ / ๑๕ / ๕๐ / ๑๐๐ วัน • เพลงสาธุการเมื่อทรงจุดธูปเทียน เพลงกราวรำเมื่อพระลงจากธรรมาสน์ ตามวาระที่เล่มอธิบาย<br>ลองสังเกตหมวก สีเสื้อ และเครื่องหมายไว้ทุกข์ในแบบเต็มยศ ครึ่งยศ และปกติขาวจากหนังสือหน้า ๑๒–๑๓'))
 setHand(h);let cc=$('#clock');cc.onpointermove=e=>{if(cc.hasPointerCapture(e.pointerId))cc.onpointerdown(e)};cc.onpointerdown=e=>{cc.setPointerCapture(e.pointerId);let b=e.currentTarget.getBoundingClientRect();setHand((24+Math.round(Math.atan2(e.clientX-b.left-b.width/2,b.top+b.height/2-e.clientY)*12/PI))%24)}
}
function setHand(h){lesson.hour=h;$('#hr').value=h;$('#hand').style.transform='rotate('+h*15+'deg)';$('#hour').textContent=String(h).padStart(2,'0')+'.00';$('#clock').style.background='radial-gradient('+(h>=6&&h<=17?'#906039':'#244052')+',#061929)'}
function roundTime(){if(lesson.hour!==6+3*lesson.times)return wrong('เลื่อนเพิ่ม ๓ ชั่วโมงจากรอบที่ยืนยันล่าสุด');lesson.times++;clockGame()}
function answerBand(i){if(i!==(lesson.step===1?0:2))return wrong('ดูสาธิตอีกครั้ง สังเกตสังข์และกลองทัดคู่');if(++lesson.step===3)finish(5,'๖ รอบต่อวัน เริ่มที่วงแตรสังข์ ปิดด้วยวงปี่พาทย์นางหงส์เครื่องใหญ่');else clockGame()}
function sequence(){stopBeats();let i=0;function tick(){if(!$('#seq'))return;let j=[0,1,0,1,0,2][i];$('#seq').innerHTML=info('ช่วง '+(++i)+'/6 • '+ensembles[j]+'<br>'+music[j]+(j!==2?'<br>━ มโหระทึกประกอบ':''));if(i<6)beatTimer=setTimeout(tick,1800)}tick()}
const score=[[0,1,2,3,-1,-1,-1,-1],[-1,-1,-1,-1,3,2,1,0],[0,-1,1,-1,0,-1,1,-1],[-1,0,-1,1,-1,0,-1,1]]
let liveBeat=-1
function stopBeats(){arcOff();runId++;liveBeat=-1;clearTimeout(beatTimer)}
function advancedRehearse(){
 arcMode=false
 let keys=practice<2?'ASDF':'FJ'
 display(6,'<div id="seats"></div><div class="split"><div>'+plot+row([...keys].map((v,i)=>btn(v+' • '+(practice===3?['ฉิ่ง','ฉับ'][i]:practice===2?['ซ้าย','ขวา'][i]:'ลูก '+(i+1)),'strike('+i+')','','id="pad'+i+'"')).join(''))+'<small>บทฝึกแต่งใหม่ • เสียงสังเคราะห์สำหรับฝึกจังหวะ ยังไม่ใช่เสียงเครื่องจริง • ช่องว่างมีระบบช่วยเล่น</small></div><div><h3>'+band[practice]+' • '+(room?'ซ้อมร่วมกัน':'ลองเล่นอิสระ')+'</h3><p>กดแป้นหรือตีในภาพ แล้วเลือกช่องจังหวะล่วงหน้า กดช่องเดิมซ้ำเพื่อลบ หรือกดเล่นสดระหว่างจังหวะ</p><div id="beats" class="beats"></div>'+row(btn('ใช้จังหวะแนะนำ','useScore()')+btn('ซ้อม 8 จังหวะ','runPractice()','main'))+'<div id="beatInfo">ฟังวลีระนาดก่อน แล้วรอเสียงฆ้องตอบ</div>'+row(btn('ลองขาดฉิ่ง','compare(3)')+btn('ลองขาดระนาด','compare(0)')+btn('หยุด','stopBeats();drawScore()'))+btn('กลับไปกดการ์ด','rehearse()')+btn('ลุกจากวง','closeBox()')+drawer('ดูจังหวะทั้งวง',score.map((s,i)=>'<p>'+band[i]+'　'+s.map(v=>v<0?'–':v+1).join('　')+'</p>').join(''))+'</div></div>')
 showModel('band',practice,'','#model',j=>strike(j));updateSeats();drawScore()
}
function updateSeats(){if(!$('#seats'))return;$('#seats').innerHTML=row(band.slice(0,4).map((n,i)=>btn(n+(room?seat===i?' • ฉัน':shared.seats?.[i]?' • จองแล้ว':' • ว่าง':''),'chooseSeat('+i+')',practice===i?'on':'')).join(''))}
function chooseSeat(i){if(room&&shared.seats?.[i]&&seat!==i)return notify('มีเพื่อนนั่งอยู่แล้ว เลือกเครื่องอื่นได้');if(room)send({op:'seat',i});practice=i;pattern={};chosen=-1;arcMode?rehearse():advancedRehearse()}
function drawScore(){if($('#beats'))$('#beats').innerHTML=Array.from({length:8},(_,i)=>btn((i+1)+'<br>'+(pattern[i]===undefined?'–':(practice<2?'ASDF':'FJ')[pattern[i]]),'toggleBeat('+i+')',liveBeat===i?'lit':pattern[i]!==undefined?'good':'')).join('')}
function toggleBeat(i){if(pattern[i]!==undefined)delete pattern[i];else pattern[i]=chosen<0?Math.max(0,score[practice][i]):chosen;drawScore()}
function useScore(){pattern={};score[practice].forEach((v,i)=>{if(v>=0)pattern[i]=v});drawScore()}
function padKey(key){if(arc)return arcKey(key);let i=(practice<2?'ASDF':'FJ').indexOf(key.replace('Key',''));if(i>=0)strike(i)}
function strike(i){chosen=i;animateStrike(i);hit(practice,i);if(liveBeat>=0){pattern[liveBeat]=i;drawScore()}let p=$('#pad'+i);p?.classList.add('lit');setTimeout(()=>p?.classList.remove('lit'),160)}
function runPractice(){if(room&&seat!==practice)return notify('เลือกเครื่องดนตรีเพื่อจองที่นั่งก่อน');if(room&&!Object.keys(pattern).length)return notify('วางจังหวะหรือใช้จังหวะแนะนำก่อนเริ่มวง');if(room)send({op:'score',pattern});else playRound(-1)}
function groupPlayback(m){if(act===6&&seat>=0&&m.tracks[seat])playRound(-1,m.tracks,Math.max(0,m.delay))}
function compare(k){if(!lesson.played)return notify('ซ้อมให้จบหนึ่งรอบก่อน แล้วค่อยลองเอาเสียงออก');playRound(k,lesson.tracks)}
function playRound(mute,tracks={},wait=0){
 stopBeats();let t=-2,mine=runId;lesson.tracks=tracks
 function beat(){if(mine!==runId||act!==6)return
 if(t===8){liveBeat=-1;drawScore();if(!Object.keys(pattern).length){$('#beatInfo').textContent='ลองวางจังหวะของตัวเอง แล้วซ้อมอีกรอบ';return}
 if(mute<0){lesson.played=true;$('#beatInfo').textContent='ซ้อมครบแล้ว • ลองฟังเมื่อขาดฉิ่งหรือระนาดหนึ่งครั้ง'}else finish(6,'เมื่อขาด'+band[mute]+' เราอาศัยเสียงใดช่วยจับจังหวะได้อีกบ้าง การรอฟังเพื่อนช่วยให้รับช่วงได้พอดี');return}
 liveBeat=t;drawScore()
 if(t<0){$('#beatInfo').textContent='เตรียม '+(-t);tone(600,.07,.05)}else{
 let names=[];for(let i=0;i<4;i++){let v=(tracks[i]??(i===practice?pattern:score[i]))[t];if(i===mute||v===undefined||v<0)continue;hit(i,v);names.push(band[i]);if(i===practice){animateStrike(v);let b=$('#pad'+v);b?.classList.add('lit');setTimeout(()=>b?.classList.remove('lit'),200)}}
 $('#beatInfo').textContent=(t+1)+' / 8 • '+(names.join(' + ')||'พัก')+(mute>=0?' • เว้น'+band[mute]:'')}
 t++;beatTimer=setTimeout(beat,590)}
 beatTimer=setTimeout(beat,wait)
}
const shows=['โขนและหนังใหญ่','ละคร หุ่นหลวงและหุ่นกระบอก','ดนตรีสากลและบทเพลงพระราชนิพนธ์']
function field(){
 let l=lesson,items=['เงาหนังใหญ่','หุ่นกระบอก','เครื่องดนตรีสากล']
 display(7,'<div class="split"><div>'+plot+'<p>๒๖ ตุลาคม ๒๕๖๐ • เลื่อนดูริ้วขบวน</p><input type="range" aria-label="ลำดับริ้วขบวน" min="0" max="5" value="'+l.route+'" oninput="lesson.route=+this.value;document.getElementById(\'route\').textContent=route[lesson.route]"><p id="route">'+route[l.route]+'</p>'+drawer('กรับและวงในริ้วขบวน',listen('กรับใช้ให้สัญญาณในริ้วขบวน วงที่เกี่ยวข้องมีวงปี่ไฉนกลองชนะ วงโยธวาทิต และวงปี่พาทย์มอญ','ฟังคำบรรยาย')+' กรับให้สัญญาณในริ้วขบวน • ปี่ไฉนกลองชนะ วงโยธวาทิต และปี่พาทย์มอญ')+row(btn('ฆ้องมอญแนวตั้ง','showModel("band",5)','sm')+btn('ฆ้องวงแนวราบ','showModel("band",1)','sm')+btn('คืนผัง','showModel("palace")','sm'))+'</div><div><h3>แตะทิศเพื่อสำรวจต้นเสียง</h3>'+tabs(['↑ เหนือ','→ ตะวันออก','↓ ใต้','← ตะวันตก'],'direction',l.dir)+(l.dir!==-1?info('วงบัวลอยอยู่ที่ศาลาลูกขุนทั้งสี่ทิศ ใช้ปี่ชวา กลองคู่ ฆ้องเหม่ง ส่วนวงปี่พาทย์นางหงส์และปี่พาทย์มอญอยู่บริเวณทิมและทับเกษตร')+'<h3>จับคู่มหรสพสมโภช</h3><p>“'+items[l.stage]+'” อยู่เวทีใด</p>'+btn('ลากสิ่งของเข้าประจำเวที','Mat.stage()','main'):'<p>หมุนผังพระเมรุมาศแล้วเลือกทิศใดก็ได้</p>')+'<h3>แผนที่เพลงสี่ภาค</h3>'+regions()+'</div></div>');showModel('palace')
}
function regions(){
 let shapes=['M51 9 75 4 89 17 82 33 87 48 66 63 46 54 30 34 34 15Z','M46 54 66 63 87 48 90 81 107 98 97 108 79 95 67 96 63 113 56 111 53 90 39 71Z','M87 48 107 34 128 43 150 69 146 89 120 94 90 81Z','M56 111 63 113 61 137 76 147 85 172 100 181 94 192 68 179 55 155 45 145Z']
 return '<div class="region"><svg viewBox="0 0 165 200" aria-label="ผังสี่ภาคเชิงสัญลักษณ์">'+shapes.map((p,i)=>'<path d="'+p+'" fill="'+['#4f9b84','#b46c47','#c99c58','#377a99'][i]+'" stroke="#f4d799" stroke-width="1.2" onclick="watch('+(3+[0,1,2,3][i])+')"><title>'+clips[i+3][0]+'</title></path>').join('')+'</svg><div>'+[3,4,5,6].map(i=>clipBtn(i)).join('')+'</div></div>'
}
function direction(i){lesson.dir=i;field();say('วงบัวลอย ปี่ชวา กลองคู่ และฆ้องเหม่ง')}
function stageChoice(i){if(lesson.stage!==i)return wrong('พิจารณาว่าเป็นเงาหนัง หุ่น หรือดนตรีสากล');finish(7,'เวที '+(i+1)+' • '+shows[i]+' เป็นมหรสพสมโภช ส่วนการประโคมย่ำยามใช้ประกอบพระอิสริยยศและบอกเวลา'+regions())}
function clipBtn(i){return btn('▷ '+clips[i][0]+(i===5?' • ฉบับทดแทนจากช่องทางการ':''),'watch('+i+')','sm')}
let backAct=-1
function mediaList(){backAct=-1;openBox('รวมสื่อจากหนังสือ',clips.map((c,i)=>row(clipBtn(i)+'<small>QR0'+(i+1)+' • '+c[2]+' • '+c[3]+'</small>')).join('')+btn('กลับสมุดเดินทาง','journal()'))}
function watch(i){
 if(act>=0)backAct=act;let [name,title,channel,time,id,q]=clips[i]
 openBox('QR0'+(i+1)+' • '+name,'<div class="split" style="grid-template-columns:100%"><div><iframe title="'+esc(title)+'" allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin" src="https://www.youtube-nocookie.com/embed/'+id+'"></iframe></div></div><h3>'+title+'</h3>'+channel+' • '+time+(i===5?' • ฉบับทดแทนจากช่องทางการ':'')+info(q)+(i===0?'เวลา 20.55 น. เป็นชื่อคลิป รอบสุดท้ายตามหนังสือคือ 21.00 น.':i===6?'กลอนหนังตะลุงเป็นคนละการแสดงกับหนังใหญ่บนเวที':i===5?'ลองนึกถึงการส่งต่อความทรงจำระหว่างรุ่น':'')+'<p>หากคลิปยังไม่เริ่มเล่น ลองเปิดบน YouTube หรืออ่านคำอธิบายแทนได้</p>'+row('<a class="link" href="https://www.youtube.com/watch?v='+id+'" rel="noopener" target="_blank">เปิดบน YouTube ↗</a>'+(room?btn('ชวนดูด้วยกัน','send({op:"invite",clip:'+i+'})'):'')+btn('กลับ','returnMedia()'))+row(clips.map((_,j)=>clipBtn(j)).join('')),true)
}
function returnMedia(){let b=backAct;backAct=-1;if(b>=0)tasks[b]();else mediaList()}
tasks=[()=>wordGame(),cosmos,religion,craft,instruments,clockGame,()=>rehearse(),field]

function animateStrike(i){
 if(still||!preview||act!==6)return
 let {p,draw}=preview,targets=[]
 p.traverse(q=>{if(q.userData.pad===i)targets.push(q)})
 if(!targets.length)return
 for(let o of targets){o.material.emissive?.set(0x9e5217)}
 let item=targets[Math.floor(targets.length/2)],center=new T.Box3().setFromObject(item).getCenter(new T.Vector3())
 p.worldToLocal(center)
 let stick=group(p,center.x,center.y,center.z);ball(stick,W,0,.13,0,.094);cyl(stick,0xb57c4b,0,.29,.32,.024,.76).rotation.x=1.11
 let t0=performance.now()
 function move(t){if(preview?.p!==p)return
 let t1=Math.min(1,(t-t0)/265);stick.position.y=center.y+.045+Math.abs(t1-.32)*.63
 if(t1>=1){for(let o of targets)o.material.emissive?.set(0);p.remove(stick);free(stick)}
 else requestAnimationFrame(move);draw()}
 requestAnimationFrame(move)
}
