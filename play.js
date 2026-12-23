// Shared hands-on table. Coordinates are in a fixed viewBox even after screen rotation.
const cuts={
 hand:'M22 48L9 27Q7 20 13 23L22 31V11Q25 5 29 12V25 7Q32 1 36 7V25 10Q40 5 42 11V26 16Q48 10 49 17V33L41 48Z',
 lotus:'M32 45Q14 34 32 5Q50 34 32 45M32 45Q9 48 6 17Q22 21 32 45M32 45Q54 48 58 17Q42 21 32 45',
 piano:'M9 40V23Q10 5 25 7Q40 13 55 8V40ZM13 42V47M51 42V47M10 28H54M18 28V39M26 28V39M34 28V39M42 28V39M49 28V39',
 book:'M4 10Q18 6 32 15Q46 6 60 10V43Q45 39 32 47Q18 39 4 43ZM32 15V47M11 19L24 23M11 26L24 30M41 33V20L53 16V29M38 33H41M50 29H53',
 roof:'M4 37L32 9L60 37L53 42L32 22L11 42Z',
 house:'M10 41V22L32 7L54 22V41H10M24 41V26H40V41M4 25L32 4L60 25',
 grass:'M31 45Q13 45 8 12Q31 20 31 45Q32 14 55 5Q56 38 31 45M31 45V5',
 fan:'M32 44L6 19Q31 -5 58 19ZM32 44L19 12M32 44V8M32 44L46 12',
 plane:'M5 24L60 5L40 46L28 32L21 44L20 29L60 5L28 32Z',
 lens:'M36 32L54 47L58 41L40 27M42 21A17 17 0 1 1 8 21A17 17 0 1 1 42 21M15 19Q16 11 24 11',
 cup:'M13 11H51L46 43H18ZM12 17H52M21 25L32 35L43 25',
 note:'M15 38Q3 41 8 46Q18 50 20 40V17L46 11V32Q34 32 37 39Q42 44 51 35V4L15 11Z',
 tile:'M7 5H57V45H7ZM14 12H50V38H14ZM25 25L32 18L39 25L32 32Z'
}
function cut(k){return '<svg viewBox="0 0 64 52" class="cut" aria-hidden="true"><path fill="'+({lotus:'#ef98a5',roof:'#d26745',grass:'#99bd62',hand:'#ffbd7e',book:'#fff9dd'}[k]||'#ffd278')+'" stroke="#733f2e" stroke-width="2.1" stroke-linejoin="round" stroke-linecap="round" d="'+(cuts[k]||cuts.tile)+'"/></svg>'}
const Mat={
 get el(){return $('#playmat')},get opened(){return this.el.open},
 close(){this.end();this.el.close();this.el.innerHTML='';this.task=null},
 end(){this.fly?.remove();this.fly=this.down=null},
 shell(title,text,body,tip){
 let el=this.el;keys={};this.end();this.tip=tip
 el.innerHTML='<div class="matHead"><small>✦　โต๊ะกิจกรรม　/　'+(zone<0?'บันทึกระหว่างทาง':'โซน '+(zone+1))+'</small>'+btn('×','Mat.close()','circle','aria-label="พักกิจกรรม"')+'</div><h2 id="matTitle">'+esc(title)+'</h2><p>'+esc(text)+'</p>'+body+'<div class="matFoot"><span id="matMsg" role="status"></span>'+(tip?btn('ขอคำใบ้','Mat.help()','sm'):'')+'</div>'
 el.oncancel=e=>{e.preventDefault();this.close()};el.onpointerdown=e=>this.start(e);el.onpointermove=e=>this.move(e);el.onpointerup=e=>this.up(e);el.onpointercancel=()=>this.end()
 el.onkeydown=e=>this.key(e)
 if(!el.open)el.showModal();el.scrollTop=0
 },
 msg(s){$('#matMsg').textContent=s},
 help(){penalty(true);this.msg(this.tip);if(zone===2||story)narrator(this.tip);else if(!muted)say(this.tip)},
 miss(t){tone(187,.26);if(penalty()>=2)this.help();else this.msg(t||'ยังไม่เข้าคู่กัน ลองสังเกตชิ้นงานอีกครั้ง')},
 drag(title,text,from,to,accept,tip,filled={},bad=''){
 this.task={from,to,accept,filled,bad};this.slot=-1
 let cell=a=>Array.isArray(a)?cut(a[1])+esc(a[0]):esc(a)
 let dest=to.map((v,i)=>'<div data-slot="'+i+'" class="dropCell '+(filled[i]!=null?'placed':'')+'">'+(filled[i]!=null?'✓ '+cell(from[filled[i]]):cell(v))+'</div>').join('')
 let tray=from.map((v,i)=>'<button type="button" data-piece="'+i+'" class="piece" '+(Object.values(filled).includes(i)?'disabled':'')+'>'+cell(v)+'</button>').join('')
 this.shell(title,text,'<div class="matGrid n'+to.length+'">'+dest+'</div><div class="matGrid tray n'+from.length+'">'+tray+'</div><small>ลากจากถาดขึ้นไปวาง • แป้นพิมพ์ใช้ Tab เลือกชิ้น ลูกศรเลือกที่วาง แล้วกด Enter</small>',tip)
 },
 key(e){
 if(!this.task?.from||!e.target.matches('[data-piece]'))return
 let n=this.task.to.length
 if(e.key.startsWith('Arrow')){e.preventDefault();this.slot=(this.slot<0?0:(this.slot+(/Left|Up/.test(e.key)?n-1:1))%n);this.light(this.slot)}
 if(e.key==='Enter'||e.key===' '){e.preventDefault();if(this.slot>=0)this.drop(+e.target.dataset.piece,this.slot);else this.msg('ใช้ปุ่มลูกศรเลือกตำแหน่งก่อน')}
 },
 light(j){this.el.querySelectorAll('[data-slot]').forEach((v,i)=>v.classList.toggle('over',i===j))},
 slotAt(e){return [...this.el.querySelectorAll('[data-slot]')].findIndex(v=>{let b=v.getBoundingClientRect();return e.clientX>=b.left&&e.clientX<=b.right&&e.clientY>=b.top&&e.clientY<=b.bottom})},
 start(e){
 if(this.down||e.button>0)return
 let a=e.target.closest('[data-piece],#inkArea');if(!a||a.disabled)return
 e.preventDefault();let i=a.dataset.piece;this.el.setPointerCapture(e.pointerId)
 this.down={x:e.clientX,y:e.clientY,id:e.pointerId,i,pts:[]}
 if(i!=null){let c=this.fly=a.cloneNode(true);c.className='flying';c.removeAttribute('data-piece');this.el.append(c);a.focus({preventScroll:true})}
 this.move(e)
 },
 move(e){let d=this.down;if(!d||d.id!==e.pointerId)return
 if(this.fly){this.fly.style.left=e.clientX+'px';this.fly.style.top=e.clientY+'px';this.light(this.slotAt(e));return}
 let b=$('#inkArea').getBoundingClientRect(),x=Math.round(600*(e.clientX-b.left)/b.width),y=Math.round(260*(e.clientY-b.top)/b.height)
 if(x>=0&&x<=600&&y>=0&&y<=260&&d.pts.length<480)d.pts.push([x,y])
 $('#wet').setAttribute('points',d.pts.join(' '))
 },
 up(e){let d=this.down;if(!d||d.id!==e.pointerId)return
 this.move(e);this.end()
 if(d.i!=null){let j=this.slotAt(e);this.light(-1);if(j<0||Math.hypot(e.clientX-d.x,e.clientY-d.y)<8)return this.msg('จับชิ้นงานค้างไว้แล้วลากขึ้นช่องเส้นประ');this.drop(+d.i,j)}
 else if(this.task.free){if(d.pts.length>1){this.lines.push([this.ink,d.pts]);if(this.lines.length>50)this.lines.shift();this.drawAgain()}}
 else this.stroke(d.pts)
 },
 drop(i,j){let a=this.task;if(!a?.from||!a.from[i]||!a.to[j]||Object.values(a.filled).includes(i))return
 if(a.filled[j]!=null)return this.msg('วางชิ้นนี้ไว้ถูกแล้ว ลองอีกช่องนะ')
 if(a.accept(i,j)===false)this.miss(typeof a.bad==='function'?a.bad(i,j):a.bad)
 else tone(740,.29)
 },
 strokes(){return this.lines.map(([c,p])=>'<polyline stroke="'+this.colors[c]+'" points="'+p.map(([x,y])=>(+x||0)+','+(+y||0)).join(' ')+'"/>').join('')},
 trace(title,tip,next,art=''){
 this.task={next};this.lines=[];this.ink=0;this.art=art;this.sheet(title,'ลากเส้นตามรอยประจากจุดสีเขียวไปถึงดาว',tip)
 },
 sheet(title,desc,tip){
 let free=this.task.free
 let paper='<svg viewBox="0 0 600 260" id="inkArea" role="img" aria-label="พื้นที่วาด" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="6">'+(free?'':this.art+'<path d="M68 130H532" stroke="#99683f" stroke-width="4" stroke-dasharray="9 12"/><circle cx="68" cy="130" r="15" fill="#22805c"/><text x="512" y="144" font-size="44" fill="#c56c20">★</text>')+this.strokes()+'<polyline id="wet" stroke="'+this.colors[this.ink]+'"/></svg>'
 this.shell(title,desc,paper+(free?row(this.colors.map((c,j)=>btn(j===this.ink?'✓':'','Mat.ink='+j+';Mat.drawAgain()','pen','aria-label="สีที่ '+(j+1)+'" style="background:'+c+'"')).join('')+btn('ย้อนเส้น','Mat.lines.pop();Mat.drawAgain()','sm')+btn('บันทึกภาพ','Mat.keep()','main')):''),tip)
 },
 stroke(pts){
 let ok=pts.length>1&&pts[0][0]<110&&pts[pts.length-1][0]>484&&pts.filter(([x,y])=>Math.abs(130-y)<42).length>=.82*pts.length
 if(ok){let f=this.task.next;this.close();tone(784);f()}else{this.miss('ค่อย ๆ ลากไปตามแนวเส้นประให้ถึงดาว');$('#wet').setAttribute('points','')}
 },
 colors:['#135a52','#ad4035','#d99223','#352445','#546ca2'],
 sketch(i){this.page=i;this.ink=0;this.lines=(visitor.flags.drawings?.[i]||[]).slice();this.task={free:true};this.drawAgain()},
 drawAgain(){this.sheet(detours[this.page][2],'วาดภาพหรือเขียนด้วยนิ้วหรือเมาส์ • เก็บ 50 เส้นล่าสุดในเครื่อง')},
 keep(){(visitor.flags.drawings??={})[this.page]=this.lines;save();this.close();this.album()},
 album(){openBox('สมุดภาพระหว่างทาง',grid(detours.map((a,i)=>{this.lines=visitor.flags.drawings?.[i]||[];return btn('<svg class="sketch" viewBox="0 0 600 260" fill="none" stroke-linecap="round" stroke-width="6">'+this.strokes()+'</svg>'+a[2],'Mat.sketch('+i+')','drawing')}).join(''))+btn('สมุดเดินทาง','journal()'),true)},
 one(name,from,to,good,go,tip,bad){
 this.drag(name,'ลากชิ้นที่เข้าคู่กันไปยังช่องเส้นประ',from,to,(i,j)=>{if(!good(i,j))return false;this.close();go(i,j)},tip,{},bad)
 },
 word(){
 let k=lesson.target,order=[2,0,1,3].map(i=>(i+lesson.match.length)%4)
 this.one('ถ้อยคำที่เหมาะสม • '+(lesson.match.length+1)+'/4',order.map(i=>words[i][0]),[contexts[k]],i=>order[i]===k,()=>matchWord(k,k),'คำนี้อ่านว่า '+words[k][1].replaceAll('-',' '),i=>'คำนี้ใช้กับ'+contexts[order[i]]+' ลองใหม่อีกครั้ง')
 },
 build(){let i=lesson.build,a=[2,0,3,1].filter(j=>j>=i);if(i>=4)return
 this.one('สร้างพระเมรุมาศ • '+(i+1)+'/4',a.map(j=>['ฐานชาลา','องค์ประธาน','อาคารรายรอบ','ภูมิทัศน์'][j]),[['ส่วนที่ '+(i+1),'house']],j=>a[j]===i,()=>place(i),parts[i])},
 flower(){let l=lesson,k=l.craft,go=()=>{l.craft++;tableAction('flower',l.craft);craft()}
 if(k===1)return this.trace('พับกลีบดอกไม้','ขีดตามแนวกลางกลีบจากซ้ายไปขวา',go,'<path d="M66 130Q280 -70 534 130Q280 330 66 130" fill="#fffdf3" stroke="#deb56e"/>')
 if(k<4)return this.one(['เลือกกลีบ','','จัดรอบเกสร','ยึดก้าน'][k],[[['กลีบไม้จันทน์','','กลีบที่พับ','ก้านดอก'][k],k===3?'grass':'lotus'],['กระดาษโน้ต','book']],[['ดอกไม้จันทน์','lotus']],i=>i===0,go,'ใช้ชิ้นส่วนของดอกไม้')
 if(!l.spell)return this.one('สะกดชื่อดอกไม้',['ทร์','ทน์'],['ดอกไม้จัน…'],i=>i===1,()=>{l.spell=true;craft()},'จันทน์มาจากชื่อไม้หอม')
 this.one('มอบดอกไม้แทนใจ',[['ดอกไม้จันทน์','lotus']],['ความเคารพและอาลัย','แสงจันทร์'],(i,j)=>j===0,()=>finish(3,'เก็บดอกไม้จันทน์ไว้ในกระเป๋า เพื่อแสดงความเคารพและอาลัย'),'นึกถึงการนำดอกไม้ไปใช้ในงานศพ')},
 sky(){this.one('ที่ประทับของพระอินทร์',heavens.map(h=>h[0]),[['ยอดเขาพระสุเมรุ','house']],i=>i===1,()=>{lesson.sky=true;skyLevel(1)},'ตามคติในหนังสือ ชั้นดาวดึงส์อยู่บนยอดเขาพระสุเมรุ')},
 faithTask(){this.one('องค์เอกอัครศาสนูปถัมภก',['ผู้ทรงอุปถัมภ์ศาสนา','ผู้นับถือศาสนา'],['องค์เอกอัครศาสนูปถัมภก'],i=>i===0,()=>finish(2,extra[7][2]),'ผู้นับถือศาสนาเรียกว่า ศาสนิกชน')},
 music(){let l=lesson
 if(!l.discovered)return this.one('ตามหาต้นเสียง',[0,1,4].map(i=>band[i]),[hints[l.challenge]],i=>i===l.challenge,()=>guessSound([0,1,4][l.challenge]),hints[l.challenge]+' • '+band[[0,1,4][l.challenge]])
 if(!l.picked)return this.one('พาคุณตากลับวง',['ตะโพน'],['ปี่พาทย์พิธี','ปี่พาทย์นางหงส์'],(i,j)=>j===0,()=>{l.picked=true;instruments()},'วงปี่พาทย์พิธีมีตะโพนกับปี่ใน')
 this.one('หาเสียงคู่ตะโพน',['ปี่ชวา','ปี่ใน'],['วงปี่พาทย์พิธี'],i=>i===1,()=>{visitor.flags.note='ปี่ในอยู่กับตะโพนในวงปี่พาทย์พิธี';finish(4,visitor.flags.note)},'ปี่ชวาอยู่ในวงนางหงส์')},
 clock(){if(!lesson.step)return this.one('จับคู่เวลา',['19.00 น.'],['ประโคมย่ำยาม','สวดพระอภิธรรม'],(i,j)=>j===1,()=>{lesson.step=1;clockGame()},'จาก 18 นาฬิกา รอบประโคมถัดไปคือ 21 นาฬิกา')
 let k=lesson.step===1?0:2;this.one('เรียงเสียงประโคม',ensembles,[k?'วงปิดท้าย':'วงเริ่มต้น'],i=>i===k,answerBand,'เริ่มด้วยแตรสังข์ ปิดด้วยปี่พาทย์นางหงส์')},
 stage(){let k=lesson.stage;this.one('จัดมหรสพลงเวที',[[['เงาหนังใหญ่','หุ่นกระบอก','เครื่องดนตรีสากล'][k],'note']],shows,(i,j)=>j===k,()=>stageChoice(k),'ลองดูเวทีที่ '+(k+1))},
 kong(){
 let d=P.d,kit=d.kit??={words:{},props:{}}
 if(!d.join&&d.pairs!==2){
 this.drag('สองคำ หนึ่งความหมาย • ๑/๓','กงเต๊ก มาจากสองคำ ลองลากแผ่นคำไปหาความหมาย',[['เต๊ก','tile'],['กง','tile']],[['การลงมือทำ','hand'],['บุญกุศล','lotus']],(i,j)=>{
 if(i===j)return false;kit.words[j]=i;d.pairs=Object.keys(kit.words).length;save();P.sync()
 this.kong();if(d.pairs===1){let text=i?'กง คือการกระทำ ทีนี้อีกแผ่นจะเข้าคู่กับอะไร':'เต๊ก สื่อถึงบุญกุศล แล้วการกระทำล่ะ';this.msg(text);narrator(text)}
 },'กงคู่กับมือที่กำลังทำงาน เต๊กคู่กับดอกบัวแทนบุญ',kit.words,i=>i?'กงหมายถึงการกระทำ ลองหาสัญลักษณ์มือ':'เต๊กสื่อถึงบุญกุศล ลองหาดอกบัว')
 return}
 if(!d.join){narrator('กงคือการกระทำ เต๊กสื่อถึงบุญกุศล ลากเส้นเชื่อมสองคำนี้ด้วยกันนะ')
 return this.trace('เชื่อมสองคำเป็น กงเต๊ก • ๒/๓','ลากจากซ้ายไปขวาให้ถึงดาว',()=>{d.join=true;save();P.sync();this.kong()},'<text x="120" y="99" font-size="45" fill="#854526">กง</text><text x="372" y="99" font-size="45" fill="#854526">เต๊ก</text>')}
 let line='คนทำพิธีนี้ตั้งใจทำบุญให้ผู้ล่วงลับ เป็นวิธีหนึ่งที่เขาแสดงความกตัญญู'
 if(!Object.keys(kit.props).length)narrator(line)
 this.drag('จัดกล่องเครื่องกระดาษ • ๓/๓',line+' • ลากของจำลองใส่กล่องตามรูปเงา',[['สมุดโน้ตเพลง','book'],['พระตำหนัก','house'],['เปียโนจิ๋ว','piano']],[['ช่องอาคาร','house'],['ช่องเครื่องดนตรี','piano'],['ช่องสมุด','book']],(i,j)=>{
 if([2,0,1][i]!==j)return false;kit.props[j]=i;save()
 if(Object.keys(kit.props).length!==3)return this.kong()
 this.close();d.returned=true;P.stampIt(0);P.pair()
 },'เรียงจากซ้ายเป็นพระตำหนัก เปียโน และสมุดโน้ต',kit.props,'รูปทรงยังไม่ตรงกับช่อง ลองลากไปอีกช่องนะ')
 },
 kind(){let list=P.actions||[];return ['fold','roof','tool0','dogs','rack','cat','opt0'].find(k=>list.some(a=>a[1]===k))},
 paper(){
 let k=this.kind(),go=x=>P.do(x),a=P.actions,tip=P.tip
 if(k==='fold')return this.trace('ขีดแนวพับผนัง • '+(P.d.wall+1)+'/2','ลากเส้นแนวนอนผ่านกลางแผ่น',()=>go('fold'))
 if(k==='roof')return this.one('มุงหลังคาพระตำหนัก',[['หลังคา','roof']],[['ผนังที่พับแล้ว','house']],()=>true,()=>go('roof'),'ลากหลังคาขึ้นไปประกบผนัง')
 if(k==='tool0')return this.one('เลือกของใช้ทรงงาน',a.map(v=>v[0]),['โต๊ะทรงงาน'],i=>i<3,i=>{P.autoDesk=true;go(a[i][1])},tip)
 if(k==='dogs'||k==='cat')return this.one(k==='dogs'?'มองหาหุ่นที่ปั้นจากดินญี่ปุ่น':'ตามหาคุณติโต',[['แว่นขยาย','lens']],a.filter(v=>v[1]!=='hint').map(v=>v[0].replace('ส่อง','')),(i,j)=>a[j][1]===k,()=>go(k),tip)
 if(k==='rack')return this.one('จัดศาลาเริง',[['สมุดโน้ตเพลง','book']],a.map(v=>v[0]),(i,j)=>j===2,()=>go('rack'),tip)
 if(k!=='opt0')return
 let j=P.index-3,[opts,good]=experiments[j],name=paperLabels[j+3]
 if(j===2||j===5)return this.trace(j===2?'วาดแนวฝายขวางทางน้ำ':'ขีดแนวปลูกหญ้าแฝกขวางทางน้ำ',tip,()=>go('opt'+good[0]),'<path fill="'+(j===2?'#8ac7cb':'#acbd7c')+'" d="M190 0H370L430 260H130Z"/><path stroke="#376d7b" d="M300 18V90M284 70L300 90L316 70M300 166V238M284 218L300 238L316 218"/>')
 if(j===0)return this.one(name,[['เครื่องบิน','plane']],opts,(i,n)=>n===1,()=>go('opt1'),tip)
 this.one(name,opts,[['','เพิ่มออกซิเจนในบ่อ','','แปลงเกษตรบนดอย','แปรรูปเป็นเชื้อเพลิง','','ปลูกแล้วลองหมุนเวลา'][j]],i=>good.includes(i),i=>go('opt'+i),tip)
 }
}


