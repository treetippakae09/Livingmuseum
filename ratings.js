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
 openBox('ประเมินความพึงพอใจ','<form id="ballot"><p>เลือกคะแนนให้ครบ 5 ด้าน แก้ไขได้ในรอบการเข้าชมนี้ โดยนับเฉพาะคำตอบล่าสุด</p><small>'+(ratingRemote()?'ส่งคะแนนพร้อมรหัสการเข้าชมไปยังชีตของครู':'โหมดทดลอง เก็บคะแนนในเบราว์เซอร์นี้เท่านั้น')+'</small>'+fields+'<div class="submitMarks"><strong id="ratedCount" aria-live="polite"></strong><button class="main">'+(s.length?'บันทึกการแก้ไข':'ส่งแบบประเมิน')+'</button></div></form>')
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
 openBox('ขอบคุณที่ร่วมประเมิน','<div class="receipt"><div class="rule">✦</div><strong>คะแนนเฉลี่ยของคุณ '+(scores.reduce((s,x)=>s+x,0)/5).toFixed(2)+' / 5</strong><p role="status" id="ballotStatus"></p></div>'+row(btn('กลับไปเดินชม','closeBox()','main')+btn('แก้ไขคะแนน','openSurvey()')))
 ratingStatus();if(ratingRemote())flush()
}
function localMetrics(){
 const bins=surveyItems.map(()=>[0,0,0,0,0])
 for(let scores of Object.values(db.get('ballots',{})))if(validMarks(scores))scores.forEach((x,i)=>bins[i][x-1]++)
 return {bins,visits:db.get('entries',[0,0,0])}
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
 content+='<div class="statCards">'+card('ลงทะเบียน',rows.length,'ครั้ง')+card('ผ่านครบ 12 ภารกิจ',all,'ครั้ง')+card('แบบประเมิน',n,'ชุด')+card('เฉลี่ยรวม',n?mean.toFixed(2)+'/5':'—',n?label(mean):'รอข้อมูล')+'</div>'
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
