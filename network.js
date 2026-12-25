const db={get(k,d=null){try{return JSON.parse(localStorage.getItem('jr3_'+k))??d}catch{return d}},set(k,v){try{localStorage.setItem('jr3_'+k,JSON.stringify(v));return true}catch{return false}}}
const uid=()=>Array.from(crypto.getRandomValues(new Uint8Array(16)),x=>x.toString(16).padStart(2,'0')).join('')
let visitor=null,zone=-1,mode='',verified=false,session='',outbox=[],sending=false
async function api(body){
 if(!/^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(SETTINGS.sheetsURL))throw Error('ยังไม่ได้เชื่อมเว็บแอป Google Sheets')
 const ac=new AbortController(),timer=setTimeout(()=>ac.abort(),20000)
 try{let res=await fetch(SETTINGS.sheetsURL,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(body),signal:ac.signal,credentials:'omit',redirect:'follow'})
 let data=await res.json();if(!data.ok)throw Error(data.message||'บันทึกไม่สำเร็จ');return data}
 catch(e){if(e instanceof TypeError||e instanceof SyntaxError||e.name==='AbortError')throw Error('เชื่อมชีตไม่ได้ โปรดตรวจเครือข่าย สิทธิ์และ URL ของเว็บแอป');throw e}finally{clearTimeout(timer)}
}
function counts(done){return [0,1,2].map(z=>done.filter(i=>Math.floor(i/4)===z).length)}
function save(){
 if(!visitor)return
 const {id,token,nick,color,look,done,flags,notes,groupName}=visitor
 if(!db.set('active',{id,token,nick,color,look,done,flags,notes,mode,groupName}))notify('เบราว์เซอร์ไม่อนุญาตบันทึกความคืบหน้า')
 if(mode==='local'){let rows=db.get('ledger',[]),row=rows.find(r=>r[0]===id);if(row){row.splice(5,3,...counts(done));db.set('ledger',rows)}}
}
function eventLog(type){
 if(!visitor||zone<0)return;save()
 if(type==='ผ่านกิจกรรม'||(type==='เข้า'&&visitor.done.length>=2))askAfterPlay()
 if(mode==='local'&&type==='เข้า'){let a=db.get('entries',[0,0,0]);a[zone]++;db.set('entries',a)}
 if(mode!=='cloud')return
 outbox.push({op:'event',id:visitor.id,token:visitor.token,event:uid(),zone:zone+1,type,done:visitor.done.slice()})
 db.set('pending',outbox);flush()
}
async function flush(){
 if(sending||!outbox.length)return;sending=true
 try{while(outbox.length){
  try{await api(outbox[0])}
  catch(e){
   // An outdated web app may reject ratings. Keep the ballot and allow notes and visits to sync.
   if(['rate','checkout'].includes(outbox[0].op)&&outbox.some(q=>!['rate','checkout'].includes(q.op))){
    outbox.push(outbox.shift());db.set('pending',outbox);continue
   }
   throw e
  }
  outbox.shift();db.set('pending',outbox);ratingStatus()
 }}
 catch(e){notify(e.message+' • รอส่งความคืบหน้าอีกครั้ง')}finally{sending=false;statusLine();noteStatus();ratingStatus();syncExitLabel()}
}
addEventListener('online',flush);setInterval(flush,45000)
addEventListener('pagehide',()=>{if(SETTINGS.sheetsURL)for(let q of outbox.filter(q=>q.op==='checkout').slice(-3))navigator.sendBeacon?.(SETTINGS.sheetsURL,JSON.stringify(q));let rating=outbox.filter(q=>q.op==='rate').pop();if(rating&&SETTINGS.sheetsURL)navigator.sendBeacon?.(SETTINGS.sheetsURL,JSON.stringify(rating));if(mode==='cloud'&&visitor){let n=outbox.filter(q=>q.op==='note'&&q.id===visitor.id).pop();if(n)navigator.sendBeacon?.(SETTINGS.sheetsURL,JSON.stringify(n))}if(zone>=0&&mode==='cloud'){eventLog('ออก');if(navigator.sendBeacon)navigator.sendBeacon(SETTINGS.sheetsURL,JSON.stringify(outbox.at(-1)))}leaveRoom()})
async function checkin(form,guest=false){
 let f=Object.fromEntries(new FormData(form)),button=form.querySelector('button.main')
 let general=f.general==='yes',org=general?'—':String(f.org||'').trim(),name=String(f.name||'').trim(),kind=general?'บุคคลทั่วไป':'องค์กร'
 if(!guest&&(!name||!org))return notify('กรอกชื่อผู้ใช้และองค์กร หรือติ๊กบุคคลทั่วไป')
 let v={id:form.dataset.id||uid(),token:form.dataset.token||uid(),color:'0x198e88',nick:guest?'ผู้ชม '+Math.floor(Math.random()*900+100):name.slice(0,22),done:[],flags:{},notes:''}
 form.dataset.id=v.id;form.dataset.token=v.token
 let m=guest?'guest':SETTINGS.sheetsURL?'cloud':'local'
 if(m==='cloud'){form.querySelectorAll('button').forEach(b=>b.disabled=true);button.textContent='กำลังตรวจสอบการลงทะเบียน…'
 try{await api({op:'join',id:v.id,token:v.token,name,org,general})}catch(e){button.textContent='ลงทะเบียนและแต่งตัว';form.querySelectorAll('button').forEach(b=>b.disabled=false);$('#regError').textContent=e.message;return}}
 if(m==='local'){let rows=db.get('ledger',[]);rows.push([v.id,new Date().toLocaleString('th-TH'),name,org,kind,0,0,0]);if(!db.set('ledger',rows))return notify('บันทึกในเครื่องไม่ได้ ใช้โหมดแขกได้ค่ะ')}
 mode=m;visitor=v;save();wardrobe()
}
function admin(){
 openBox('ผู้ดูแลพิพิธภัณฑ์','<form id="login">'+(SETTINGS.sheetsURL?'':'<p class="muted">โหมดทดลอง • เฉพาะผู้ลงทะเบียนทดสอบในเบราว์เซอร์นี้</p>')+'<label>ชื่อผู้ใช้<input name="user" autocomplete="username" autocapitalize="none" spellcheck="false" required></label><label>รหัสผ่าน<input name="pass" type="password" autocomplete="current-password" required></label><button class="main" type="submit">เข้าสู่ระบบ</button></form>')
 let login=$('#login')
 login.onsubmit=async e=>{
  e.preventDefault()
  let {user,pass}=Object.fromEntries(new FormData(login))
  try{
   let rows,metrics
   if(SETTINGS.sheetsURL){
    let result=await api({op:'list',user,pass})
    rows=result.rows;metrics=result.metrics
   }else{
    if(user!=='admin'||pass!=='admin')throw Error('ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง')
    rows=db.get('ledger',[]).slice().reverse();metrics=localMetrics()
   }
   if($('#login')===login)dashboard(rows,metrics)
  }catch(err){if($('#login')===login)notify(err.message)}
 }
}
function dashboard(rows,metrics){
 let headers=['เวลาเข้า','ชื่อผู้ใช้','องค์กร','ประเภท','โซน 1','โซน 2','โซน 3'],visible=[]
 openBox('ทะเบียนผู้เข้าชม',btn('ดูสถิติและความพึงพอใจ','','main','id="viewStats"')+btn('สรุปความรู้ท้ายโซน','','exitLink','id="reviewExits"')+'<p>'+ (SETTINGS.sheetsURL?'ข้อมูลจาก Google Sheets':'ข้อมูลทดลองในเครื่องนี้')+' • '+rows.length+' รายการ • ทำครบ 12 ภารกิจหลัก '+rows.filter(r=>+r[5]+ +r[6]+ +(r[7]||0)===12).length+' รายการ</p><input id="filter" placeholder="ค้นหาชื่อ องค์กร หรือประเภท"><div class="scroll"><table><thead><tr>'+headers.map(h=>'<th>'+h+'</th>').join('')+'</tr></thead><tbody id="rows"></tbody></table></div><div class="row">'+btn('ดาวน์โหลด CSV','exportRows()')+btn('ออกจากระบบ','closeBox()')+'</div>',true)
 $('#reviewExits').onclick=()=>exitPanel(rows,metrics)
 $('#viewStats').onclick=()=>statsPanel(rows,metrics)
 function filter(){visible=rows.filter(r=>r.slice(1,5).join(' ').toLowerCase().includes($('#filter').value.toLowerCase())).map(r=>[...r.slice(1,4),['องค์กร','บุคคลทั่วไป'].includes(r[4])?r[4]:'เดิม',...r.slice(5,7),r[7]||0]);$('#rows').innerHTML=visible.map(r=>'<tr>'+r.map(c=>'<td>'+esc(c)+'</td>').join('')+'</tr>').join('')||'<tr><td colspan="7">ยังไม่มีรายการ</td></tr>'}
 $('#filter').oninput=filter;filter();window.exportRows=()=>{let csv=[headers,...visible].map(r=>r.map(x=>'"'+String(x).replace(/^([\s]*[=+@-])/,"'$1").replaceAll('"','""')+'"').join(',')).join('\r\n');let u=URL.createObjectURL(new Blob(['\ufeff'+csv],{type:'text/csv;charset=utf-8'}));download(u,'visitors.csv');setTimeout(()=>URL.revokeObjectURL(u),1000)}
}
let socket=null,peers={},blocked=new Set(),room='',seat=-1,shared={},myId='',invitation=null
function send(msg){if(socket?.readyState===1)socket.send(JSON.stringify(msg))}
function syncState(){if(world)send({op:'move',zone,x:world.x,z:world.z,angle:world.town||world.boutique?PI-world.dir:world.angle,wave:performance.now()<(world.wave||0),running:movingFast(world),sitting:!!world.sitting})}
setInterval(syncState,200)
function leaveRoom(){messages=[];unread=0;refreshHUD();let old=socket;socket=null;old?.close();peers={};room='';seat=-1;shared={};myId='';invitation=null;statusLine()}
function joinRoom(code){
 if(!/^[A-Za-z0-9]{5,12}$/.test(code))return notify('ใช้ตัวอักษรอังกฤษหรือตัวเลข 5–12 ตัว')
 if(!/^wss:\/\//.test(SETTINGS.roomURL)&&!/^ws:\/\/(localhost|127\.0\.0\.1):/.test(SETTINGS.roomURL))return notify('ยังไม่ได้เชื่อมเซิร์ฟเวอร์กลุ่ม')
 leaveRoom();let ws=socket=new WebSocket(SETTINGS.roomURL)
 ws.onopen=()=>send({op:'join',room:code.toUpperCase(),nick:visitor.nick,color:Number(visitor.color),look:outfit(visitor.look),zone})
 ws.onmessage=e=>{if(ws!==socket)return;let m=JSON.parse(e.data)
 if(m.op==='state'){
 let changed=room!==m.room||JSON.stringify(Object.keys(peers))!==JSON.stringify(Object.keys(m.peers))
 let seatsChanged=seat!==m.seat||JSON.stringify(shared.seats)!==JSON.stringify(m.shared.seats)
 myId=m.id;room=m.room;peers=m.peers;shared=m.shared;seat=m.seat;if(changed){statusLine();if($('#groupList'))groupBox()}
 if(seatsChanged&&$('#seats'))updateSeats()}
 if(['busy','permit','lay','point'].includes(m.op))P.packet(m)
 if(m.op==='chat')incoming(m);if(m.op==='notice')notify(m.text)
 if(m.op==='invite'&&!blocked.has(m.from)){invitation=m.clip;notify('เพื่อนชวนชม '+clips[m.clip][0]+' • เปิดที่เมนูกลุ่ม');if($('#groupList'))groupBox()}
 if(m.op==='action'&&!blocked.has(m.from))receiveAction(m)
 if(m.op==='play'){for(let k of Object.keys(m.tracks))if(blocked.has(shared.seats?.[k]))delete m.tracks[k];groupPlayback(m)}
 }
 ws.onclose=()=>{if(socket===ws){leaveRoom();notify('ขาดการเชื่อมต่อ • เล่นต่อคนเดียวได้')}}
}
function groupBox(){
 let list=Object.entries(peers).map(([id,p])=>'<div class="row">'+esc(p.nick)+' • '+(p.zone===-2?'ร้านค้าเรือนพิกุล':p.zone<0?'เมืองจารึกรัก':'โซน '+(p.zone+1))+btn(blocked.has(id)?'เลิกบล็อก':'บล็อก','blockUser(\''+id+'\')','sm')+btn('รายงาน','reportUser(\''+id+'\')','sm')+'</div>').join('')
 openBox('เพื่อนร่วมเรือน','<div id="groupList">'+(room?'<p>ห้อง '+esc(room)+' • ใช้รหัสเดียวกันเพื่อเข้าร่วม</p>'+btn('แชทห้องนี้','talkRoom()','main')+btn('โบกมือทักทาย','wave()')+btn('ออกจากกลุ่ม','leaveRoom();groupBox()')+list+(invitation!=null?btn('ชม '+clips[invitation][0],'watch('+invitation+')'):''):SETTINGS.roomURL?'<p>ให้เพื่อนใช้รหัสกลุ่มเดียวกัน แสดงเฉพาะชื่อเล่น '+esc(visitor.nick)+'</p><input id="roomCode" maxlength="12" placeholder="รหัสกลุ่ม 5–12 ตัว">'+btn('สร้างหรือเข้ากลุ่ม','joinRoom($(\'#roomCode\').value.trim())','main'):'เล่นคนเดียวได้ครบทั้งสามเรือน • ยังไม่ได้ตั้งค่าเซิร์ฟเวอร์สำหรับชมพร้อมเพื่อน')+'</div>')
}
function blockUser(id){blocked.has(id)?blocked.delete(id):blocked.add(id);groupBox()}
function reportUser(id){blocked.add(id);send({op:'report',id});groupBox()}
function wave(){if(world)world.wave=performance.now()+2500;syncState();closeBox()}