// The visit, purchases and marks all use the same saved player.
const stock=[
 ['ผ้าไหมมรกต',4,8,20,'#035546'],['โจงสีพลอยไพลิน',6,6,20,'#2d57b3'],['สไบสีบัวหลวง',4,9,30,'#bc4078'],
 ['ปิ่นพิกุลคู่',7,6,40,'#f9c34e'],['ร่มบัวชมพู',8,4,50,'#e67185'],['มงกุฎดาว',7,7,60,'#efa941']
]
dressOptions[4][1].push(stock[0][4],stock[2][4]);dressOptions[6][1].push(stock[1][4]);dressOptions[7][1].push(stock[3][0],stock[5][0]);dressOptions[8][1].push(stock[4][0])
function extras3D(a,head,prop){
 if(a[7]===6)for(let j of [-1,1]){let p=group(head,.305*j,.304,.135);p.rotation.x=1.24;bloom(p,.174,4,0xffda79);cyl(p,G,0,.02,0,.048,.084)}
 if(a[7]===7){cyl(head,G,0,.411,0,.316,.095,.326);around(8,(_,t)=>{let x=.29*Math.cos(t),z=.29*Math.sin(t);cyl(head,G,x,.521,z,.003,.182,.084,5);ball(head,R,x,.615,z,.028)})}
 if(a[8]===4){let p=group(prop);p.quaternion.setFromEuler(new T.Euler(.74,0,-.18)).invert().multiply(new T.Quaternion().setFromEuler(new T.Euler(-.08,0,.47)))
 cyl(p,D,0,.73,0,.017,1.86);cyl(p,0xe46a89,0,1.62,0,.044,.315,.728,12);cyl(p,G,0,1.47,0,.728,.034,.728,12);ball(p,G,0,1.83,0,.05)
 around(12,(i,t)=>{let rib=group(p);rib.rotation.y=t;cyl(rib,G,0,1.625,.366,.009,.785).rotation.x=-1.15;ball(rib,G,0,1.45,.721,.025)})}
}
function purse(){let f=visitor.flags;if(!f.bag){let wins={};for(let i of visitor.done)wins[i]=10;for(let j of f.folds?.done||[])wins[12+j]=5;f.bag={wins,coins:Object.values(wins).reduce((a,b)=>a+b,0),faults:{},owned:[]}}return f.bag}
function unlocked(i,j){let n=stock.findIndex(a=>a[1]===i&&a[2]===j);return n<0||purse().owned.includes(n)}
function missionId(){return zone===2?P.index<3?8+P.index:9+P.index:act}
function penalty(hint=false,k=missionId()){if(k<0||!visitor)return 0;let a=purse().faults;a[k]=Math.min(2,hint?2:(a[k]||0)+1);if(k>=12&&!visitor.done.includes(11))a[11]=Math.max(a[11]||0,a[k]);save();return a[k]}
function win(k){
 let p=purse();if(p.wins[k]!=null)return
 let level=p.faults[k]||0,amount=(k>=12?[15,10,5]:[30,20,10])[level]
 p.coins+=amount;p.wins[k]=amount;save();income(amount,k>=12?paperNames[k-12]:stations[k]);refreshHUD()
}
let sparkleQueue=[],showing=false
function income(n,label){
 sparkleQueue.push([n,label]);if(showing)return
 function pop(){if(!sparkleQueue.length){showing=false;return}
 showing=true;let [v,l]=sparkleQueue.shift(),el=document.createElement('div');el.className='income';el.setAttribute?.('role','status')
 el.innerHTML='<strong>✦ +'+v+' เบี้ย</strong><small>'+esc(l)+'</small>'+Array.from({length:10},(_,i)=>'<i style="--deg:'+36*i+'deg">✦</i>').join('')
 ;(Mat.opened?Mat.el:modal.open?modal:document.body).append(el)
 ;[523,659,784,1046].forEach((x,j)=>setTimeout(()=>tone(x,.51,.09),j*91))
 setTimeout(()=>{el.remove();pop()},2160)}
 setTimeout(pop,20)
}
const introText=[
 'เมื่อผู้คนร่วมอาลัยในหลวงรัชกาลที่เก้า ถ้อยคำและดอกไม้บอกความรู้สึกได้อย่างไร | ตาชวนทำสี่ภารกิจ เริ่มที่จับคู่คำ ต่อพระเมรุมาศ เปิดหน้าต่างศาสนา แล้วทำดอกไม้จันทน์',
 'ในงานพระราชพิธี เสียงกลองตะโพนและเครื่องดนตรีแต่ละชนิดทำหน้าที่ต่างกัน | สี่ภารกิจจะพาไปตามหาต้นเสียง หมุนนาฬิกาย่ำยาม เล่นดนตรี แล้วจัดเวทีมหรสพ',
 'อากงชวนทำสี่ภารกิจ เพื่อดูว่าเครื่องกระดาษเล่าเรื่องความกตัญญูและการทรงงานได้อย่างไร | มาต่อคำกงเต๊ก สร้างพระตำหนัก ตามหาสมุดโน้ต แล้วทดลองโครงการพระราชดำริกัน'
]
function balanceLine(){return 'มี '+purse().coins+' เบี้ย • ผ่านครั้งแรก 30 เบี้ย • ลองใหม่ 20 • ใช้คำใบ้ 10 • รับครั้งเดียวต่อภารกิจ'}
function welcomeTour(){
 guide=false;refreshHUD();let line=introText[zone]+' | เลือกเดินเองได้ทุกจุด หรือให้ตาช่วยบอกทางนะ'
 chat(zones[zone],line,btn('ให้คุณตาช่วยนำทาง','tourMode(true)','main')+btn('เดินสำรวจเอง','tourMode(false)')+btn('ดูภารกิจ','missionBoard()'),4,line,balanceLine())
}
function tourMode(on){guide=on;refreshHUD()
 if(zone===2)return on?P.intro():P.walk()
 if(!zone){leaveStory();if(on)missionBoard();return}
 chat('เสียงแรกในเรือนดนตรี','ตาชื่อคุณตาตะโพน มีหน้ากลองสองด้าน ใช้สองมือตีสอดรับกัน | ตาช่วยกำกับจังหวะหน้าทับ ส่วนระนาดกับฆ้องเล่าเสียงทำนอง ลองไปฟังทีละชิ้นกันไหม',btn('ลองเล่นเครื่องดนตรี','focusAt(0)','main')+btn('เลือกภารกิจ','missionBoard()')+btn('เดินเอง','leaveStory()'),4)
}
function installHUD(){
 let talk=document.createElement('button');talk.id='nearTalk';talk.hidden=true;talk.onclick=usePrompt;hud.append(talk)
 guide=false;purse()
 let row=document.createElement('div');row.id='questRail';hud.append(row)
 let tag=document.createElement('span');tag.id='myNick';tag.textContent=visitor.nick;tag.hidden=true;hud.append(tag)
 if(zone===2){let pad=document.createElement('div');pad.className='arrowpad';pad.id='foldPad';pad.innerHTML='<span></span>'+['W','', 'A','S','D'].map((k,i)=>k?btn('↑ ←↓→'[i],'','','onpointerdown="keys.Key'+k+'=1" onpointerup="keys={}" onpointercancel="keys={}" onpointerleave="keys={}"'):'<span></span>').join('');hud.append(pad)}
 refreshHUD()
}
function refreshHUD(){
 let r=$('#questRail');if(!r||!visitor)return
 let rest=[0,1,2,3].filter(i=>!visitor.done.includes(i+4*zone))
 r.innerHTML=btn('◈ '+purse().coins+' เบี้ย',zone<0?'toShop()':'missionBoard()','wallet')+(zone>=0?btn('ภารกิจ '+(4-rest.length)+'/4','missionBoard()','sm'):'')+btn('แชท'+(unread?' • '+unread:''),'talkRoom()','sm')+(zone===-1?rateButton():'')+(zone===2?btn('กระดานโครงการ','projectBoard()','sm'):'')+(guide&&zone>=0&&rest.length?btn('↗ '+(rest[0]+1)+' • '+stations[4*zone+rest[0]]+'　'+directionTo(rest[0]),'missionBoard()','guideTip'):'')
}
function directionTo(j){if(zone===2)return ['ที่โต๊ะอากง','ขวาของโต๊ะ','ผ่านประตูเล็ก','สุดทางกระดาษ'][j]
 let [x,z]=spots[zone][j];return (x<0?'ฝั่งซ้าย':x>0?'ฝั่งขวา':'ตรงกลาง')+(z<0?'ด้านใน':'ใกล้ทางเข้า')}
