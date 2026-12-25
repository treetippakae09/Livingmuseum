const $=s=>document.querySelector(s),modal=$('#modal'),stage=$('#stage'),hud=$('#hud'),msg=$('#msg')
const esc=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'","&#39;")
const icons={map:'M2 5l7-3 6 3 7-3v17l-7 3-6-3-7 3z M9 2v17m6-14v17',book:'M12 6Q8 2 2 4v15q6-2 10 2 4-4 10-2V4q-6-2-10 2v15',bag:'M6 9V7a6 6 0 1 1 12 0v2M4 8h16l2 13H2zM9 12h6',sound:'M3 9h4l5-5v16l-5-5H3z M16 8q4 4 0 8m3-11q7 7 0 14',mute:'M3 9h4l5-5v16l-5-5H3z M16 9l6 6m-6 0 6-6',lock:'M5 10h14v11H5z M8 10V6a4 4 0 0 1 8 0v4m-4 4v3',wand:'M3 21 15 9M12 12l-2-2-8 9 2 2 8-9M17 1q0 6 6 6-6 0-6 6 0-6-6-6 6 0 6-6M6 3v5M3.5 5.5h5M18 16v6m-3-3h6',arrow:'M3 12h18m-7-7 7 7-7 7',home:'M2 11 12 2l10 9M5 9v12h14V9M10 21v-7h4v7',group:'M10 4a4 4 0 1 1-.01 0M2 21a8 8 0 0 1 16 0M16 4a4 4 0 0 1 0 8m2 2q4 1 4 7',camera:'M2 7h5l2-3h6l2 3h5v13H2z M16 13a4 4 0 1 1-8 0 4 4 0 0 1 8 0',settings:'M3 6h8m4 0h6M3 12h2m4 0h12M3 18h11m4 0h3 M15 6a2 2 0 1 1-4 0 2 2 0 1 1 4 0M9 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0M18 18a2 2 0 1 1-4 0 2 2 0 1 1 4 0',mouse:'M5 9a7 7 0 0 1 14 0v6a7 7 0 0 1-14 0z M12 6v4'}
const icon=i=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+icons[i]+'"/></svg>'
const btn=(label,fn,cls='',attr='')=>'<button type="button" class="'+cls+'" onclick="'+esc(fn)+'" '+attr+'>'+label+'</button>',plot='<canvas id="model" class="scene" aria-label="โมเดลสามมิติ"></canvas><small>ลากเพื่อหมุน • เลื่อนล้อเมาส์เพื่อซูม</small>',rule='<div class="rule">✦</div>',grid=(s,c='')=>'<div class="grid '+c+'">'+s+'</div>',row=s=>'<div class="row">'+s+'</div>',info=s=>'<div class="info">'+s+'</div>',drawer=(t,s)=>'<details><summary>'+t+'</summary>'+s+'</details>'
let muted=false,audioCtx=null,timer,act=-1,reading=0,guide=false,fxVolume=.55,voiceVol=.9,practiceVol=.7
function notify(s){(modal.open?modal:document.body).append(msg);msg.textContent=s;clearTimeout(timer);timer=setTimeout(()=>msg.textContent='',4400)}
function hush(){clearVoice();reading++;window.speechSynthesis?.cancel();if($('.caption'))$('.caption').innerHTML=''}
function say(s,slow=false){
 hush();if(muted)return notify('ปิดเสียงอยู่ • เปิดเสียงในเมนูตั้งค่า')
 let synth=window.speechSynthesis,voice=synth?.getVoices().find(v=>v.lang.startsWith('th')),a=String(s).split('-'),i=0,seq=reading
 if(!synth||(!voice&&synth.getVoices().length))return notify('เครื่องนี้ไม่มีเสียงไทย • อ่านคำบรรยายแทนได้')
 function next(){if(seq!==reading||i>=a.length)return;let speech=new SpeechSynthesisUtterance(a[i]);speech.lang='th-TH';if(voice)speech.voice=voice;speech.volume=voiceVol;speech.rate=slow?.65:.89
 if($('.caption'))$('.caption').innerHTML=a.map((v,j)=>j===i?'<mark>'+esc(v)+'</mark>':esc(v)).join(' • ')+' '+btn('หยุด','hush()','sm')
 speech.onend=()=>{i++;next()};speech.onerror=e=>{if(seq===reading)notify('ฟังไม่ได้ในขณะนี้ • อ่านคำบรรยายหรือลองอีกครั้ง')};synth.speak(speech)}
 next()
}
const listen=(s,t='ฟัง',slow=false)=>btn(icon('sound')+' '+t,'say('+JSON.stringify(s)+','+slow+')','sm')
function tone(hz,dur=.24,gain=.1,type='sine',pr=false){
 if(muted||!window.AudioContext||$('iframe'))return;let a=audioCtx??=new AudioContext();if(a.state==='suspended')a.resume()
 let o=a.createOscillator(),g=a.createGain();o.type=type;o.frequency.value=hz;g.gain.setValueAtTime(.001,a.currentTime);g.gain.linearRampToValueAtTime(.001+gain*(pr?practiceVol:fxVolume),a.currentTime+.007);g.gain.exponentialRampToValueAtTime(.0001,a.currentTime+dur);o.connect(g);g.connect(a.destination);o.start();o.stop(a.currentTime+dur)
}
function soundToggle(){muted=!muted;if(muted){hush();audioCtx?.suspend()}else {startTune();tone(660);if(story)replayStory();else if(zone===2&&P.active)P.replay()}mixTune();tools();if(zone===2)P.render()}
function tools(){let tool=(i,t,f)=>btn(icon(i),f,'','aria-label="'+t+'" title="'+t+'"')
 $('#tools').innerHTML=tool(muted?'mute':'sound',muted?'เปิดเสียง':'ปิดเสียง','soundToggle()')+tool('settings','ตั้งค่า','settings()')+btn(musicOn?'♫':'♫ ×','toggleTune()','musicBtn','aria-label="ดนตรีไทย" title="เปิดหรือปิดดนตรีไทย"')+(zone===-1&&!world&&!fitting?btn(icon('lock')+' ผู้ดูแล','admin()','admin'):'')}
