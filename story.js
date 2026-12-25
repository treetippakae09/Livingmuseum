// Original instrumental loop: wooden bars, sustained gong, flute and paired cymbals.
let musicLevel=Number(db.get('music',.5)),musicOn=db.get('musicOn',true),tune=null,speaking=false,story=null,sayTimeout,voiceQueue
const melody=[
[0,2,4,5,7,-1,5,4],[2,-1,4,2,0,-1,-1,2],[4,5,7,9,7,5,4,2],[4,-1,2,-1,0,-1,-1,-1],
[7,9,11,9,7,-1,5,4],[5,-1,7,5,4,2,4,5],[7,-1,4,5,4,2,0,2],[4,-1,2,-1,0,-1,-1,-1],
[4,5,7,-1,9,7,5,4],[2,4,2,0,2,-1,-1,0],[2,4,5,7,5,4,2,0],[2,-1,0,-1,2,-1,-1,-1],
[4,-1,7,9,11,9,7,5],[4,5,7,5,4,2,0,2],[4,2,0,2,4,-1,2,-1],[0,-1,-1,-1,-1,-1,-1,-1]]
function startTune(){
 if(muted||!window.AudioContext)return
 try{
 let a=audioCtx??=new AudioContext();if(a.state==='suspended')a.resume()
 if(tune)return mixTune()
 let bus=a.createGain(),echo=a.createDelay(),wet=a.createGain(),filter=a.createBiquadFilter()
 filter.type='lowpass';filter.frequency.value=5400;bus.gain.value=0;bus.connect(filter);filter.connect(a.destination);filter.connect(echo);echo.delayTime.value=.242;wet.gain.value=.138;echo.connect(wet);wet.connect(a.destination)
 tune={bus,n:0,time:a.currentTime+.06};mixTune();tickTune();setInterval(tickTune,90)
 }catch{}
}
function mixTune(){
 if(!tune)return
 let quiet=muted||!musicOn||document.hidden||zone===2&&modal.open||!!$('iframe')||[4,5,6,7].includes(act)&&modal.open
 let v=quiet?0:musicLevel*(speaking?.105:story?.24:modal.open?.28:zone>=0?.62:1)
 tune.bus.gain.setTargetAtTime(v,audioCtx.currentTime,.115)
}
function bgNote(t,hz,duration,level,wave='sine',lilt=false){
 let a=audioCtx,g=a.createGain(),o=a.createOscillator()
 o.type=wave;o.frequency.setValueAtTime(hz*(lilt?.982:1),t)
 if(lilt){o.frequency.linearRampToValueAtTime(hz,t+.086);for(let i=1;i<=7;i++)o.frequency.linearRampToValueAtTime(hz*(i%2?1.004:.996),t+.086+i*duration*.109)}
 g.gain.setValueAtTime(.00001,t);g.gain.linearRampToValueAtTime(level,t+(lilt?.085:.005))
 if(lilt)g.gain.setValueAtTime(level*.64,t+duration*.68)
 g.gain.exponentialRampToValueAtTime(.00001,t+duration);o.connect(g);g.connect(tune.bus);o.start(t);o.stop(t+duration+.02)
}
function tickTune(){
 if(!tune||audioCtx.state==='suspended')return
 mixTune();let a=audioCtx;if(tune.time<a.currentTime)tune.time=a.currentTime+.04
 while(tune.time<a.currentTime+.34){
 let n=tune.n++,t=tune.time,bar=Math.floor(n/8)%16,j=n%8,line=melody[bar],degree=line[j],base=313.4
 tune.time+=.2727
 if(muted||!musicOn||document.hidden||$('iframe')||modal.open&&act>=4)continue
 if(degree!==-1){
 let f=base*2**(degree/7)
 bgNote(t,f,.52,.088);bgNote(t,f*2.97,.21,.018);bgNote(t,f*5.38,.103,.009)
 if((bar%4===1||bar%4===3)&&j%2===0){for(let k=1;k<4;k++)bgNote(t+.063*k,f*(k%2?.5:1),.18,.034)}
 if(bar>=4&&bar<15&&j%2===0)bgNote(t+.022,f*.5,line[j+1]===-1?.78:.48,.048,'triangle',true)
 }
 if(j===0||j===4){let f=base/2*2**([0,0,2,0,4,2,4,0,2,0,2,2,4,2,0,0][bar]/7)
 bgNote(t,f,1.94,.082);bgNote(t,f*2.17,1.17,.018);bgNote(t,f*3.84,.57,.012)}
 if(j===2||j===6)for(let h of [1790,2875,3940,4765])bgNote(t,h,j===2?.84:.135,.0078)
 if(j===0||j===5)bgNote(t,86+(j?18:0),.24,.056)
 }
}
function toggleTune(){musicOn=!musicOn;db.set('musicOn',musicOn);startTune();mixTune();tools();notify(musicOn?'เปิดดนตรีไทยแล้ว':'ปิดดนตรีไทยแล้ว')}
function changeLevel(v){musicLevel=+v;db.set('music',musicLevel);mixTune()}
function clearVoice(){clearTimeout(sayTimeout);voiceQueue=null;speaking=false;mixTune()}
function narrator(line,slow=false){
 hush();if(!(story||zone===2&&P.active)||muted)return
 let synth=window.speechSynthesis,serial=reading
 function unavailable(){if(serial!==reading)return;clearVoice();if(zone===2){P.d.hide=false;P.render()}let note=$('#voiceHint');if(note)note.textContent='ยังไม่มีเสียงไทย • อ่านบทด้านล่าง หรือเปิดเสียงไทยในเครื่องแล้วกดฟังซ้ำ'}
 if(!synth||!window.SpeechSynthesisUtterance)return unavailable()
 let all=synth.getVoices(),thai=all.filter(v=>/^th([_-]|$)/i.test(v.lang))
 if(all.length&&!thai.length)return unavailable()
 let voice=thaiVoice(zone,thai)
 let sentences=line.split(/[|]/).map(v=>v.trim()).filter(Boolean),i=0
 function next(){
 if(serial!==reading||!(story||zone===2&&P.active))return
 clearTimeout(sayTimeout);if(i>=sentences.length){clearVoice();return}
 let part=sentences[i++],spokenText=words.reduce((s,[term,phonetic])=>s.replaceAll(term,phonetic.replaceAll('-',' ')),part),u=voiceQueue=new SpeechSynthesisUtterance(spokenText)
 u.lang='th-TH';if(voice)u.voice=voice;u.rate=slow?.7:[.86,.91,.82][zone];u.pitch=[.77,.84,.72][zone];u.volume=voiceVol
 speaking=true;mixTune()
 u.onstart=()=>{if(serial!==reading)return;let t=$('#voiceHint');if(t)t.textContent='กำลังเล่าเรื่อง'}
 u.onend=()=>{if(serial!==reading)return;if(i===sentences.length&&$('#voiceHint'))$('#voiceHint').textContent='';next()}
 u.onerror=unavailable;sayTimeout=setTimeout(()=>{if(serial===reading&&speaking)unavailable()},Math.max(12500,part.length*300))
 try{synth.speak(u)}catch{unavailable()}
 }
 next()
}
function silenceStory(){hush();if($('#voiceHint'))$('#voiceHint').textContent=''}
function replayStory(slow=false){if(!story)return;if(muted){muted=false;tools();startTune()}narrator(story.speech,slow)}
function leaveStory(){
 if(!story)return
 story=null;$('#conversation').hidden=true;$('#conversation').innerHTML='';document.body.classList.remove('chatting');keys={};hush()
 if(world&&!world.town&&!world.paper){world.actor.visible=false;world.objects[4].visible=true;world.camera.fov=63;world.camera.updateProjectionMatrix();world.goal=null}
 if(act===0)act=-1;mixTune()
}
function chat(title,line,actions,station,speech=line,topic='',step=''){
 if(modal.open)closeBox();hush();keys={};if(world)world.goal=null
 story={title,line,speech,station};document.body.classList.add('chatting')
 const bar=$('#conversation');bar.hidden=false
 bar.innerHTML='<div class="chatTop"><span class="speaker">'+(zone?'คุณตาตะโพน':'คุณตาอิน')+'</span><small>'+esc(title)+'</small><b>'+step+'</b><span class="spacer"></span>'+btn(icon('sound')+' ฟังซ้ำ','replayStory()','sm')+btn('ช้า','replayStory(true)','sm')+btn('หยุด','silenceStory()','sm')+btn('×','leaveStory()','circle','aria-label="กลับไปเดิน"')+'</div>'+(topic?'<div class="topic">'+topic+'</div>':'')+'<p>'+esc(line).replaceAll('|',' ').replaceAll('\n','<br>')+'</p><div class="chatActions">'+actions+'</div><small id="voiceHint"></small>'
 if(!world)bar.insertAdjacentHTML('afterbegin','<div class="paperPair">'+paperDoll(zone?[1,4,0,2,1,0,1,0,0]:oldLook)+paperDoll(outfit(visitor.look))+'</div>')
 bar.scrollTop=0;narrator(speech)
}
const oldLook=[1,0,6,0,6,0,2,2,0]
function welcome(){welcomeTour()}
const teaching=[
 '',
 'ลองนึกว่าหลานมองลงมาจากยอดเขาพระสุเมรุ ตามคติไตรภูมิ ทิวเขาเจ็ดวงล้อมภูเขาลูกนี้ไว้ | สวรรค์ชั้นไหนอยู่บนยอดเขา ลองหมุนแบบจำลองแล้วหาวิมานพระอินทร์ดู',
 'ผู้ที่นับถือศาสนา เราเรียกว่า ศาสนิกชน | ส่วนในหลวงรัชกาลที่เก้า ทรงอุปถัมภ์ศาสนาต่าง ๆ ที่ประชาชนนับถือ ลองเปิดหน้าต่างดูพระราชกรณียกิจสักบานสิ',
 'จำคำว่า จัน ที่ตาถามได้ไหม | ดอกไม้จันทน์ได้ชื่อจากไม้หอม ส่วนดวงจันทร์อยู่บนฟ้า มาช่วยตาพับกลีบ แล้วเลือกตัวสะกดให้ตรงกับความหมายกัน',
 'ถ้าหลานเห็นลูกไม้เรียงกันเหนือราง นั่นคือระนาดเอก ส่วนลูกโลหะที่ล้อมผู้ตีเป็นวงคือฆ้องวงใหญ่ | ส่วนตะโพนใช้มือทั้งสองข้างตี ลองสำรวจแล้วหาที่ให้ตาในวงที่มีปี่ใน',
 'เสียงประโคมย่ำยามช่วยให้เจ้าพนักงานรู้เวลาปฏิบัติหน้าที่ | ในช่วงร้อยวันที่หนังสือเล่าถึง รอบแรกเริ่มหกโมงเช้า แล้วเว้นทีละสามชั่วโมง ลองหมุนเข็มดูว่ารอบต่อไปเมื่อไหร่',
 'เล่นดนตรีเป็นวง เราต้องฟังเพื่อนด้วยนะ | เห็นการ์ดบนเครื่องดนตรีไหม กดการ์ดที่สว่างทีละใบ แล้วลองฟังอีกครั้งเมื่อตัดเสียงฉิ่งออก',
 'เสียงกรับใช้ให้สัญญาณในริ้วขบวน ส่วนเสียงวงบัวลอยมาจากศาลาลูกขุนรอบพระเมรุมาศทั้งสี่ทิศ | ลองหาต้นเสียง แล้วไปดูว่าหนังใหญ่และหุ่นกระบอกอยู่เวทีไหน'
]
function bookIntro(){
 let page='หลานลองฟังสองประโยคนี้นะ | ในหลวงรัชกาลที่เก้าเสด็จสวรรคต | สมเด็จพระสังฆราชสิ้นพระชนม์ | ทั้งสองคำหมายถึงการเสียชีวิตเหมือนกัน แต่เราเลือกใช้ตามพระอิสริยยศ'
 chat('หนึ่งความหมาย หลายถ้อยคำ',page,btn('ลากคำกับคุณตา','activity(0)','main')+btn('แล้วหม่อมเจ้าล่ะ','otherWords()'),0,page)
}
function otherWords(){
 let page='ถ้ากล่าวถึงหม่อมเจ้า ใช้คำว่า สิ้นชีพิตักษัย | ส่วนสมเด็จเจ้าฟ้าที่ได้รับการเฉลิมพระยศพิเศษตามตัวอย่างในสมุดนี้ ใช้คำว่า ทิวงคต | เราต้องดูพระยศของแต่ละพระองค์ด้วยนะ'
 chat('อีกสองคำในสมุด',page,btn('พร้อมแล้ว ลองตอบ','activity(0)','main')+btn('ฟังหน้าแรกอีกครั้ง','bookIntro()'),0,page)
}
function visitStation(i){
 leaveStory();if(i===0)return visitor.flags.wordMatches?.length&&!visitor.done.includes(0)?activity(0):bookIntro()
 chat(stations[i],teaching[i],btn(['','สำรวจแบบจำลอง','เปิดหน้าต่าง','พับกลีบดอกไม้','สำรวจเครื่องดนตรี','หมุนนาฬิกา','นั่งซ้อม','สำรวจท้องสนามหลวง'][i],'startTask('+i+')','main')+btn('ไว้ก่อน เดินต่อ','leaveStory()'),i%4)
}
function startTask(i){leaveStory();activity(i)}
function poseForStory(w,t){
 let {camera,actor,player,objects}=w,st=story.station
 let [x,z]=w.targets[st],dir=st===4?0:Math.atan2(w.x-x,w.z-z),cs=Math.cos(dir),sn=Math.sin(dir)
 let portrait=camera.aspect<.88,aspect=Math.min(1,camera.aspect),spacing=portrait?.71:1.08,at=st===4?0:(zone&&st===2?1.88:1.25)
 let cx=x+at*sn,cz=z+at*cs
 function place(o,offset,fwd){o.position.set(cx+offset*cs+fwd*sn,.058,cz-offset*sn+fwd*cs)}
 objects[4].visible=false;w.movingShadow.visible=false;actor.visible=player.visible=true
 place(actor,-spacing,.06);place(player,spacing,.27);actor.rotation.y=dir+.49;player.rotation.y=dir-.81
 if(zone){actor.scale.setScalar(.88);actor.rotation.y=dir+.27;actor.rotation.z=still||!speaking?0:.065*Math.sin(t*.013);actor.position.y=.24+(still?0:.072*Math.sin(t*.005)+(speaking?.06*Math.abs(Math.sin(t*.017)):0))}
 else actor.pose(t,0,st===4&&!speaking,speaking)
 player.pose(t,0,false)
 camera.fov=49;camera.updateProjectionMatrix()
 let distance=Math.max(4.56,2.95/Math.max(.28,aspect)),right=portrait?0:.07
 camera.position.set(cx+sn*distance+right*cs,2.21,cz+cs*distance-right*sn)
 camera.lookAt(cx,portrait?.04:.79,cz)
 camera.updateMatrixWorld();playerTag(w);w.r.render(w.s,camera)
}
const contexts=['พระมหากษัตริย์','สมเด็จเจ้าฟ้าที่ได้รับการเฉลิมพระยศพิเศษในตัวอย่างนี้','สมเด็จพระสังฆราช','หม่อมเจ้า']
const replies=[
 'เมื่อกล่าวถึงพระมหากษัตริย์ ใช้คำว่า “สวรรคต” เช่น ในหลวงรัชกาลที่ ๙ เสด็จสวรรคต',
 'ในกรณีสมเด็จเจ้าฟ้าที่ทรงได้รับการเฉลิมพระยศพิเศษตามตัวอย่างนี้ เราใช้คำว่า “ทิวงคต”',
 'สำหรับสมเด็จพระสังฆราช เราใช้คำว่า “สิ้นพระชนม์” ส่วนคำอื่นต้องดูพระยศของผู้ที่เรากล่าวถึง',
 'เมื่อกล่าวถึงหม่อมเจ้า ใช้คำว่า “สิ้นชีพิตักษัย” สังเกตคำลงท้ายว่า ตัก ไส'
]
const wordOrder=[0,2,3,1]
function wordGame(){
 act=0;let correct=wordOrder.find(i=>!lesson.match.includes(i));lesson.target=correct
 if(correct===undefined)return endWords()
 let n=lesson.match.length
 let line=n===0?'ถ้ากล่าวถึงพระมหากษัตริย์ หลานจะใช้คำไหน':'คราวนี้ ถ้ากล่าวถึง'+contexts[correct]+' หลานจะเลือกคำไหน'
 chat('หนึ่งความหมาย หลายถ้อยคำ',line,btn('ลากจับคู่คำ','Mat.word()','main')+btn('ขอคำใบ้','wordHint()','hint'),0,line,'','ข้อ '+(n+1)+'/4')
 Mat.word()
}
function wordHint(){Mat.close();penalty(true,0);
 let k=lesson.target;let h=['ลองนึกถึงวลี เสด็จสู่สวรรคาลัย มองหาคำที่ขึ้นต้นว่า สะ หวัน','คำนี้เริ่มด้วยเสียง ทิ และจบด้วยเสียง คด','มองหาคำที่ลงท้ายด้วย พระชนม์ ออกเสียงว่า พระ ชน','คำนี้ยาวห้าพยางค์ ลงท้ายด้วยเสียง ตัก ไส'][k]
 chat('คำใบ้จากสมุด',h,btn('กลับไปลองตอบ','wordGame()','main'),0,h,contexts[k])
}
function matchWord(i,k,remote=false){Mat.close();
 if(k!==lesson.target||k===undefined||lesson.match.includes(k))return
 if(i!==k){penalty(false,0);let reason='คำว่า '+words[i][0]+' ใช้กับ'+contexts[i]+' ในแบบฝึกนี้ | แต่ตากำลังถามถึง'+contexts[k]+' ลองอีกครั้งนะ'
 return chat('ลองฟังความต่าง',reason,btn('ลองตอบอีกครั้ง','wordGame()','main')+btn('ขอคำใบ้','wordHint()'),0,reason)}
 lesson.match.push(k);if(!remote)tableAction('word',k);visitor.flags.wordMatches=lesson.match.slice();save()
 if(lesson.match.length===4&&!visitor.done.includes(0)){win(0);visitor.done.push(0);eventLog('ผ่านกิจกรรม');refreshHUD();statusLine()}
 let read=words[k][1].replaceAll('-',' ')
 chat('คุณตาพาอ่าน','ถูกแล้วหลาน '+replies[k],btn(lesson.match.length===4?'สรุปกับคุณตา':'ถามข้อต่อไป','wordGame()','main')+btn('ฟังคำอ่านช้า ๆ','readOne('+k+')')+btn('ถามความหมายเพิ่ม','wordMore('+k+')'),0,'ถูกแล้วหลาน | '+read+' | '+replies[k],words[k][0]+'　<small>'+words[k][1]+'</small>',lesson.match.length+'/4')
}
function readOne(k){narrator(words[k][1].replaceAll('-',' | '),true)}
function wordMore(k){chat('เปิดสมุดกับคุณตา',words[k][3],btn('ฟังตัวอย่าง','exampleLine('+k+')')+btn('ถามต่อ','wordGame()','main'),0,words[k][3],words[k][0])}
function exampleLine(k){chat('ตัวอย่างการใช้',words[k][4],btn('ถามต่อ','wordGame()','main'),0,words[k][4],words[k][0])}
function endWords(){
 if(!visitor.done.includes(0)){win(0);visitor.done.push(0);eventLog('ผ่านกิจกรรม');refreshHUD();statusLine()}
 visitor.flags.wordMatches=[];save()
 let all=counts(visitor.done)[0]===4
 chat(all?(needsExit()?'ครบ 4 จุดแล้ว • เช็กเอาต์สรุปความรู้':'ได้รับตราเรียงร้อยถ้อยภาษา'):'จับคู่ครบทั้งสี่คำแล้ว','เก่งมากหลาน เห็นไหมว่าก่อนเลือกคำ เราต้องดูก่อนว่ากำลังกล่าวถึงใคร | ทีนี้ลองถามตาว่า สวรรคาลัย แปลว่าอะไร',btn('ถามเรื่องสวรรคาลัย','windowWord()')+(needsExit()?exitLink(zone):btn(all?'เปิดสมุดเดินทาง':'ไปจุดถัดไป',all?'journal()':'nextPoint()','main'))+btn('เดินชมต่อ','leaveStory()'),0)
}
function windowWord(){chat('สวรรคาลัย','ในวลี เสด็จสู่สวรรคาลัย คำว่า อาลัย ในที่นี้หมายถึงที่อยู่ รวมกันจึงสื่อถึงที่อยู่ในสวรรค์ | ถ้าอยากรู้ว่าสวรรค์ในคติไตรภูมิเป็นอย่างไร ไปที่โต๊ะจำลองกันเถอะ',btn('ไปโต๊ะจำลอง','focusAt(1)','main')+btn('เดินชมเอง','leaveStory()'),0,undefined,'สวรรค์ + อาลัย')}
function storyKeys(e){
 if(!story)return false
 let choices=$('#conversation').querySelectorAll('.chatActions button')
 if(e.code==='Escape'){leaveStory();return true}
 if(e.repeat)return true
 if(isActionKey(e)||e.code==='Space'&&!e.target.matches('button')){e.preventDefault();choices[0]?.click()}
 if(/^Digit[1-4]$/.test(e.code))choices[Number(e.code.slice(-1))-1]?.click()
 if(e.code==='KeyR')replayStory()
 return true
}
document.addEventListener('visibilitychange',()=>{if(document.hidden)hush();mixTune()})