function missionBoard(){let done=visitor.done,idx=[0,1,2,3].find(i=>!done.includes(zone*4+i))
 openBox('ภารกิจ • '+rooms[zone],info(balanceLine())+'<p>'+(idx==null?'ผ่านครบแล้ว ลองทบทวนได้เสมอ':'แนะนำให้ไป '+directionTo(idx)+' • '+stations[zone*4+idx]+' หรือเลือกข้ามไปทำงานอื่นได้')+'</p><div class="questList">'+[0,1,2,3].map(i=>{let n=zone*4+i;return btn('<b>'+(done.includes(n)?'✓':i+1)+'</b><span>'+stations[n]+'<small>'+directionTo(i)+'</small></span><strong>'+(done.includes(n)?'+'+purse().wins[n]:'10–30')+' เบี้ย</strong>','visitMission('+i+')',i===idx?'on':'')}).join('')+'</div>'+row(btn(guide?'ปิดตัวช่วย':'เปิดตัวช่วยนำทาง','guide=!guide;refreshHUD();missionBoard()')+btn('เดินต่อ','closeBox()','main')+btn('สมุด','journal()')+btn('ไปที่ร้านค้า','toShop()')))}
function visitMission(i){closeBox();if(zone===2)return i===3?projectBoard():P.go(i);focusAt(i)}
function projectBoard(){
 let d=P.d
 openBox('กระดานพระราชกรณียกิจ',info('จากของใช้ส่วนพระองค์ ช่างยังจำลองการทรงงานเพื่อให้เห็นว่าสิ่งใดเปลี่ยนชีวิตผู้คน')+'<p>ทดลอง 2 โครงการเพื่อผ่านภารกิจที่ 4 • ทุกโครงการมีเบี้ยเพิ่ม 5–15 เบี้ย • ผ่านแล้ว '+d.done.length+'/7</p><div class="projects">'+paperNames.map((n,i)=>btn(cut(['plane','fan','house','grass','cup','grass','grass'][i])+'<span>'+n+'<small>'+paperLabels[i+3]+'</small></span><b>'+(d.done.includes(i)?'✓ +'+purse().wins[12+i]:'เริ่ม')+'</b>','P.go('+(i+3)+')')).join('')+'</div>'+row(btn('ย้อนดูภารกิจ','missionBoard()')+btn('กลับโต๊ะอากง','P.go(0)')+(d.done.length>=2?btn('พับเก็บและทบทวน','closeBox();P.open(3+P.d.done[0]);P.apply("more")','main'):'')),true)
}
function playerTag(w){
 let tag=$('#myNick');if(!tag||!w?.player)return
 let v=w.player.getWorldPosition(new T.Vector3());v.y+=2.26;v.project(w.camera)
 tag.hidden=!w.player.visible||v.z>1||v.z<0||Math.abs(v.x)>1||v.y< -1
 tag.style.left=(v.x+1)*50+'%';tag.style.top=Math.max(30,(1-v.y)*.5*innerHeight-4)+'px'
}
function toShop(){if(world?.boutique)return Boutique.tryOn(0);if(modal.open)closeBox();if(!world?.town)lobby();if(!world?.town)return shop();walkTo(3)}
function trade(i,op){
 let w=world;if(!w?.boutique||!w.trying||i!==w.selection||!stock[i]||!['buy','sell','wear'].includes(op)||w.original)return
 let p=purse(),[name,k,v,c]=stock[i],owned=p.owned.includes(i)
 if(op==='buy'){if(owned||p.coins<c)return;p.coins-=c;p.owned.push(i)}
 else if(!owned)return
 let look=outfit(visitor.look)
 if(op==='sell'){p.owned=p.owned.filter(j=>j!==i);p.coins+=c/2;if(look[k]===v)look[k]=defaultLook[k]}
 else look=dressed(i)
 visitor.look=look;visitor.color=String(paint(look,4));save();send({op:'look',look});tone(880)
 Boutique.switchLook(w,look);Boutique.panel((op==='sell'?'ขายคืนแล้ว • ได้รับ '+c/2+' เบี้ย':op==='buy'?'ซื้อและสวมแล้ว • '+name:'สวมแล้ว • '+name))
}
const locals=[[-3.8,4.2,'มะลิ','ชอบวาดรูปไหม ลองแวะท่าน้ำบัวหลวงแล้ววาดกลีบลงในสมุดภาพสิ',0],[4,-11.8,'พี่กล้า','ได้ยินเสียงฆ้องไหม เดินไปที่สวนฆ้องวง ลองแตะลูกฆ้องดูนะ',3],[-4.4,-24.7,'แก้ว','จากระเบียงจะเห็นยอดวังจำลอง ถัดจากสวนไปเป็นเรือนอากงแล้ว',5]]
function localTalk(i){keys={};let [x,z,n,text,d]=locals[i];openBox(n+' • ชาวเมืองจำลอง','<p>'+text+'</p>'+row(btn('ไป'+detours[d][2],'wanderTo('+d+')','main')+btn('ชวนเพื่อน','talkRoom()')+btn('ขอบใจนะ','closeBox()')))}
let messages=[],unread=0
function talkRoom(){
 if(!room)return groupBox()
 unread=0;refreshHUD()
 openBox('แชท • '+esc(room),'<small>เฉพาะคนในห้องนี้ • ใช้ชื่อเล่นและเลี่ยงข้อมูลส่วนตัว • แสดง 40 ข้อความล่าสุดระหว่างที่อยู่ในห้อง</small><div id="history" role="log"></div><form id="sendLine"><input autocomplete="off" maxlength="180" id="sayLine" placeholder="ชวนเพื่อนไปทำกิจกรรม" required><button class="main">ส่ง</button></form>'+row(zones.map((n,i)=>btn('ชวนโซน '+(i+1),'postLine("ไปที่'+n+'กันไหม",'+i+')','sm')).join('')+btn('สมาชิก / บล็อก','groupBox()','sm')))
 $('#sendLine').onsubmit=e=>{e.preventDefault();if(postLine($('#sayLine').value))$('#sayLine').value=''}
 chatLines()
}
function postLine(text,to=-1){if(!text.trim()||!room||socket?.readyState!==1)return false;send({op:'chat',text:text.trim().slice(0,180),to});return true}
function chatLines(){let el=$('#history');if(!el)return;el.innerHTML=messages.filter(a=>!blocked.has(a.from)).map(a=>'<p><b>'+esc(a.nick)+'</b>　'+esc(a.text)+(a.to>=0?btn('ไปโซน '+(a.to+1),'enter('+a.to+')','sm'):'')+'</p>').join('')||'ชวนเพื่อนคุยได้เลย';el.scrollTop=el.scrollHeight}
function incoming(m){if(blocked.has(m.from)||!room)return;messages.push(m);if(messages.length>40)messages.shift();if($('#history'))chatLines();else{unread++;refreshHUD()}}
function noteMode(){return mode==='cloud'?'บันทึกในเครื่องและส่งให้ครูทางชีตเมื่อมีเครือข่าย':'บันทึกในเครื่องเท่านั้น • ต้องเชื่อมชีตและลงทะเบียนเพื่อส่งให้ครู'}
function writeNote(s){
 visitor.notes=s.slice(0,1000);save();if(mode!=='cloud')return
 visitor.flags.rev=Math.max(Date.now(),(visitor.flags.rev||0)+1);save();let item={op:'note',rev:visitor.flags.rev,id:visitor.id,token:visitor.token,event:uid(),text:visitor.notes}
 let i=outbox.findIndex((q,j)=>q.op==='note'&&q.id===item.id&&(!sending||j>0))
 if(i<0)outbox.push(item);else outbox[i]=item
 db.set('pending',outbox);noteStatus();clearTimeout(writeNote.timer);writeNote.timer=setTimeout(flush,950)
}
function noteStatus(){let n=$('#noteStatus');if(n&&visitor)n.textContent=mode==='cloud'?(outbox.some(q=>q.op==='note'&&q.id===visitor.id)?'รอส่งไปยังชีต':'ไม่มีบันทึกค้างส่ง'):noteMode()}
function creditPanel(){return '<section class="credit"><b>ออกแบบแนวคิด โครงสร้าง และรายละเอียดด่านโดย</b><div>นางสาวกุลธิดา บุญกล่อม　นางสาวชนิดาภา สนเพ็ชร　นางสาวนิศากร ทองใสศร</div><b>ครูที่ปรึกษา</b>　นางสาวตรีทิพพา แก้วหานาม　นางสาวสุภัคดี สระหงษ์ทอง<div>โรงเรียนพิทยาลงกรณ์พิทยาคม สำนักงานเขตพื้นที่การศึกษากรุงเทพมหานคร เขต 1</div><small>พัฒนาและปรับปรุงองค์ประกอบบางส่วนด้วยความช่วยเหลือจาก AI (GPT)<br>อ้างอิงเนื้อหาจากหนังสือชุด “จารึกรัก จำหลักลาย” คณะครุศาสตร์ จุฬาลงกรณ์มหาวิทยาลัย</small></section>'}