function settings(){
 openBox('ตั้งค่าการเข้าชม',row(btn(muted?'เปิดเสียง':'ปิดเสียง','soundToggle();settings()')+btn(still?'เปิดการเคลื่อนไหว':'ลดการเคลื่อนไหว','motion();settings()')+btn('ขนาดตัวอักษร','document.body.classList.toggle("large")'))+row(btn(musicOn?'ปิดดนตรีไทย':'เปิดดนตรีไทย','toggleTune();settings()'))+'<label>ดนตรีพื้นหลัง<input type="range" min="0" max="1" step=".05" value="'+musicLevel+'" oninput="changeLevel(this.value)"></label>'+[['เสียงอ่าน','voiceVol',voiceVol],['เสียงซ้อม','practiceVol',practiceVol],['เสียงประกอบ','fxVolume',fxVolume]].map(([n,k,v])=>'<label>'+n+'<input type="range" min="0" max="1" step=".1" value="'+v+'" oninput="'+k+'=+this.value"></label>').join('')+'<p>คุณภาพกราฟิก</p>'+row(['ต่ำ','กลาง','สูง'].map((v,i)=>btn(v,'setQuality('+i+')',quality===i?'on':'')).join(''))+voiceMenu()+drawer('คู่มือแป้นพิมพ์',help())+drawer('แหล่งที่มาและสิทธิ์','หนังสือชุด จารึกรัก จำหลักลาย • <a href="https://online.fliphtml5.com/gvcah/xzja/" target="_blank" rel="noopener">เล่ม ๑</a> และ <a href="https://online.fliphtml5.com/gvcah/iwag/" target="_blank" rel="noopener">เล่ม ๒</a> • <a href="https://online.fliphtml5.com/gvcah/wvzq/#p=10" target="_blank" rel="noopener">วิเศษสุดเครื่องกระดาษ</a><p>ฉากและโมเดลสร้างใหม่ด้วย Three.js (MIT) • ภาพประกอบสร้างด้วย AI • เสียงอ่านสังเคราะห์จากเครื่อง รอตรวจโดยผู้เชี่ยวชาญ • เสียงฝึกสังเคราะห์เพื่อสาธิตจังหวะ • วิดีโอเป็นของช่องที่ระบุ</p>'))
}
function setQuality(i){quality=i;if(world?.boutique&&world.flat)return settings();if(world?.paper||world?.boutique){world.r.setPixelRatio(Math.min(devicePixelRatio,[.8,1.35,2][i]));world.size()}else if(world?.town){let {x,z}=world;lobby();if(world)Object.assign(world,{x,z})}else if(world){let {x,z,angle}=world;setupWorld();if(world)Object.assign(world,{x,z,angle})}settings()}
function motion(){still=!still;document.body.classList.toggle('still',still)}
function cleanup(){if(Mat.opened)Mat.close();leaveStory();keys={};if(world)world.goal=null;hush();dropPreview();stopBeats();if(act===6&&room)send({op:'release'});act=-1;document.body.append(msg);msg.textContent='';window.exportRows=null;modal.innerHTML=''}
function closeBox(){entrance=-1;cleanup();modal.close();mixTune();if(zone>=0)statusLine();else if(visitor&&$('#lobbyMode'))$('#lobbyMode').textContent=modeText()}
function openBox(title,html,wide=false,which=-1){
 let keep=which===6&&act===6;if(keep)act=-1;cleanup();act=which;modal.className=wide?'wide':'';modal.innerHTML=btn('×','closeBox()','circle close','aria-label="ปิด"')+'<h2>'+title+'</h2>'+html+'<div class="caption" aria-live="polite"></div>';if(!modal.open)modal.showModal();modal.scrollTop=0;(modal.querySelector('button.main')||modal.querySelector('.close'))?.focus?.({preventScroll:true});mixTune()
}
modal.oncancel=e=>{e.preventDefault();closeBox()}
function help(){return '<p>W A S D หรือปุ่มลูกศรเพื่อเดิน • คลิกพื้นเพื่อเดินไปยังจุดนั้น • ลากเมาส์มองรอบตัว • คลิกป้ายหรือกด Enter หรือ Space bar ใกล้คนหรือวัตถุ • V เปลี่ยนมุมกล้อง • M แผนที่ • P สมุด • B กระเป๋า • C ถ่ายภาพ • X นั่งหรือลุก • Shift วิ่ง • Esc ปิดหน้าต่าง • ขณะคุยกด R ฟังซ้ำ แตะพื้นบนมือถือเพื่อเดิน • ในโต๊ะลงมือทำ คลิกจุดเรืองแสงเพื่อตัด พับ หรือวางชิ้นงาน</p>'}
function start(){
 still=!!matchMedia('(prefers-reduced-motion: reduce)').matches;document.body.classList.toggle('still',still);window.speechSynthesis?.getVoices()
 $('#sparkles').innerHTML=Array.from({length:54},()=>'<i style="top:'+Math.random()*98+'%;left:'+Math.random()*99+'%;animation-delay:-'+Math.random()*6+'s"></i>').join('')
 outbox=db.get('pending',[]);flush();home()
}
function home(){if(exitGuard(home,'กลับหน้าหนังสือ'))return;clearTimeout(pulseTimer);clearTimeout(followUpTimer);if(autoBallot)dismissSurvey();stopFitting();leaveStory();
 if(zone>=0)eventLog('ออก');zone=-1;leaveRoom();destroyWorld();closeBox();hud.innerHTML='';tools()
 coverPage()
}
function resumeVisit(){startTune();visitor=db.get('active');if(!visitor)return home();mode=visitor.mode;lobby()}
function cast(){startTune();let m=$('#magic');if(!m.hidden)return;m.hidden=false;m.innerHTML='<div class="wand">✦</div>'+Array.from({length:84},(_,i)=>'<i style="--x:'+Math.cos(i*2.4)*(10+Math.random()*60)+'vw;--y:'+Math.sin(i*2.4)*(10+Math.random()*60)+'vh;font-size:'+(16+Math.random()*36)+'px;animation-delay:'+(Math.random()*.48+.36)+'s">✦</i>').join('')
 if(!still)[523,784,1046,1318,1568].forEach((v,i)=>setTimeout(()=>tone(v,.7,.082),130*i));setTimeout(register,still?0:1400);setTimeout(()=>m.hidden=true,still?0:1880)}
