// One revisioned ballot per visit. Only the authenticated dashboard receives aggregate counts.
const surveyItems=['ความชัดเจนของเนื้อหา','ความสนุกของภารกิจ','ความสวยงามของฉาก','ความสะดวกในการควบคุม','ความรู้ที่ได้รับ']
const scales=['น้อยที่สุด','น้อย','ปานกลาง','มาก','มากที่สุด']
const scaleBands=['1.00–1.80','1.81–2.60','2.61–3.40','3.41–4.20','4.21–5.00']
const levelOf=m=>[180,260,340,420,500].findIndex(x=>Math.round(m*100)<=x)
const validMarks=s=>Array.isArray(s)&&s.length===5&&s.every(x=>Number.isInteger(x)&&x>=1&&x<=5)
function rateButton(){return btn('☆ ประเมินความพึงพอใจ','openSurvey()','rateLink')}
function ratingRemote(){return mode==='cloud'||(mode==='guest'&&!!SETTINGS.sheetsURL)}
function ratingStatus(){
 let el=$('#ballotStatus')
 if(!el||!visitor)return
 let pending=outbox.some(q=>q.op==='rate'&&q.id===visitor.id)
 el.textContent=pending?'รอส่งคะแนนไปยังชีต • ระบบจะลองใหม่เมื่อเชื่อมต่อได้':ratingRemote()?'บันทึกคะแนนในชีตแล้ว':'บันทึกในเบราว์เซอร์นี้แล้ว • ยังไม่ได้ส่งไปยังชีต'
}
function openSurvey(){
 if(!visitor)return
 let s=visitor.flags.ballot?.scores||[]
 let fields=surveyItems.map((name,i)=>'<fieldset><legend><span>๐'+('๑๒๓๔๕'[i])+'</span> '+name+'</legend><div class="marks">'+scales.map((l,j)=>'<label><input type="radio" name="m'+i+'" value="'+(j+1)+'" required '+(s[i]===j+1?'checked':'')+'><span><b>'+(j+1)+'</b>'+l+'</span></label>').join('')+'</div></fieldset>').join('')
 surveyPanel('ประเมินความพึงพอใจ','<form id="ballot"><p>เลือกคะแนนให้ครบ 5 ด้าน แก้ไขได้ในรอบการเข้าชมนี้ โดยนับเฉพาะคำตอบล่าสุด</p><small>'+(ratingRemote()?'ส่งคะแนนพร้อมรหัสการเข้าชมไปยังชีตของครู':'โหมดทดลอง เก็บคะแนนในเบราว์เซอร์นี้เท่านั้น')+'</small>'+fields+'<div class="submitMarks"><strong id="ratedCount" aria-live="polite"></strong><button class="main">'+(s.length?'บันทึกการแก้ไข':'ส่งแบบประเมิน')+'</button></div>'+(autoBallot?btn('ไว้ประเมินทีหลัง','dismissSurvey()','plain'):'')+'</form>')
 let f=$('#ballot')
 const read=()=>{let data=Object.fromEntries(new FormData(f));return surveyItems.map((_,i)=>Number(data['m'+i]))}
 f.onchange=()=>$('#ratedCount').textContent='เลือกแล้ว '+read().filter(Boolean).length+' / 5 ด้าน'
 f.onchange()
 f.onsubmit=e=>{e.preventDefault();submitRating(read())}
}
function submitRating(scores){
 if(!validMarks(scores))return notify('กรุณาให้คะแนน 1 ถึง 5 ครบทุกด้าน')
 let {id,token,flags}=visitor,rev=Math.max(Date.now(),(flags.ballot?.rev||0)+1)
 if(ratingRemote()){
  let q={op:'rate',scores,rev,id,token,guest:mode==='guest'}
  if(!db.set('pending',outbox.concat(q)))return notify('ยังบันทึกไม่ได้ กรุณาอนุญาตให้เก็บข้อมูลในเบราว์เซอร์')
  outbox.push(q)
 }else{
  let data=db.get('ballots',{});data[id]=scores
  if(!db.set('ballots',data))return notify('บันทึกคะแนนไม่ได้ กรุณาตรวจพื้นที่ในเบราว์เซอร์')
 }
 flags.ballot={scores,rev};save()
 surveyPanel('ขอบคุณที่ร่วมประเมิน','<div class="receipt"><div class="rule">✦</div><strong>คะแนนเฉลี่ยของคุณ '+(scores.reduce((s,x)=>s+x,0)/5).toFixed(2)+' / 5</strong><p role="status" id="ballotStatus"></p></div>'+row(btn('กลับไปเดินชม','dismissSurvey()','main')+btn('แก้ไขคะแนน','openSurvey()')),true)
 ratingStatus();if(ratingRemote())flush()
}
function localMetrics(){
 const bins=surveyItems.map(()=>[0,0,0,0,0])
 for(let scores of Object.values(db.get('ballots',{})))if(validMarks(scores))scores.forEach((x,i)=>bins[i][x-1]++)
 return {bins,visits:db.get('entries',[0,0,0]),checkouts:Object.values(db.get('exitLog',{}))}
}
function barLine(name,value,max,detail){
 return '<div class="barLine"><div><span>'+esc(name)+'</span><strong>'+esc(detail)+'</strong></div><div class="barTrack" aria-hidden="true"><i style="width:'+Math.min(100,100*value/(max||1))+'%"></i></div></div>'
}
function statsPanel(rows,metrics){
 let complete=[0,1,2].map(i=>rows.filter(r=>Number(r[i+5])===4).length)
 let all=rows.filter(r=>[5,6,7].every(k=>Number(r[k])===4)).length
 let content='<p class="statSource">ยอดสะสมทั้งหมด • '+(SETTINGS.sheetsURL?'Google Sheets':'เฉพาะเบราว์เซอร์นี้')+' • ณ เวลาเปิดทะเบียน</p>'
 if(!metrics)content+='<p>กรุณาอัปเดต Code.gs รัน setupMuseum และเผยแพร่เวอร์ชันใหม่เพื่อดูสถิติ</p>'
 else{
 let {bins,visits}=metrics,n=bins[0].reduce((s,x)=>s+x,0)
 let sums=bins.map(b=>b.reduce((s,x,i)=>s+x*(i+1),0))
 let mean=sums.reduce((s,x)=>s+x,0)/(n*5||1)
 let label=m=>'ระดับ '+(levelOf(m)+1)+' · '+scales[levelOf(m)]
 let card=(title,num,desc)=>'<div><small>'+title+'</small><b>'+num+'</b><small>'+desc+'</small></div>'
 content+='<div class="statCards">'+card('ลงทะเบียน',rows.length,'ครั้ง')+card('ครบ 12 ภารกิจหลัก',all,'ครั้ง')+card('แบบประเมิน',n,'ชุด')+card('เฉลี่ยรวม',n?mean.toFixed(2)+'/5':'—',n?label(mean):'รอข้อมูล')+'</div>'
 content+='<section class="statBlock"><h3>ความพึงพอใจรายด้าน</h3>'
 if(n){
 content+=surveyItems.map((l,i)=>{let m=sums[i]/n;return barLine(l,m,5,m.toFixed(2)+' / 5 · '+label(m))}).join('')
 content+='<details><summary>จำนวนผู้ให้คะแนนแต่ละระดับ</summary><div class="scroll"><table><thead><tr><th>ด้าน</th>'+scales.map((l,i)=>'<th>'+(i+1)+' '+l+'</th>').join('')+'</tr></thead><tbody>'+bins.map((b,i)=>'<tr><td>'+surveyItems[i]+'</td>'+b.map(x=>'<td>'+x+'</td>').join('')+'</tr>').join('')+'</tbody></table></div></details>'
 }else content+='<p>ยังไม่มีแบบประเมิน เมื่อได้รับคำตอบจะแสดงกราฟทั้ง 5 ด้าน</p>'
 content+='<details><summary>วิธีคำนวณและความหมายคะแนน</summary><p>นับฉบับล่าสุดของแต่ละรอบ รวมแบบที่แขกส่งด้วย ค่าเฉลี่ยรายด้านคือผลรวมคะแนนด้านนั้นหารด้วยจำนวนแบบ ค่าเฉลี่ยรวมให้น้ำหนักทั้ง 5 ด้านเท่ากัน ปัดเป็นทศนิยม 2 ตำแหน่งก่อนแปลผล</p>'+scaleBands.map((b,i)=>'<div>'+b+'　ระดับ '+(i+1)+'　'+scales[i]+'</div>').join('')+'</details></section>'
 let usage=(title,data,max)=>'<section class="statBlock usage"><h3>'+title+'</h3>'+data.map((x,i)=>barLine('โซน '+(i+1)+' · '+['เรือนถ้อยคำ','เรือนดนตรี','เรือนช่าง'][i],x,max,x+' ครั้ง')).join('')+'</section>'
 content+='<div class="usageGrid">'+usage('จำนวนครั้งที่เข้าโซน',visits,Math.max(...visits,1))+usage('ผ่านครบ 4 ภารกิจในโซน',complete,rows.length)+'</div><small>กราฟการใช้งานนับเฉพาะผู้ลงทะเบียน การเข้าโซนซ้ำนับทุกครั้ง ส่วนการผ่านนับครั้งเดียวต่อโซนต่อรอบลงทะเบียน'+(SETTINGS.sheetsURL?'':' ยอดเข้าโซนในเครื่องเริ่มนับจากรุ่นนี้')+'</small>'
 }
 openBox('สถิติและความพึงพอใจ','<div class="statPage">'+content+'</div>'+row(btn('กลับไปที่ทะเบียน','','main','id="backLedger"')+btn('ออกจากระบบ','closeBox()')),true)
 $('#backLedger').onclick=()=>dashboard(rows,metrics)
}