function mapArt(){
 let tx=world?.town?320+world.x*17.4:320,tz=world?.town?24+(world.z+34)*5.96:310
 return '<svg viewBox="0 0 640 340" preserveAspectRatio="none" aria-hidden="true"><defs><pattern id="wave" width="20" height="12" patternUnits="userSpaceOnUse"><path d="M0 6Q5 0 10 6T20 6" fill="none" stroke="#b8e1ce" opacity=".44"/></pattern><linearGradient id="park" x2="0" y2="1"><stop stop-color="#e9d99e"/><stop offset="1" stop-color="#acae73"/></linearGradient></defs><rect width="640" height="340" fill="url(#wave)"/><path fill="url(#park)" stroke="#f6df9b" stroke-width="6" d="M56 5H584Q619 35 596 88T614 185Q585 235 611 282L568 335H90Q37 322 47 277T39 186Q56 140 33 88T56 5Z"/>'+Array.from({length:42},(_,i)=>{let x=60+(i*71)%530,y=20+(i*113)%300;if(Math.abs(x-320)<29)return '';return '<g transform="translate('+x+' '+y+')"><circle r="12" fill="#606b36"/><circle cy="-5" r="11" fill="#51805a"/><circle cx="-3" cy="-9" r="6" fill="#799651"/></g>'}).join('')+
 '<path id="paths" d="M320 318V16M108 302L173 255L320 275H530M120 80H520M226 140H457M320 283L192 197M320 283L514 204" fill="none" stroke="#a57245" stroke-width="24"/><use href="#paths" stroke-width="18" style="stroke:#ffeac0"/><path fill="none" stroke="#ffedb9" stroke-width="16" d="M320 318V16M108 302L173 255L320 275H530M120 80H520M226 140H457M320 283L192 197M320 283L514 204"/><path d="M320 310V10" stroke="#9e5430" stroke-width="3" stroke-dasharray="3 7"/><circle cx="'+tx+'" cy="'+tz+'" stroke="white" stroke-width="3" fill="#bc3f36" r="8"/></svg>'
}