function generalVisitor(on){let org=$('#orgInput');org.disabled=on;org.required=!on;org.placeholder=on?'บุคคลทั่วไป':'หน่วยงานหรือโรงเรียน'}
function register(){
 stage.innerHTML='<div class="center"><form id="reg" class="panel"><div class="eyebrow">สมุดเยี่ยม</div><h2>ลงทะเบียนเข้าชม</h2><small>'+(SETTINGS.sheetsURL?'เก็บชื่อ องค์กรหรือประเภทผู้ชม ความคืบหน้า คำตอบเช็กเอาต์ และสรุปความรู้ในชีตของครู ใช้ชื่อเล่นสำหรับแสดงในเกมและแชท':'โหมดทดลอง • บันทึกในเบราว์เซอร์นี้เท่านั้น')+'</small><label>ชื่อผู้ใช้<input name="name" required maxlength="22" autocomplete="off" placeholder="ชื่อเล่นที่ผู้เล่นอื่นเห็น"></label><label>องค์กร<input id="orgInput" name="org" required maxlength="120" placeholder="หน่วยงานหรือโรงเรียน"></label><label class="general"><input type="checkbox" name="general" value="yes" onchange="generalVisitor(this.checked)">บุคคลทั่วไป <small>ไม่ต้องระบุองค์กร</small></label><p id="regError" class="bad"></p><button class="main">ลงทะเบียนและแต่งตัว '+icon('arrow')+'</button><br>'+btn('เข้าชมแบบแขก ไม่ลงทะเบียน','checkin($("#reg"),true)','plain')+'<br>'+btn('กลับหน้าหนังสือ','home()','sm')+'</form></div>'
 $('#reg').onsubmit=e=>{e.preventDefault();checkin(e.target)}
}
function modeText(){return (room?'ห้อง '+room+' • '+(Object.keys(peers).length+1)+' คน':'โหมดเดี่ยว')+' · '+(mode==='cloud'?(outbox.length?'รอส่ง '+outbox.length+' รายการ':'เชื่อมชีตแล้ว'):mode==='local'?'ทดลองในเครื่อง':'แขก')}
function endVisit(){if(exitGuard(endVisit,'สิ้นสุดการชม'))return;if(zone>=0)eventLog('ออก');zone=-1;db.set('active',null);visitor=null;home()}
const connections=[1,2,null]
function onward(i){if(exitGuard(()=>onward(i),i===1?'ไปโซน 3':'กลับเมือง'))return;let next=connections[i];if(next==null)return lobby();enter(next)}
function portalLink(){return zone===1?btn('โซน 3 • วิเศษสุดเครื่องกระดาษ','onward(1)','main'):btn('ไปอีกเรือน','enter('+(1-zone)+')')}
function beginZone(i){if(i===2)return P.enter();stopFitting();leaveStory();camStyle=1;startTune();
 if(zone>=0)eventLog('ออก');destroyWorld();zone=i;closeBox();guide=false;tools();stage.innerHTML='<canvas id="walk" class="walk"></canvas><section id="fallback" class="center" hidden><div class="panel"><h2>'+zones[i]+'</h2><p>เครื่องนี้แสดง WebGL 2 ไม่ได้ เลือกกิจกรรมด้านล่างแทนการเดินได้</p>'+links()+'</div></section>'
 hud.innerHTML='<div class="glass status"><strong>'+rooms[i]+'</strong><small id="progress"></small></div>'+spots[i].map((v,j)=>btn(j===4?(zone?'คุณตาตะโพน':'คุณตาอิน'):'', 'focusAt('+j+')','label','id="tag'+j+'" hidden')).join('')+'<div class="glass mini">'+spots[i].map(([x,z],j)=>btn(j===4?'✦':j+1,'focusAt('+j+')','','style="left:'+(50+x*4.1)+'%;top:'+(50+z*3.71)+'%"')).join('')+'<i id="dot">▲</i></div><div class="arrowpad"><span></span>'+['↑','','←','↓','→'].map((v,j)=>v?btn(v,'','','onpointerdown="keys.Key'+'W ASD'[j]+'=1" onpointerup="keys={}" onpointerleave="keys={}"'):'<span></span>').join('')+'</div><div class="dock glass">'+[['map','แผนที่','mapBox()'],['book','สมุด','journal()'],['bag','กระเป๋า','bag()'],['group','กลุ่ม','groupBox()'],['camera','มุมมอง','viewMode()'],['home','กลับเมือง','lobby()']].map(([ic,t,f])=>btn(icon(ic)+t,f)).join('')+'</div>'
 installHUD();setupWorld();statusLine();eventLog('เข้า');welcome()
}
function statusLine(){if(zone===2)return;if(world?.town&&$('#lobbyMode'))$('#lobbyMode').textContent=modeText();if(!$('#progress')||zone<0||!visitor)return;$('#progress').textContent=counts(visitor.done)[zone]+'/4 • '+modeText()+(guide?' • เปิดตัวช่วย':'')
 for(let i=0;i<4;i++){let k=zone*4+i;$('#tag'+i).innerHTML='<b>'+(visitor.done.includes(k)?'✓':i+1)+'</b> '+stations[k]}}