// A visitor can build on a saved reflection. Preserve the original concept check.
const reflections=[
 {title:'ถ้อยคำแทนใจ',question:'เมื่อกล่าวถึงการเสด็จจากไปของพระมหากษัตริย์ ควรใช้คำใด',options:['สิ้นชีพิตักษัย','สวรรคต','สิ้นพระชนม์'],right:1,
 why:'ใช้คำว่า “สวรรคต” สำหรับพระมหากษัตริย์ การเลือกคำให้เหมาะสมต้องดูพระอิสริยยศของผู้ที่กล่าวถึง',
 prompt:'ถ้าเพื่อนถามว่าทำไมต้องเลือกถ้อยคำให้เหมาะกับบุคคล จะอธิบายอย่างไร ลองยกตัวอย่างจากเรือนนี้',
 guide:'ดูว่าผู้เล่นเชื่อมการเลือกคำกับพระอิสริยยศหรือบริบท และยกตัวอย่างได้ตรงความหมายหรือไม่'},
 {title:'ฟังให้ได้ความหมาย',question:'เสียงประโคมย่ำยามในพระราชพิธีมีหน้าที่สำคัญใด',options:['ให้สัญญาณเปลี่ยนฉากมหรสพ','บอกลำดับที่นั่งของผู้ร่วมพิธี','บอกเวลาและประกอบพระอิสริยยศ'],right:2,
 why:'การประโคมย่ำยามใช้บอกเวลาและประกอบพระอิสริยยศ ส่วนการแสดงมหรสพมีบทบาทต่างออกไป',
 prompt:'เลือกเครื่องดนตรีหนึ่งชิ้นที่ได้ลองเล่น อธิบายว่าเสียงนั้นช่วยวงอย่างไร ถ้าขาดไปจะต่างจากเดิมอย่างไร',
 guide:'ดูว่าผู้เล่นบอกหน้าที่ของเสียงได้ เช่น ฉิ่งช่วยกำกับจังหวะ และอธิบายผลเมื่อเสียงนั้นหายไปได้หรือไม่'},
 {title:'ความทรงจำในกระดาษ',question:'การจำลองโครงการพระราชดำริไว้ในเครื่องกระดาษชุดนี้ช่วยเล่าเรื่องใด',options:['การทรงงานที่ช่วยให้ชีวิตผู้คนดีขึ้น','ลำดับการจัดเครื่องดนตรีในพิธี','กฎที่กำหนดให้ทุกครอบครัวทำของจำลองแบบเดียวกัน'],right:0,
 why:'เครื่องกระดาษชุดนี้ถ่ายทอดทั้งความผูกพันและพระราชกรณียกิจที่เป็นประโยชน์แก่ผู้คน',
 prompt:'เลือกหนึ่งโครงการจากลานของอากงชุน เล่าว่าช่วยแก้ปัญหาอะไรและทำงานอย่างไร',
 guide:'ดูว่าผู้เล่นเชื่อมโยงปัญหากับวิธีแก้ได้ เช่น กังหันน้ำชัยพัฒนาตักน้ำให้กระจายเพื่อช่วยเพิ่มออกซิเจนในน้ำ'}
]
let pulseTimer,followUpTimer,autoBallot=null
function hasExit(z){return !!visitor?.flags?.exits?.[z]}
function needsExit(z=zone){return !!visitor&&z>=0&&z<=2&&counts(visitor.done)[z]===4&&!hasExit(z)}
function askAfterPlay(){
 const who=visitor,here=zone
 if(!who)return
 if(who.done.length>=2&&!who.flags.ballot&&!who.flags.asked){
  clearTimeout(pulseTimer)
  pulseTimer=setTimeout(()=>trySurvey(who),2000)
 }
 if(needsExit(here)){
  clearTimeout(followUpTimer)
  function offer(){
   if(visitor!==who||zone!==here||!needsExit(here)||who.flags.exitSeen?.[here])return
   if(!canPrompt())return void (followUpTimer=setTimeout(offer,1100))
   showExit(here)
  }
  followUpTimer=setTimeout(offer,3400)
 }
}
function canPrompt(){
 return !document.hidden&&!autoBallot&&!Mat.opened&&!speaking&&!fitting&&!world?.trying&&!world?.goal&&
 (!modal.open||!!modal.querySelector('#missionResult'))
}
function trySurvey(who){
 if(!who||who!==visitor||who.flags.ballot||who.flags.asked||who.done.length<2)return
 if((zone<0&&!world)||!canPrompt()){
  if(world||fitting)pulseTimer=setTimeout(()=>trySurvey(who),1100)
  return
 }
 who.flags.asked=true;save()
 keys={};if(world)world.goal=null
 autoBallot=document.createElement('dialog');autoBallot.id='pulse'
 autoBallot.setAttribute('aria-label','ประเมินความพึงพอใจ')
 document.body.append(autoBallot)
 autoBallot.oncancel=e=>{e.preventDefault();dismissSurvey()}
 openSurvey()
}
function surveyPanel(title,body,receipt=false){
 if(!autoBallot)return openBox(title,body)
 autoBallot.innerHTML=btn('×','dismissSurvey()','circle close','aria-label="ปิดแบบประเมิน"')+'<h2>'+title+'</h2>'+
 (receipt?'':'<div class="visitProgress">ผ่านแล้ว '+visitor.done.length+' ภารกิจ • ช่วยบอกครูสักนิดว่าเป็นอย่างไรบ้าง</div>')+body
 if(!autoBallot.open)autoBallot.showModal()
 autoBallot.scrollTop=0
}
function dismissSurvey(){
 if(!autoBallot)return closeBox()
 autoBallot.close();autoBallot.remove();autoBallot=null;keys={}
}
function exitGuard(next,label){
 if(!needsExit())return false
 if(zone===1&&world&&world.z< -9.35){world.z=-8.95;world.goal=null}
 showExit(zone,next,label)
 return true
}
function exitLink(z){
 if(z<0||!visitor||counts(visitor.done)[z]!==4)return ''
 return btn(hasExit(z)?'✓ ดูสรุปของฉัน':'เช็กเอาต์ • สรุปความรู้','showExit('+z+')',hasExit(z)?'sm':'exitLink')
}
function showExit(z,next=null,label=''){
 if(!visitor||![0,1,2].includes(z)||counts(visitor.done)[z]!==4)return
 let who=visitor,f=who.flags,item=reflections[z],prior=f.exits?.[z]
 ;(f.exitSeen??={})[z]=true
 const draft=(f.exitDraft??={})[z]??={choice:prior?.choice??-1,text:prior?.text||''}
 save()
 let options=item.options.map((v,j)=>'<label><input type="radio" name="pick" value="'+j+'" '+(draft.choice===j?'checked ':'')+(prior?'disabled':'required')+'><span>'+v+'</span></label>').join('')
 let where=ratingRemote()?(mode==='guest'?'ส่งคำตอบแบบแขกพร้อมรหัสการเข้าชมให้ครู':'ส่งคำตอบพร้อมข้อมูลการลงทะเบียนให้ครู'):'บันทึกเฉพาะในเบราว์เซอร์นี้'
 openBox('เช็กเอาต์ • '+item.title,'<form id="exitForm" class="reflection"><div class="visitProgress">โซน '+(z+1)+' · '+rooms[z]+'　✓ 4/4 ภารกิจ</div><fieldset><legend>1. '+item.question+'</legend>'+options+'</fieldset>'+(prior?'<small>เก็บผลการตอบครั้งแรกไว้ แก้ไขข้อความสรุปได้</small>':'')+
 '<label for="exitText"><b>2. '+item.prompt+'</b></label><textarea id="exitText" name="summary" maxlength="500" rows="4" required placeholder="เขียนด้วยคำของตัวเองสัก 1–2 ประโยค">'+esc(draft.text)+'</textarea><div class="exitCount"><small>อย่างน้อย 8 ตัวอักษร • ไม่ใส่ข้อมูลส่วนตัว</small><small id="exitLength"></small></div><small>'+where+'</small><div id="exitError" role="alert"></div><div class="row"><button type="submit" class="main">'+(prior?'บันทึกสรุปอีกครั้ง':'ส่งคำตอบและเช็กเอาต์')+'</button>'+btn('กลับไปทบทวน','closeBox()','plain')+'</div></form>')
 let form=$('#exitForm'),box=$('#exitText')
 const update=()=>{$('#exitLength').textContent=box.value.length+' / 500'}
 update()
 form.oninput=()=>{
  if(who!==visitor)return
  let pick=new FormData(form).get('pick')
  if(!prior&&pick!==null)draft.choice=Number(pick)
  draft.text=box.value;update();save()
 }
 form.onsubmit=e=>{
  e.preventDefault()
  if(who!==visitor||$('#exitForm')!==form)return
  let picked=new FormData(form).get('pick')
  let choice=prior?.choice??(picked===null?-1:Number(picked))
  let text=box.value.trim(),error=$('#exitError')
  if(![0,1,2].includes(choice)){error.textContent='เลือกคำตอบข้อแรกก่อนนะ';return}
  if(!goodSummary(text)){error.textContent='เขียนสรุปเป็นประโยคสั้น ๆ อย่างน้อย 8 ตัวอักษร';box.focus?.();return}
  if(!recordExit(z,choice,text)){error.textContent='ยังเก็บคำตอบไม่ได้ โปรดตรวจพื้นที่จัดเก็บของเบราว์เซอร์';return}
  exitReceipt(z,next,label)
 }
}
function goodSummary(text){
 return typeof text==='string'&&text.length<=500&&text.replace(/[^a-zA-Z0-9ก-๙]/g,'').length>=8&&new Set(text.replace(/\s/g,'')).size>=3
}
function recordExit(z,choice,text){
 if(!visitor||![0,1,2].includes(z)||counts(visitor.done)[z]!==4||![0,1,2].includes(choice)||!goodSummary(text))return false
 const {id,token,flags}=visitor,old=flags.exits?.[z],rev=Math.max(Date.now(),(old?.rev||0)+1)
 choice=old?.choice??choice
 const entry={choice,text,rev},q={op:'checkout',id,token,zone:z+1,guest:mode==='guest',...entry}
 if(ratingRemote()){
  if(!db.set('pending',outbox.concat(q)))return false
  outbox.push(q)
 }else{
  let data=db.get('exitLog',{}),reg=db.get('ledger',[]).find(r=>r[0]===id)
  data[id+'-'+z]={id,zone:z+1,name:reg?.[2]||visitor.nick,org:reg?.[3]||'แขก',when:new Date().toLocaleString('th-TH'),...entry}
  if(!db.set('exitLog',data))return false
 }
 ;(flags.exits??={})[z]=entry
 if(flags.exitDraft)delete flags.exitDraft[z]
 save();refreshHUD()
 if(ratingRemote())flush()
 return true
}
function syncExitLabel(){
 let el=$('#exitStatus')
 if(!el||!visitor)return
 let pending=outbox.some(q=>q.op==='checkout'&&q.id===visitor.id&&q.zone===Number(el.dataset.zone))
 el.textContent=pending?'บันทึกในเครื่องแล้ว • รอส่งไปยังชีต จะลองส่งอีกครั้งอัตโนมัติ':ratingRemote()?'บันทึกคำตอบในชีตแล้ว':'บันทึกในเบราว์เซอร์นี้แล้ว'
}
function exitReceipt(z,next,label){
 let item=reflections[z],answer=visitor.flags.exits[z],right=answer.choice===item.right
 let action=next?btn(label,'','main','id="exitContinue"'):btn(zone===z?'เดินชมต่อ':'กลับสมุด',zone===z?'closeBox()':'journal()','main')
 openBox('เช็กเอาต์เรียบร้อย','<div class="reflection"><div class="visitProgress">✓ ได้ตรา'+zones[z]+' · สรุปแล้ว '+Object.keys(visitor.flags.exits).length+' / 3 โซน</div><h3>'+(right?'ตอบถูกแล้ว':'ลองทบทวนด้วยกัน')+'</h3><p>'+item.why+'</p><strong>สรุปของฉัน</strong><p class="exitQuote">'+esc(answer.text)+'</p><small id="exitStatus" role="status" data-zone="'+(z+1)+'"></small></div>'+row(action+(!next&&zone===z?btn('กลับเมือง','lobby()'):'')+btn('เปิดสมุด','journal()','plain')))
 if(next)$('#exitContinue').onclick=()=>next()
 syncExitLabel()
}