// Interior floor plan. Positions follow the same axes as the 3D stations.
function routeMap(){
 let x=v=>50+v*4.05,y=v=>46+v*3.63
 let wx=x(world?.x||0),wy=y(world?.z||9.88)
 let marks=spots[zone].map(([a,b],j)=>btn(j===4?'✦':visitor.done.includes(4*zone+j)?'✓':j+1,'focusAt('+j+')',j===4?'host':visitor.done.includes(4*zone+j)?'clear':'','aria-label="'+(j===4?'คุณตา':stations[4*zone+j])+'" style="left:'+x(a)+'%;top:'+y(b)+'%"')).join('')
 return '<div class="roomPlan"><svg viewBox="0 0 400 300" preserveAspectRatio="none" aria-hidden="true"><pattern id="weave" width="26" height="26" patternUnits="userSpaceOnUse"><path d="M13 2L24 13L13 24L2 13Z" fill="none" stroke="#f6b877" opacity=".17"/></pattern><rect x="12" y="10" width="376" height="280" rx="14" stroke="#ffcf87" stroke-width="2" fill="url(#weave)"/><path d="M200 286V15M80 171H320M100 240H200" stroke="#ab6736" fill="none" stroke-width="23"/><path d="M200 286V15M80 171H320M100 240H200" stroke="#ffd785" fill="none" stroke-width="2" stroke-dasharray="4 5"/><path d="M22 44L46 18H22ZM378 44L354 18H378ZM22 256L46 282H22ZM378 256L354 282H378Z" fill="#f4c679"/></svg>'+marks+'<i style="top:'+wy+'%;left:'+wx+'%">▲</i><small>ทางเข้า</small></div>'
}
function thaiVoice(z,voices){
 let pick=db.get('thaiVoice'+z,'')
 return voices.find(v=>v.name===pick)||voices.find(v=>/male|Niwat|Pattara|Krit|Somchai|ผู้ชาย/i.test(v.name)&&!/female/i.test(v.name))||voices[0]
}
function voiceMenu(){
 let vs=window.speechSynthesis?.getVoices().filter(v=>/^th([_-]|$)/i.test(v.lang))||[]
 return drawer('เสียงตัวละคร',vs.length?['คุณตาอิน','คุณตาตะโพน','อากงชุน'].map((t,i)=>'<label>'+t+'<select onchange="db.set(&quot;thaiVoice'+i+'&quot;,this.value)"><option value="">อัตโนมัติ</option>'+vs.map(v=>'<option value="'+esc(v.name)+'" '+(db.get('thaiVoice'+i,'')===v.name?'selected':'')+'>'+esc(v.name)+'</option>').join('')+'</select></label>').join(''):'ยังไม่พบเสียงภาษาไทยในเครื่อง ใช้คำบรรยายภาษาไทยระหว่างเล่นได้')
}