function links(){return grid(stations.slice(zone*4,zone*4+4).map((s,i)=>btn((visitor.done.includes(zone*4+i)?'✓ ':i+1+' • ')+s,'focusAt('+i+')')).join(''))}
function nextPoint(){if(guide&&zone>=0&&zone<2)return guideNext();if(needsExit())return showExit(zone);for(let j=0;j<4;j++)if(!visitor.done.includes(zone*4+j))return focusAt(j);journal()}
function mapBox(){openBox(rooms[zone],routeMap()+'<small>▲ คุณอยู่ที่นี่　✦ คุณตา　✓ ผ่านแล้ว</small>'+links()+row(btn('ภารกิจ','missionBoard()')+portalLink())+drawer('วิธีเดินชม',help()))}
function viewMode(){camStyle=camStyle===1?2:1;notify(['สายตาผู้ชม','ติดตามตัวละคร','กล้องนิ่ง • ใช้ป้ายเพื่อเยี่ยมชม'][camStyle])}
function download(url,n){let a=document.createElement('a');a.href=url;a.download=n;a.click()}
function photo(){if(world){world.r.render(world.s,world.camera);download(world.el.toDataURL(),'journey.png')}}
function passport(){let s=counts(visitor.done)
 openBox('สมุดเดินทาง',(visitor.flags.folds?.memory?info('ความทรงจำจากเรือนช่าง • '+esc(visitor.flags.folds.memory)):'')+grid(zones.map((n,i)=>'<div class="tile centered"><span class="stamp">'+(s[i]===4&&hasExit(i)?(i===2?paperSeal():i?'◉':'✿')+'<br>'+n:s[i]+' / 4')+'</span><p>'+rooms[i]+'</p>'+exitLink(i)+btn('เยี่ยมชม','enter('+i+')','sm')+'</div>').join(''))+row(rateButton()+btn('สมุดภาพ','Mat.album()')+btn('สมุดคำศัพท์','glossary()')+btn('รวมสื่อจากหนังสือ','mediaList()')+btn('กระเป๋า','bag()'))+(visitor.flags.note?info(esc(visitor.flags.note)):'')+row(btn('เปิดหน้าบันทึก','journal()','main'))+(s[0]+s[1]+s[2]===12&&[0,1,2].every(hasExit)?row(btn('พิมพ์เกียรติบัตรการเข้าชม','certificate()','main')):''))}