function exitPanel(rows,metrics){
 let entries=metrics?.checkouts
 if(!entries){
  openBox('สรุปความรู้ท้ายโซน','<p>ยังไม่พบแท็บเช็กเอาต์ โปรดอัปเดต Code.gs รัน setupMuseum แล้วเผยแพร่เวอร์ชันใหม่</p>'+btn('กลับทะเบียน','','main','id="rosterBack"'))
  $('#rosterBack').onclick=()=>dashboard(rows,metrics);return
 }
 let results=entries.filter(r=>[1,2,3].includes(r.zone)&&[0,1,2].includes(r.choice)).map(r=>({...r,correct:reflections[r.zone-1].right===r.choice}))
 let received=new Set(results.map(r=>r.id+'-'+r.zone))
 for(let r of rows)for(let z=1;z<=3;z++){
  if(Number(r[z+4])===4&&!received.has(r[0]+'-'+z))results.push({id:r[0],zone:z,name:r[2],org:r[3],when:r[1],missing:true})
 }
 results.sort((a,b)=>(b.rev||0)-(a.rev||0))
 openBox('สรุปความรู้ท้ายโซน','<div class="exitReview"><p>อ่านคำอธิบายประกอบผลข้อเลือกตอบ ระบบตรวจเฉพาะข้อเลือกตอบครั้งแรก ครูเป็นผู้พิจารณาข้อเขียน รายการที่ยังไม่ส่งนับเฉพาะผู้ลงทะเบียนที่ทำครบ 4 จุด รวมรอบที่เล่นก่อนเปิดใช้เช็กเอาต์</p><div class="exitFilters"><label>ค้นหาผู้เล่น<input id="exitFind" type="search" placeholder="ชื่อหรือองค์กร"></label><label>โซน<select id="exitArea"><option value="">ทุกโซน</option>'+rooms.slice(0,3).map((r,i)=>'<option value="'+(i+1)+'">'+(i+1)+' · '+r+'</option>').join('')+'</select></label><label>ผลข้อเลือกตอบ<select id="exitKind"><option value="">ทั้งหมด</option><option value="right">ตอบถูก</option><option value="wrong">ควรทบทวน</option><option value="missing">ครบ 4 จุดแต่ยังไม่ส่ง</option></select></label></div><div id="exitTally" aria-live="polite"></div>'+row(btn('กลับทะเบียน','','sm','id="rosterBack"')+btn('ดาวน์โหลด CSV','','sm','id="exportExit"')+btn('ออกจากระบบ','closeBox()','sm'))+'<div id="exitList"></div><div id="exitPaging" class="row"></div></div>',true)
 let filtered=[],page=0
 function draw(){
  let total=filtered.length,answered=filtered.filter(r=>!r.missing).length,correct=filtered.filter(r=>r.correct).length
  $('#exitTally').textContent='ส่งแล้ว '+answered+' รายการ · ตอบถูก '+correct+' · ควรทบทวน '+(answered-correct)+' · ยังไม่ส่ง '+(total-answered)
  $('#exitList').innerHTML=filtered.slice(page*10,page*10+10).map(r=>{
   let item=reflections[r.zone-1]
   return '<article class="exitCard"><div class="exitCount"><b>'+esc(r.name)+' · '+esc(r.org)+'</b><span class="'+(r.correct?'exitGood':'exitFlag')+'">'+(r.missing?'ยังไม่ส่ง':r.correct?'✓ ตอบถูก':'ควรทบทวน')+'</span></div><small>โซน '+r.zone+' · '+rooms[r.zone-1]+' · '+(r.missing?'ลงทะเบียน ':'ส่งล่าสุด ')+esc(r.when)+'</small>'+(r.missing?'':'<p>'+item.question+'<br><b>ตอบ</b> '+item.options[r.choice]+(r.correct?'':'<br><b>เฉลย</b> '+item.options[item.right])+'</p><div>'+item.prompt+'</div><p class="exitQuote">'+esc(r.text)+'</p><details><summary>แนวทางพิจารณาคำตอบ</summary>'+item.guide+'</details>')+'</article>'
  }).join('')||'<p class="muted">ยังไม่มีรายการตรงกับตัวกรอง</p>'
  $('#exitPaging').innerHTML=total>10?btn('ก่อนหน้า','','sm','id="exitPrev" '+(page?'':'disabled'))+' หน้า '+(page+1)+' / '+Math.ceil(total/10)+' '+btn('ถัดไป','','sm','id="exitNext" '+((page+1)*10>=total?'disabled':'')):''
  if(total>10){$('#exitPrev').onclick=()=>{page--;draw();modal.scrollTop=0};$('#exitNext').onclick=()=>{page++;draw();modal.scrollTop=0}}
 }
 function filter(){
  let q=$('#exitFind').value.toLowerCase().trim(),z=Number($('#exitArea').value),type=$('#exitKind').value
  page=0;filtered=results.filter(r=>(!z||r.zone===z)&&(!type||type===(r.missing?'missing':r.correct?'right':'wrong'))&&(r.name+' '+r.org).toLowerCase().includes(q));draw()
 }
 $('#exitFind').oninput=$('#exitArea').onchange=$('#exitKind').onchange=filter
 $('#rosterBack').onclick=()=>dashboard(rows,metrics)
 $('#exportExit').onclick=()=>{
  let table=[['ชื่อ','องค์กร','โซน','วันที่และเวลา','ข้อเลือกตอบ','เลือก','คำตอบที่ถูก','ผล','โจทย์สรุป','สรุปของผู้เล่น'],...filtered.map(r=>{let item=reflections[r.zone-1];return [r.name,r.org,rooms[r.zone-1],r.missing?'':r.when,item.question,item.options[r.choice]||'',item.options[item.right],r.missing?'ยังไม่ส่ง':r.correct?'ตอบถูก':'ควรทบทวน',item.prompt,r.text||'']})]
  let csv=table.map(r=>r.map(v=>'"'+String(v).replace(/^(\s*[=+@-])/,"'$1").replaceAll('"','""')+'"').join(',')).join('\r\n')
  let url=URL.createObjectURL(new Blob(['\ufeff'+csv],{type:'text/csv;charset=utf-8'}));download(url,'checkout.csv');setTimeout(()=>URL.revokeObjectURL(url),1500)
 }
 filter()
}

