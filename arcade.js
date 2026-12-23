// Each glowing tile is the next strike. Free mode waits for the player's hand.
let arc=null,arcMode=false
function arcOff(){if(!arc)return;clearTimeout(arc.timer);arc=null}
function rehearse(){
 arcMode=true
 display(6,'<div id="seats"></div><div class="rhythm"><div id="track"><canvas id="model" class="scene" aria-label="เล่นเครื่องดนตรีโดยกดการ์ดบนภาพ"></canvas><div id="cards"></div></div><section><div class="eyebrow">วงดนตรี • '+band[practice]+'</div><h3 id="cue">กดการ์ดสีทองบนเครื่องดนตรี</h3><div id="progress8"></div><p id="pulse" aria-live="polite">การ์ด 1 ใบ คือ 1 จังหวะ ลองคลิกใบแรกได้เลย</p><div id="arcMenu"></div>'+row(btn('เล่นช้า ๆ','arcBegin(false)','sm')+btn('เล่นตามจังหวะ','arcBegin(true)','sm'))+btn(room?'ซ้อมร่วมกับเพื่อน':'แต่งจังหวะเอง','advancedRehearse()','plain')+'</section></div><small>เล่นได้ด้วยเมาส์หรือปุ่มบนการ์ด • ลากฉากเพื่อหมุน • เสียงจำลองเพื่อฝึกจังหวะ</small>')
 updateSeats();arcBegin(false);showModel('band',practice,'','#model',arcHit);arcLayout()
}
function arcBegin(fast){
 stopBeats();pattern={};lesson.played=false
 arc={fast,index:0,result:[],letters:practice<2?'ASDF':'FJ',seq:[[0,1,2,3,2,1,2,0],[3,2,1,0,1,2,1,3],[0,1,0,1,1,0,1,0],[0,1,0,1,0,1,0,1]][practice]}
 $('#cards').innerHTML=[...arc.letters].map((key,j)=>btn('<em></em><b>'+key+'</b><small></small>','arcHit('+j+')','beatCard','id="note'+j+'" aria-label="ตี '+key+'"')).join('')
 $('#arcMenu').innerHTML=fast?btn('พักแล้วฝึกทีละใบ','arcBegin(false)','sm'):''
 arcNext();arcLayout()
}
function arcLayout(view=preview){
 if(!arc)return
 let pts=Array.from(arc.letters,()=>[])
 if(view){view.s.updateMatrixWorld(true);let camera=view.camera
 if(camera){camera.updateMatrixWorld();view.p.traverse(o=>{let pad=o.userData.pad;if(pts[pad])pts[pad].push(o.getWorldPosition(new T.Vector3()).project(camera))})}}
 let placed=[]
 pts.forEach((list,j)=>{
 let el=$('#note'+j);if(!el)return
 let pos=list.length?list[Math.floor(list.length/2)]:null
 let x=pos?50+50*pos.x:(j+.5)/pts.length*100,y=pos?50-50*pos.y:50
 let width=$('#model').clientWidth,height=$('#model').clientHeight
 let gap=width>460?68:46
 x=Math.max(10,Math.min(90,x));y=Math.max(16,Math.min(84,y))
 if(placed.some(([xx,yy])=>Math.abs(x-xx)*width<gap*100&&Math.abs(y-yy)*height<(gap+3)*100)){
 let alter=[y+100*(gap+4)/height,y-100*(gap+4)/height,16,84].find(v=>v>=15&&v<=85&&placed.every(([xx,yy])=>Math.abs(x-xx)*width>=gap*100||Math.abs(v-yy)*height>=(gap+3)*100))
 if(alter)y=alter;else x=(j+.5)*100/pts.length
 }
 placed.push([x,y]);el.style.left=x+'%';el.style.top=Math.min(84,Math.max(16,y))+'%'
 })
}
function arcNext(){
 if(!arc||act!==6)return
 let a=arc,n=a.index,cue=$('#cue'),pulse=$('#pulse')
 $('#progress8').innerHTML=Array.from({length:8},(_,k)=>'<i class="'+(k===n?'now':k>=n?'':a.result[k]?'yes':'no')+'">'+(k<n?a.result[k]?'✓':'·':k+1)+'</i>').join('')
 if(n===8){
 $('#cards').innerHTML='';let count=a.result.filter(Boolean).length;arc=null
 cue.textContent='เล่นได้ '+count+' จาก 8 จังหวะ'
 if(!count){pulse.textContent='ลองทีละใบก่อน เครื่องดนตรีจะรอจนกว่าจะกด';$('#arcMenu').innerHTML=btn('เริ่มใหม่','arcBegin(false)','main');return}
 lesson.played=true;lesson.tracks={[practice]:{...pattern}}
 pulse.textContent='ลองฟังทั้งวง แล้วตัดเสียงออกหนึ่งเครื่องเพื่อจบกิจกรรม'
 $('#arcMenu').innerHTML=row(btn('ฟังทั้งวง','playRound(-1,lesson.tracks)')+btn('ฟังเมื่อไม่มีฉิ่ง','compare(3)','main')+btn('ฟังเมื่อไม่มีระนาด','compare(0)'))+'<div id="beatInfo"></div>';return
 }
 let key=a.seq[n];cue.textContent='จังหวะ '+(n+1)+' / 8　กด '+a.letters[key]
 for(let j=0;j<a.letters.length;j++){let el=$('#note'+j);if(!el)continue
 el.className='beatCard'+(key===j?' goldBeat'+(a.fast&&!still?' timed':''):'')
 el.innerHTML='<em></em><b>'+a.letters[j]+'</b><small>'+(key===j?'กดเลย':'')+'</small>'}
 if(a.fast){pulse.textContent='กดก่อนวงแสงหายไป • '+a.result.filter(Boolean).length+' ครั้งที่ตรงจังหวะ'
 a.timer=setTimeout(()=>{if(arc!==a)return;penalty(false,6);a.result.push(false);a.index++;arcNext()},1050)}
 else pulse.textContent=n?'ตรงแล้ว! กดการ์ดสีทองใบถัดไปได้เลย':'การ์ด 1 ใบ คือ 1 จังหวะ คลิกใบสีทองเพื่อบรรเลง'
}
function arcHit(j){
 let a=arc;if(!a||act!==6)return
 j=Math.min(a.letters.length-1,j);hit(practice,j);animateStrike(j)
 if(a.seq[a.index]!==j){penalty(false,6);$('#pulse').textContent='ได้ยินเสียงแล้ว ลองกดใบสีทอง '+a.letters[a.seq[a.index]];return}
 clearTimeout(a.timer);pattern[a.index]=j;a.result.push(true);a.index++;arcNext()
}
function arcKey(k){let j=arc.letters.indexOf(k.replace('Key',''));if(j>=0)arcHit(j)}