function certificate(){if(![0,1,2].every(hasExit))return passport();let paper=$('#paper')||document.createElement('div');paper.id='paper';paper.innerHTML='<h2>จารึกรัก จำหลักลาย</h2><p>เกียรติบัตรการเข้าชมพิพิธภัณฑ์เสมือนจริง</p><h1>'+esc(visitor.nick)+'</h1><p>ได้ร่วมกิจกรรมครบทั้ง ๑๒ จุด และสรุปความรู้ครบ ๓ โซน</p><h3>'+zones.join(' • ')+'</h3><p>'+new Date().toLocaleDateString('th-TH',{dateStyle:'long'})+'</p>';document.body.append(paper);closeBox();window.print();paper.remove()}
function bag(){let has=visitor.done.includes(3);openBox('กระเป๋าของฉัน',(visitor.flags.folds?.book?info(visitor.flags.folds.rack?'สมุดโน้ตเพลง • คืนให้เปียโนแล้ว':'สมุดโน้ตเพลง • รอวางที่ศาลาเริง'):'')+(has?plot+info('ดอกไม้จันทน์ ๑ ดอก • '+(visitor.flags.placed?'วางไว้ในพื้นที่รำลึกแล้ว':'เก็บไว้เพื่อรำลึก'))+(visitor.flags.placed?'':btn('วางดอกไม้เพื่อรำลึก','visitor.flags.placed=true;save();bag()')):'เมื่อประดิษฐ์ดอกไม้จันทน์เสร็จ ดอกไม้จะเก็บไว้ที่นี่'+row(btn('ไปโต๊ะประดิษฐ์','if(zone!==0)enter(0);focusAt(3)'))));if(has)showModel('flower')}
function glossary(){openBox('สมุดถ้อยคำของฉัน',btn('กลับสมุดเดินทาง','journal()')+'<p class="muted">เสียงสังเคราะห์จากเครื่อง • คำอ่านที่ยังไม่ตรวจควรฟังประกอบข้อความ</p>'+words.concat(extra,heavens.map(h=>[h[0],'',h[1]]),faith.map(h=>[h[0],'',h[1]])).map(([w,r,d])=>drawer(w,(r?'<b>'+r+'</b> ':'')+listen(r||w)+listen(r||w,'ช้า',true)+'<p>'+d+'</p>')).join(''))}
let tabKey=false
addEventListener('pointerdown',()=>tabKey=false,true)
function controlMuseum(e){
 if(autoBallot)return
 if(e.code==='Tab')tabKey=true
 if(e.target.matches('input,textarea,select')||e.isComposing||e.ctrlKey||e.metaKey||e.altKey||e.defaultPrevented||Mat.opened)return
 if(modal.open){if(act===6&&!e.repeat)padKey(e.code);else if(isActionKey(e)&&!e.repeat&&!e.target.matches('button,a,summary')){e.preventDefault();modal.querySelector('button.main')?.click()}return}
 let use=isActionKey(e)
 if(use&&e.target.matches('button,a')&&(tabKey||!world&&!fitting||world?.trying||e.target.closest?.('#conversation,#foldTalk,#tools')))return
 if(use&&(world||story||zone>=0)){e.preventDefault();if(e.repeat)return}
 if(storyKeys(e))return
 if(world&&!world.trying&&!(world.paper&&P.active)&&e.code==='KeyX'){if(!e.repeat)toggleMotion(true);return}
 if(!world&&fitting&&use&&!e.repeat){e.preventDefault();wear();return}
 if(use&&usePrompt())return
 if(zone===2){if(e.code.startsWith('Arrow'))e.preventDefault();keys[e.code]=1;P.key(e);return}
 if(zone<0&&!world?.town&&!world?.boutique)return
 let k=e.code;if(k.startsWith('Arrow'))e.preventDefault()
 if(world?.boutique){if(!world.trying)keys[k]=1;Boutique.key(e);return}
 keys[k]=1;if(e.repeat)return
 if(world?.town){
 if(use)return world.near===3?shop():world.near>=0?enter(world.near):world.scenic>=0?viewStop(world.scenic):townMap()
 let task={KeyM:townMap,KeyB:bag,KeyP:journal,KeyC:photo,Escape:townExit};task[k]?.();return}
 if(use)return world&&world.near>=0?focusAt(world.near):notify('เดินเข้าใกล้จุดกิจกรรม หรือกด M เพื่อเปิดแผนที่')
 ;({KeyM:mapBox,KeyV:viewMode,KeyB:bag,KeyP:journal,KeyC:photo})[k]?.()
}
addEventListener('keydown',controlMuseum)
addEventListener('keyup',e=>delete keys[e.code]);addEventListener('blur',()=>keys={})
