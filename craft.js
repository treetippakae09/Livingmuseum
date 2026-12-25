// โต๊ะลงมือทำ: ทุกกิจกรรมเป็นการทำสิ่งนั้นด้วยการคลิก กด หรือลากเครื่องมือจริง
const Desk={
 o:null,
 run(o){
  if(modal.open)closeBox();if(Mat.opened)Mat.close();leaveStory()
  o.st??={};this.o=o;act=o.k>=0&&o.k<8&&zone>=0?o.k:-1;Mat.task=null
  Mat.shell(o.title,o.goal||'','<div id="deskSay" role="status" aria-live="polite"></div>'+(o.html?'<div id="desk" class="deskHtml" tabindex="-1"></div>':'<svg id="desk" class="deskArt" viewBox="0 0 600 340" tabindex="-1" role="group" aria-label="'+esc(o.title)+'"></svg>')+'<small class="deskKeys">'+(o.keysText||'คลิกหรือแตะที่จุดเรืองแสง • ใช้ Enter หรือ Space bar แทนการคลิกได้')+'</small>',o.tip)
  let el=$('#desk'),at=e=>{if(o.html)return [0,0];let m=el.getScreenCTM();if(!m)return [0,0];let p=new DOMPoint(e.clientX,e.clientY).matrixTransform(m.inverse());return [p.x,p.y]}
  el.onpointerdown=e=>{if(e.button>0)return;let p=at(e),h=e.target.closest('[data-h]');o.down?.(...p,o.st);if(h)this.hit(h.dataset.h,p);else o.miss?.(...p,o.st)}
  el.onpointermove=e=>{if(o.move){o.move(...at(e),o.st,e);if(!o.tick)this.draw()}}
  el.onpointerup=el.onpointerleave=e=>o.up?.(...at(e),o.st)
  this.draw();el.focus?.({preventScroll:true})
  if(o.tick){let last=0,go=t=>{if(this.o!==o||!Mat.opened)return;requestAnimationFrame(go);if(t-last<24)return;let dt=Math.min(.08,(t-(last||t))/1000);last=t;o.tick(dt,o.st);if(this.o===o)this.draw()};requestAnimationFrame(go)}
 },
 draw(){let o=this.o,el=$('#desk');if(!o||!el)return;el.innerHTML=o.draw(o.st);let s=typeof o.say==='function'?o.say(o.st):o.say||'';if($('#deskSay').innerHTML!==s)$('#deskSay').innerHTML=s},
 hit(id,p){let o=this.o;if(!o)return;o.hit?.(id,o.st,p||[]);if(this.o===o)this.draw()},
 oops(text){let k=this.o?.k;tone(187,.26);if(k>=0)penalty(false,k);Mat.msg(text)},
 good(text,hz=740){tone(hz,.24);if(text!=null)Mat.msg(text)},
 end(fn){this.o=null;if(Mat.opened)Mat.close();[523,659,784].forEach((x,i)=>setTimeout(()=>tone(x,.4,.08),i*90));fn?.()}
}
{let close=Mat.close;Mat.close=function(){Desk.o=null;act=modal.open?act:-1;close.call(this)}}
document.addEventListener('keydown',e=>{
 if(isActionKey(e)&&e.repeat&&!e.target.matches?.('input,textarea')){e.preventDefault();return}
 let o=Desk.o;if(!o||!Mat.opened)return
 if(o.keys&&/^(Arrow|Key[ADWS])/.test(e.code)){e.preventDefault();o.keys(e.code,o.st);if(Desk.o===o)Desk.draw();return}
 if(!isActionKey(e)||tabKey&&e.target.closest('.matHead,.matFoot'))return
 e.preventDefault();e.stopPropagation()
 let h=tabKey&&e.target.closest('[data-h]')||$('#desk .go')
 if(h)Desk.hit(h.dataset.h);else{o.key?.(o.st);if(Desk.o===o)Desk.draw()}
},true)

const Hands=(()=>{
 const r1=n=>Math.round(n*10)/10
 const R=(x,y,w,h,f,a='')=>'<rect x="'+r1(x)+'" y="'+r1(y)+'" width="'+r1(w)+'" height="'+r1(h)+'" fill="'+f+'" '+a+'/>'
 const C=(x,y,r,f,a='')=>'<circle cx="'+r1(x)+'" cy="'+r1(y)+'" r="'+r1(r)+'" fill="'+f+'" '+a+'/>'
 const E=(x,y,a,b,f,z='')=>'<ellipse cx="'+r1(x)+'" cy="'+r1(y)+'" rx="'+r1(a)+'" ry="'+r1(b)+'" fill="'+f+'" '+z+'/>'
 const L=(d,f='none',s='none',w=2,a='')=>'<path d="'+d+'" fill="'+f+'" stroke="'+s+'" stroke-width="'+w+'" stroke-linejoin="round" stroke-linecap="round" '+a+'/>'
 const X=(x,y,t,z=18,f='#4a2412',a='')=>'<text x="'+r1(x)+'" y="'+r1(y)+'" font-size="'+z+'" fill="'+f+'" text-anchor="middle" font-weight="700" '+a+'>'+t+'</text>'
 const Q=(id,html,go=true,label='')=>'<g data-h="'+id+'" class="hot '+(go?'go':'')+'" tabindex="0" role="button" aria-label="'+(label||'จุดที่ '+(+id+1||id))+'">'+html+'</g>'
 const at=(x,y,html,rot=0,s=1)=>'<g transform="translate('+r1(x)+' '+r1(y)+') rotate('+r1(rot)+') scale('+s+')">'+html+'</g>'
 const halo=(x,y,r=24)=>C(x,y,r,'#ffd84a55','stroke="#ff9d1e" stroke-width="3" class="pulse"')
 const table=R(0,0,600,340,'#f4e3bd')+R(0,262,600,78,'#a8683d')+R(0,262,600,6,'#d79a5a')
 const sky=(c='#a9dcf0',g='#8cba66',y=235)=>R(0,0,600,340,c)+R(0,y,600,340-y,g)
 const range=n=>Array.from({length:n},(_,i)=>i)

 // ---------- แตะทีละจุดเป็นขั้น ----------
 function taps(o){
  let st={p:0,on:[]}
  Desk.run({...o,st,
   say:s=>'<b>ขั้นที่ '+(s.p+1)+'/'+o.phases.length+'</b> '+o.phases[s.p].say+' <em>'+s.on.length+'/'+o.phases[s.p].spots.length+'</em>',
   draw:s=>{let out=o.bg(s);o.phases.forEach((f,p)=>{if(p>s.p||p<s.p&&f.keep===false)return
     f.spots.forEach(([x,y],i)=>{let on=p<s.p||s.on.includes(i);out+=f.art(x,y,on,i,s);if(p===s.p&&!on){let first=i===f.spots.findIndex((_,j)=>!s.on.includes(j));out+=Q(i,halo(x,y,f.r||24),first)}})
     if(p===s.p)(f.wrong||[]).forEach(([x,y],i)=>out+=Q('w'+i,C(x,y,f.r||24,'#ffffff44','stroke="#8b6a48" stroke-width="2.5" stroke-dasharray="5 5"'),false))})
    return out+(o.front?.(s)||'')},
   hit:(id,s)=>{let f=o.phases[s.p];if(id[0]==='w')return Desk.oops(f.wrong[+id.slice(1)][2]);let i=+id;if(!f.spots[i]||s.on.includes(i))return
    s.on.push(i);f.hz?tone(f.hz+i*30,.2,.12):Desk.good(null,480+i*35)
    Mat.msg(f.each?.[i]||f.each?.at?.(-1)||'')
    if(s.on.length===f.spots.length){if(s.p===o.phases.length-1){setTimeout(()=>{if(Desk.o?.st===s)Desk.end(o.done)},o.wait??900)}else{s.p++;s.on=[]}}}
  })
 }

 // ---------- พับกระดาษจริง: ตัดรูปหลายเหลี่ยมตามรอยพับแล้วพลิกทีละชั้น ----------
 function clip(poly,p,n,side){let out=[],d=q=>((q[0]-p[0])*n[0]+(q[1]-p[1])*n[1])*side
  poly.forEach((a,i)=>{let b=poly[(i+1)%poly.length],u=d(a),v=d(b);if(u>=-1e-7)out.push(a);if(u*v<-1e-12){let t=u/(u-v);out.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t])}})
  let area=Math.abs(out.reduce((s,a,i)=>{let b=out[(i+1)%out.length];return s+a[0]*b[1]-b[0]*a[1]},0));return area>1e-5?out:null}
 const turn=(q,p,n,c,lift=0)=>{let d=(q[0]-p[0])*n[0]+(q[1]-p[1])*n[1];return [q[0]+n[0]*d*(c-1),q[1]+n[1]*d*(c-1)-lift*d]}
 function split(layers,f,last){let keep=[],move=[];layers.forEach((l,i)=>{let can=!f.top||i>=layers.length-last;if(!can){keep.push(l);return}let a=clip(l.p,f.p,f.n,-1),b=clip(l.p,f.p,f.n,1);if(a)keep.push({...l,p:a});if(b)move.push({...l,p:b})});return {keep,move}}
 function fold(o){
  let square=[[-1,-1],[1,-1],[1,1],[-1,1]],unit=o.scale||122,cx=300,cy=o.cy||172
  let st={n:0,layers:[{p:o.poly||square,up:true}],t:-1,last:0,d:[]},N=o.steps.length,more=o.after||[]
  let P=q=>[r1(cx+q[0]*unit),r1(cy+q[1]*unit)].join(' '),poly=(l,c)=>'<polygon points="'+l.p.map(P).join(',')+'" fill="'+(l.up?o.paper[0]:o.paper[1])+'" stroke="'+(o.line||'#8a5a35')+'" stroke-width="1.6" stroke-linejoin="round" '+(c||'')+'/>'
  let mid=ls=>{let pts=ls.flatMap(l=>l.p);return [pts.reduce((a,q)=>a+q[0],0)/pts.length,pts.reduce((a,q)=>a+q[1],0)/pts.length]}
  Desk.run({k:o.k,title:o.title,goal:o.goal,tip:o.tip||'มองหาลูกศร แล้วคลิกแผ่นกระดาษฝั่งที่เรืองแสง กระดาษจะพับตามรอยประ',st,
   say:s=>s.n<N?'<b>พับครั้งที่ '+(s.n+1)+'/'+(N+more.length)+'</b> '+o.steps[s.n].say:s.n-N<more.length?'<b>ขั้นที่ '+(s.n+1)+'/'+(N+more.length)+'</b> '+more[s.n-N].say:'<b>เสร็จแล้ว</b> '+(o.finish||'พับเองกับมือครบทุกขั้น'),
   draw:s=>{let out=(o.bg||table)+'<g filter="drop-shadow(0 4px 3px #0004)">'
    if(s.n>=N)out+=s.layers.map(l=>poly(l)).join('')+'</g>'+more.slice(0,s.n-N).map(m=>m.art(1)).join('')+(more[s.n-N]?more[s.n-N].art(0)+Q('fold',halo(...more[s.n-N].at,30),true,'แตะเพื่อตกแต่ง'):'')
    else{let f=o.steps[s.n],{keep,move}=split(s.layers,f,s.last)
     if(s.t>=0){let th=PI*s.t,c=Math.cos(th),lift=Math.sin(th)*.32,mv=move.slice().reverse().map(l=>poly({p:l.p.map(q=>turn(q,f.p,f.n,c,lift)),up:s.t<.5?l.up:!l.up})).join(''),kp=keep.map(l=>poly(l)).join('');out+=f.behind?mv+kp+'</g>':kp+mv+'</g>'}
     else{out+=Q('no',s.layers.map(l=>poly(l)).join(''),false,'กระดาษ')+'</g>'
      let ts=[],dir=[-f.n[1],f.n[0]];(move.length?move:keep).forEach(l=>l.p.forEach(q=>{if(Math.abs((q[0]-f.p[0])*f.n[0]+(q[1]-f.p[1])*f.n[1])<1e-4)ts.push((q[0]-f.p[0])*dir[0]+(q[1]-f.p[1])*dir[1])}))
      let a=Math.min(...ts),b=Math.max(...ts),e=t=>[f.p[0]+dir[0]*t,f.p[1]+dir[1]*t],c=mid(move),v=turn(c,f.p,f.n,-1),m=[(c[0]+v[0])/2+dir[0]*.22,(c[1]+v[1])/2+dir[1]*.22]
      out+=Q('fold',move.map(l=>'<polygon class="pulse" points="'+l.p.map(P).join(',')+'" fill="#ffc83866" stroke="#ff9d1e" stroke-width="2.4"/>').join('')+C(cx+c[0]*unit,cy+c[1]*unit,30,'#fff0'),true,'พับฝั่งนี้')
      out+=L('M'+P(e(a-.12))+'L'+P(e(b+.12)),'none','#c23b22',3,'stroke-dasharray="9 7" pointer-events="none"')+L('M'+P(c)+'Q'+P(m)+' '+P(v),'none','#17645b',5,'marker-end="url(#tip)" pointer-events="none"')}}
    return '<defs><marker id="tip" markerWidth="5" markerHeight="5" refX="2.6" refY="2.5" orient="auto"><path d="M0 0L5 2.5L0 5Z" fill="#17645b"/></marker></defs>'+out},
   hit:(id,s)=>{if(s.t>=0||s.busy)return
    if(id==='no')return Mat.msg('แตะฝั่งที่เรืองแสงมีลูกศร เพื่อพับตามรอยประ')
    if(s.n<N){s.t=0;P_paper();return}
    if(more[s.n-N]){Desk.good('');s.n++;finish(s)}},
   tick:(dt,s)=>{if(s.t<0)return;s.t+=dt/(still?.05:.55);if(s.t>=1){let f=o.steps[s.n],{keep,move}=split(s.layers,f,s.last),mv=move.slice().reverse().map(l=>({p:l.p.map(q=>turn(q,f.p,f.n,-1)),up:!l.up}));s.layers=f.behind?mv.concat(keep):keep.concat(mv);s.last=mv.length;s.t=-1;s.n++;finish(s)}}
  })
  function finish(s){if(s.n===N+more.length&&!s.busy){s.busy=true;setTimeout(()=>{if(Desk.o?.st===s)Desk.end(o.done)},1300)}}
 }
 function P_paper(){let z=zone;if(typeof P!=='undefined')window.P_fx?.()??P.fx(z===2?2:0)}
 const diag=Math.SQRT1_2
 const folds={
  house:[{p:[-1,0],n:[-diag,-diag],say:'พับมุมซ้ายบนลงมาชนกึ่งกลาง ด้านแดงคือหลังคา'},{p:[1,0],n:[diag,-diag],say:'พับมุมขวาบนลงมาให้สมมาตรกัน'},{p:[0,.74],n:[0,1],behind:true,say:'พับชายล่างไปด้านหลัง ให้ผนังมีฐาน'},{p:[-.8,0],n:[-1,0],behind:true,say:'พับผนังซ้ายไปด้านหลัง ให้บ้านตั้งได้'},{p:[.8,0],n:[1,0],behind:true,say:'พับผนังขวาไปด้านหลังอีกข้าง'}],
  ingot:[{p:[0,.34],n:[0,1],say:'พับชายล่างขึ้นมาหนึ่งในสาม'},{p:[0,-.34],n:[0,-1],say:'พับชายบนลงมาทับ ได้แถบทอง'},{p:[-.5,.34],n:[-diag,diag],say:'พับมุมซ้ายล่างขึ้น ให้ก้นแคบ'},{p:[.5,.34],n:[diag,diag],say:'พับมุมขวาล่างขึ้น จะเห็นเป็นรูปก้อนทอง'}],
  plane:[{p:[-1,0],n:[-diag,-diag],say:'พับมุมซ้ายบนเข้ากลาง'},{p:[1,0],n:[diag,-diag],say:'พับมุมขวาบนเข้ากลาง ได้หัวเครื่องบิน'},{p:[0,-1],n:[-.9239,-.3827],say:'พับขอบซ้ายเข้าเส้นกลางอีกครั้ง'},{p:[0,-1],n:[.9239,-.3827],say:'พับขอบขวาเข้าเส้นกลาง'},{p:[0,0],n:[-1,0],say:'พับครึ่งลำตัว ซ้ายทับขวา'},{p:[.13,0],n:[1,0],top:true,say:'พับปีกด้านบนกางออก'}],
  book:[{p:[0,0],n:[0,-1],say:'พับกระดาษครึ่งหนึ่งจากบนลงล่าง'},{p:[0,0],n:[-1,0],say:'พับอีกครึ่งจากซ้ายไปขวา ได้สมุดเล่มจิ๋ว'}],
  petal:[{p:[0,1],n:[-.9239,.3827],say:'พับขอบซ้ายเข้าเส้นกลาง'},{p:[0,1],n:[.9239,.3827],say:'พับขอบขวาเข้าเส้นกลาง ได้กลีบบัว'},{p:[0,-.62],n:[0,-1],behind:true,say:'พับปลายไปด้านหลังเล็กน้อย ให้กลีบงอน'}]
 }

 // ---------- โซน 1 ----------
 const bank=['สวรรคต','ทิวงคต','สิ้นพระชนม์','สิ้นชีพิตักษัย','สวรรคาลัย','พระบรมศพ']
 const sentences=[
  ['เมื่อวันที่ ๑๓ ตุลาคม ๒๕๕๙ พระบาทสมเด็จพระปรมินทรมหาภูมิพลอดุลยเดช เสด็จ','',0,'กล่าวถึงพระมหากษัตริย์ จึงใช้ “สวรรคต”','ในหลวงรัชกาลที่ ๙ ทรงเป็นพระมหากษัตริย์'],
  ['พุทธศาสนิกชนร่วมถวายความอาลัย เมื่อทราบว่าสมเด็จพระสังฆราช','',2,'สมเด็จพระสังฆราช และพระบรมวงศ์ชั้นสมเด็จเจ้าฟ้าลงมาถึงพระองค์เจ้า ใช้ “สิ้นพระชนม์”','ใช้คำเดียวกับพระองค์เจ้า'],
  ['ครอบครัวจัดงานบำเพ็ญกุศล หลังจากหม่อมเจ้าผู้เป็นที่เคารพ','',3,'พระอนุวงศ์ชั้นหม่อมเจ้า ใช้ “สิ้นชีพิตักษัย”','หม่อมเจ้ามีคำเฉพาะ อ่านว่า สิ้น ชี พิ ตัก ไส'],
  ['จดหมายเหตุกล่าวถึงสมเด็จเจ้าฟ้าที่ทรงได้รับการเฉลิมพระยศพิเศษว่า เสด็จ','',1,'สมเด็จเจ้าฟ้าที่ได้รับการเฉลิมพระยศพิเศษ ใช้ “ทิวงคต”','เป็นคำเฉพาะของเจ้าฟ้าที่ได้รับการเฉลิมพระยศพิเศษ'],
  ['ประชาชนเดินทางมากราบถวายบังคม',' ณ พระที่นั่งดุสิตมหาปราสาท',5,'“พระบรมศพ” คือคำราชาศัพท์ของศพ ใช้กับพระมหากษัตริย์','ช่องนี้เป็นคำนาม ไม่ใช่คำกริยา'],
  ['ดอกไม้ช่อนี้ทำขึ้นเพื่อน้อมรำลึกถึงพระผู้เสด็จสู่','',4,'สวรรคาลัย มาจาก สวรรค์ + อาลัย (ที่อยู่) เราใช้ว่า “น้อมรำลึกถึงพระผู้เสด็จสู่สวรรคาลัย” ไม่ใช้ว่า “ส่งเสด็จ”','มองหาคำที่แปลว่า ที่อยู่ในสวรรค์']
 ]
 function wordsTask(){
  let st={i:0,pick:-1,ok:false,order:[2,5,0,3,4,1],passed:0}
  Desk.run({k:0,html:true,st,title:'เติมคำในบัตรถวายอาลัย',goal:'คุณตาอินต้องเขียนบัตรติดช่อดอกไม้จันทน์ อ่านทั้งประโยค ดูว่ากล่าวถึงใคร แล้วเลือกคำใส่ช่องว่าง',tip:'ดูพระยศของผู้ที่ประโยคกล่าวถึงก่อนเลือกคำ',keysText:'เลือกคำ แล้วกดตรวจ • กด Enter หรือ Space bar เพื่อตรวจและไปต่อ',
   say:s=>'<b>ประโยคที่ '+(s.i+1)+'/'+sentences.length+'</b> คำไหนเหมาะกับช่องว่างนี้',
   draw:s=>{let [a,b,ans,why]=sentences[s.i],w=s.pick<0?'　　　　　':bank[s.pick]
    return '<div class="card9"><p>'+a+'<span class="blank '+(s.ok?'right':s.pick>=0?'filled':'')+'">'+w+'</span>'+b+'</p>'+(s.ok?'<div class="why">✓ '+why+'</div>':'')+'</div><div class="bank">'+(s.ok?'':s.order.map(i=>'<button type="button" data-h="'+i+'" class="wordChip '+(s.pick===i?'on':'')+'">'+bank[i]+'</button>').join(''))+'</div><div class="row"><button type="button" class="main '+(s.ok||s.pick>=0?'go':'')+'" data-h="check" '+(s.pick<0?'disabled':'')+'>'+(s.ok?(s.i===sentences.length-1?'ติดบัตรทั้งหมด':'ประโยคต่อไป'):'ตรวจคำ')+'</button></div>'},
   hit:(id,s)=>{let q=sentences[s.i]
    if(id!=='check'){if(!s.ok){s.pick=+id;tone(520,.12);Mat.msg('อ่านทั้งประโยคอีกครั้ง แล้วกดตรวจคำ')}return}
    if(s.ok){if(++s.i===sentences.length){s.i--;return Desk.end(()=>finish(0,'ก่อนเลือกคำ เราดูก่อนว่ากำลังกล่าวถึงใคร'))}s.ok=false;s.pick=-1;s.order.push(s.order.shift());Mat.msg('');return}
    if(s.pick<0)return
    if(s.pick===q[2]){s.ok=true;Desk.good('ถูกแล้ว อ่านเหตุผลก่อนไปต่อ');if(!muted)say(q[0]+' '+bank[q[2]]+q[1])}
    else{let use=['พระมหากษัตริย์','สมเด็จเจ้าฟ้าที่ได้รับการเฉลิมพระยศพิเศษ','สมเด็จพระสังฆราช และชั้นสมเด็จเจ้าฟ้าถึงพระองค์เจ้า','หม่อมเจ้า','ที่อยู่ในสวรรค์ เป็นคำนาม','พระศพของพระมหากษัตริย์ เป็นคำนาม'][s.pick];Desk.oops('“'+bank[s.pick]+'” ใช้กับ'+use+' • ใบ้: '+q[4]);s.pick=-1}}
  })
 }
 const meruParts=[
  ['ฐานชาลา',(x,y)=>[0,1,2].map(i=>R(x-150+i*24,y-16-i*17,300-i*48,17,i%2?'#e0b04f':'#fff1d0','stroke="#a06a2e"')).join('')+R(x-26,y-50,52,50,'#b84a33')+range(6).map(i=>L('M'+(x-26)+' '+(y-8*i)+'h52','none','#7d2a1c',2)).join(''),51,'ฐานเป็นชั้นลดหลั่น ชวนนึกถึงทิวเขาสัตตบริภัณฑ์ ๗ ทิวที่ล้อมเขาพระสุเมรุ'],
  ['บุษบกประธาน',(x,y)=>R(x-34,y-62,68,62,'#fff0cc','stroke="#a06a2e"')+R(x-14,y-52,28,52,'#8b2a22')+range(5).map(i=>L('M'+(x-44+i*8)+' '+(y-62-i*14)+'h'+(88-i*16)+'l-8 -14h-'+(72-i*16)+'z','#e3ad45','#8a5a1f',1.5)).join('')+L('M'+(x-6)+' '+(y-130)+'L'+x+' '+(y-172)+'L'+(x+6)+' '+(y-130)+'z','#f4cb62','#8a5a1f',1.5),0,'องค์ประธานตั้งอยู่กลาง สูงที่สุด แทนยอดเขาพระสุเมรุ ที่ตั้งสวรรค์ชั้นดาวดึงส์'],
  ['บุษบกบริวาร',(x,y)=>[-112,-74,74,112].map(d=>at(x+d,y+(Math.abs(d)>100?35:17),R(-14,-32,28,32,'#fff0cc','stroke="#a06a2e"')+R(-6,-26,12,26,'#8b2a22')+L('M-20 -32h40l-10 -14h-20zM-10 -46h20L0 -78z','#e3ad45','#8a5a1f',1.5))).join(''),0,'บุษบกหลังเล็กตั้งรายรอบ รวมกับองค์ประธานเป็น ๙ องค์ ในแบบจำลองเห็นบางส่วน'],
  ['สระอโนดาต',(x,y)=>[-185,185].map(d=>E(x+d,y+48,46,13,'#4fa9bd','stroke="#e8d29a" stroke-width="4"')+E(x+d-10,y+45,14,3,'#bfe7ee')+C(x+d+16,y+44,5,'#f09ab0')).join(''),0,'สระน้ำรอบมุมชาลา จำลองสระอโนดาตในป่าหิมพานต์'],
  ['สัตว์หิมพานต์',(x,y)=>[-1,1].map(h=>at(x+h*232,y+44,L('M-16 0V-12Q-18 -24 -4 -22L8 -24Q14 -40 22 -34L20 -24Q16 -14 16 0M-6 0V-10M8 0V-10','#fff5dd','#8a5a1f',2.4)+C(18,-31,1.8,'#4a2412')+L('M-16 -18Q-28 -26 -22 -36','none','#e3ad45',4),0,h)).join(''),0,'ช้าง ม้า วัว สิงห์ และสัตว์หิมพานต์ประดับรอบสระ เหมือนป่าเชิงเขาพระสุเมรุ']
 ]
 function meru(){
  let st={n:0,t:0,x:300,drop:-1,wait:0}
  let base=n=>n===0?292:241
  Desk.run({k:1,st,title:'ยกแบบจำลองพระเมรุมาศ',goal:'ช่างจำลองเขาพระสุเมรุมาเป็นพระเมรุมาศ บังคับรอกยกแต่ละส่วนมาวางให้ตรงแนวกลาง แล้วดูว่าส่วนนั้นแทนอะไร',tip:'รอให้ชิ้นงานแกว่งมาตรงเส้นประกลาง แล้วค่อยกดปล่อย',keysText:'คลิกที่ใดก็ได้ในภาพ หรือกด Enter / Space bar เพื่อปล่อยชิ้นงาน',
   say:s=>s.n<5?'<b>ชิ้นที่ '+(s.n+1)+'/5</b> '+meruParts[s.n][0]+(s.wait>0?' ✓ '+meruParts[s.n][3]:' • ปล่อยเมื่ออยู่ตรงเส้นประ'):'',
   draw:s=>{let out=R(0,0,600,340,'#bcdde6')+range(5).map(i=>E(60+i*130,60+(i%2)*26,60,15,'#ffffff99')).join('')+R(0,290,600,50,'#8fb572')+L('M300 20V292','none','#c23b22',2,'stroke-dasharray="6 8"')
    for(let i=0;i<s.n;i++)out+=meruParts[i][1](300,base(i))
    if(s.n<5){let y=s.drop>=0?s.drop:base(s.n)-(s.n===1?58:92);let hx=s.drop>=0?s.at:s.x;out+=(s.drop<0?R(hx-22,0,44,12,'#6b4a35')+L('M'+hx+' 12V'+(y-(s.n===1?172:s.n===0?51:78)),'none','#6b4a35',3):'')+meruParts[s.n][1](hx,y)}
    return out+Q('drop',R(0,0,600,340,'#fff0'),true,'ปล่อยชิ้นงาน')},
   tick:(dt,s)=>{if(s.n>4)return;if(s.wait>0){s.wait-=dt;if(s.wait<=0){s.n++;s.drop=-1;s.t=0;if(s.n===5)return Desk.end(()=>finish(1,'พระเมรุมาศได้แนวคิดจากเขาพระสุเมรุ ศูนย์กลางจักรวาลตามคติไตรภูมิ'))}return}
    if(s.drop>=0){s.drop=Math.min(base(s.n),s.drop+dt*420);if(s.drop>=base(s.n)){s.at=300;s.wait=still?1.2:3.1;tone(130,.3,.2);Mat.msg(meruParts[s.n][3])}return}
    s.t+=dt;s.x=300+Math.sin(s.t*1.55+1.2)*175},
   hit:(id,s)=>{if(s.n>4)return;if(s.wait>0){s.wait=.01;return}if(s.drop>=0)return;if(Math.abs(s.x-300)<30){s.at=s.x;s.drop=base(s.n)-(s.n===1?58:92);Desk.good('ตรงแนวแล้ว')}else Desk.oops('ยังไม่ตรงแนวกลาง รอให้แกว่งมาใกล้เส้นประอีกนิด')}
  })
 }
 const places=[['วัดพุทธ','#e2a83c',f=>L('M-52 0V-46H52V0Z','#fff3d6','#9b6a35')+L('M-66 -46L0 -98L66 -46Z','#b9472f','#e0a83f',4)+R(-12,-34,24,34,'#8b2a22'),'พระสงฆ์สวดพระอภิธรรมและบำเพ็ญกุศลถวาย'],['โบสถ์คริสต์','#7d9cc4',f=>L('M-44 0V-52H44V0Z','#f4efe4','#6d7f98')+L('M-52 -52L0 -90L52 -52Z','#607fa8','#45607f',3)+L('M0 -90V-118M-9 -108H9','none','#7a5a2c',5)+L('M-11 0V-22A11 11 0 0 1 11 -22V0Z','#6b3f2a'),'คริสต์ศาสนิกชนร่วมพิธีภาวนาถวายอาลัย'],['มัสยิด','#5aa58b',f=>L('M-50 0V-44H50V0Z','#f5f1e0','#4f8d77')+L('M-32 -44A32 34 0 0 1 32 -44Z','#4f9f86','#357561',3)+R(-66,-86,12,86,'#f5f1e0','stroke="#4f8d77"')+R(54,-86,12,86,'#f5f1e0','stroke="#4f8d77"')+L('M-11 0V-22A11 11 0 0 1 11 -22V0Z','#357561'),'ชาวไทยมุสลิมร่วมขอพรตามแนวทางของศาสนา'],['คุรุดวาราซิกข์','#d9853f',f=>L('M-52 0V-46H52V0Z','#fff6e6','#b17a3a')+L('M-24 -46Q-34 -74 0 -92Q34 -74 24 -46Z','#f0c25a','#b17a3a',3)+R(-60,-60,14,60,'#fff6e6','stroke="#b17a3a"')+R(46,-60,14,60,'#fff6e6','stroke="#b17a3a"')+R(-10,-26,20,26,'#b17a3a'),'ศาสนิกชนซิกข์ร่วมสวดภาวนาถวาย']]
 const merit=[[7,'สัตตมวาร','สัตต = ๗'],[15,'ปัณรสมวาร','ปัณรส = ๑๕'],[50,'ปัญญาสมวาร','ปัญญาส = ๕๐'],[100,'สตมวาร','สต = ๑๐๐']]
 function faiths(){
  let st={seen:[],cur:-1,hold:0,down:false}
  Desk.run({k:2,st,title:'ต่างศรัทธา ร่วมสงบนิ่ง',goal:'หลังวันที่ ๑๓ ตุลาคม ๒๕๕๙ ผู้คนทุกศาสนาร่วมถวายความอาลัยตามวิธีของตน เดินไปร่วมสงบนิ่งกับทั้งสี่ชุมชน',tip:'กดค้างที่อาคารจนวงแสงเต็ม แล้วปล่อย',keysText:'กดค้างที่อาคารประมาณ 2 วินาที • หรือกด Space bar ทีละครั้ง',
   say:s=>'<b>ร่วมแล้ว '+s.seen.length+'/4</b> '+(s.seen.length?places[s.seen.at(-1)][3]:'กดค้างเพื่อยืนสงบนิ่งร่วมกัน'),
   draw:s=>sky('#2c4a6b','#50715a',250)+range(30).map(i=>C((i*97)%600,(i*53)%150,1.4,'#fff6c9')).join('')+places.map(([n,c,f],i)=>{let x=85+i*143,on=s.seen.includes(i);return Q(i,(on?E(x,205,72,90,'#ffd97a44'):'')+at(x,250,f())+X(x,280,n,17,'#fff7dc')+(on?range(5).map(k=>C(x-32+k*16,300,3.4,'#ffd34f')+R(x-34+k*16,303,4,13,'#fff6df')).join(''):'')+(s.cur===i?'<circle cx="'+x+'" cy="205" r="58" fill="none" stroke="#ffe08a" stroke-width="7" stroke-dasharray="'+r1(364*s.hold)+' 400"/>':''),!on&&i===[0,1,2,3].find(k=>!s.seen.includes(k)),n)}).join(''),
   hit:(id,s,p)=>{let i=+id;if(s.seen.includes(i))return Mat.msg(places[i][3]);if(s.cur!==i){s.cur=i;s.hold=0}s.down=!!p.length;if(!p.length)s.hold+=.5},
   up:(x,y,s)=>{s.down=false},
   tick:(dt,s)=>{if(s.cur<0)return;s.hold+=s.down?dt/1.8:-dt*.12;if(s.hold<0)s.hold=0;if(s.hold>=1){s.seen.push(s.cur);s.cur=-1;s.hold=0;s.down=false;tone(392,1.2,.12);if(s.seen.length===4)setTimeout(()=>{if(Desk.o?.st===s)Desk.end(calendar)},1200)}}
  })
 }
 function calendar(){
  let st={i:0,day:1}
  Desk.run({k:2,st,title:'พลิกปฏิทินวันบำเพ็ญพระราชกุศล',goal:'ชื่อวันบอกจำนวนไว้ในคำ พลิกปฏิทินให้ถึงวันที่ต้องจัดพิธี แล้วปักหมุด',tip:'สัตต = ๗, ปัณรส = ๑๕, ปัญญาส = ๕๐, สต = ๑๐๐',keysText:'ลากบนแถบวัน หรือใช้ปุ่ม − ＋ และลูกศรซ้ายขวา • Enter / Space bar ปักหมุด',
   say:s=>'<b>หมุดที่ '+(s.i+1)+'/4</b> '+merit[s.i][1]+' <em>'+merit[s.i][2]+'</em>',
   draw:s=>{let X0=d=>50+(d-1)/99*500
    return table+R(200,28,200,142,'#fffaf0','rx="12" stroke="#8b2a22" stroke-width="3"')+R(200,28,200,34,'#8b2a22','rx="10"')+X(300,52,'นับแต่วันสวรรคต',17,'#fff4d3')+X(300,130,s.day,64,'#8b2a22')+X(300,158,'วัน',18)+R(50,212,500,14,'#fff7df','rx="7" stroke="#a5672f" stroke-width="2"')+merit.slice(0,s.i).map(([d,n])=>L('M'+X0(d)+' 219V192','none','#17645b',3)+C(X0(d),190,8,'#17645b')+X(X0(d),d===15?258:180,n,14,'#17645b')).join('')+C(X0(s.day),219,14,'#e0912b','stroke="#fff" stroke-width="3"')+
    Q('minus',R(120,80,54,46,'#17645b','rx="12"')+X(147,113,'−',34,'#fff'),false,'ลดหนึ่งวัน')+Q('plus',R(426,80,54,46,'#17645b','rx="12"')+X(453,113,'＋',28,'#fff'),false,'เพิ่มหนึ่งวัน')+Q('pin',R(215,276,170,46,'#ffd277','rx="14" stroke="#8b4a1c" stroke-width="2"')+X(300,306,'📍 ปักหมุดวันนี้',19),true,'ปักหมุดวันนี้')},
   down:(x,y,s)=>{if(y>190&&y<250){s.drag=true;s.day=Math.max(1,Math.min(100,Math.round((x-50)/500*99+1)))}},
   move:(x,y,s)=>{if(s.drag)s.day=Math.max(1,Math.min(100,Math.round((x-50)/500*99+1)))},up:(x,y,s)=>{s.drag=false},miss(){Desk.draw()},
   keys:(c,s)=>{s.day=Math.max(1,Math.min(100,s.day+(/Right|Up|KeyD|KeyW/.test(c)?1:-1)))},
   hit:(id,s)=>{if(id==='minus')s.day=Math.max(1,s.day-1);else if(id==='plus')s.day=Math.min(100,s.day+1);else{let m=merit[s.i];if(s.day!==m[0])return Desk.oops('วันนี้คือวันที่ '+s.day+' แต่ '+m[2]);Desk.good(m[1]+' คือครบ '+m[0]+' วัน');if(++s.i===4){s.i=3;return Desk.end(()=>finish(2,'ทุกศาสนาร่วมถวายอาลัยได้ เพราะพระองค์ทรงอุปถัมภ์ศาสนาต่าง ๆ'))}}}
  })
 }
 // ดอกไม้จันทน์: ตัด ม้วน จัด มัด
 const petalPts=[[0,70],[-34,44],[-46,4],[-34,-40],[0,-72],[34,-40],[46,4],[34,44]]
 function sandalwood({k=-1,sheets=1,label=false,title,goal,done}){
  let st={stage:0,sheet:0,cut:0,curl:[],put:[],wind:0}
  let petal=(x,y,rot,s=1,c='#fff6df')=>at(x,y,L('M0 0Q-34 -34 -18 -78Q0 -100 18 -78Q34 -34 0 0Z',c,'#c79a5e',2)+L('M0 -8Q-4 -46 0 -84','none','#dfc091',2),rot,s)
  Desk.run({k,st,title,goal,tip:'ทำตามจุดเรืองแสงทีละจุด',
   say:s=>['<b>ตัดกลีบ '+(s.sheet+1)+'/'+sheets+'</b> คลิกจุดถัดไปตามรอยประ กรรไกรจะตัดตาม <em>'+s.cut+'/8</em>','<b>ม้วนกลีบ</b> คลิกทีละกลีบให้ปลายงอน <em>'+s.curl.length+'/5</em>','<b>จัดกลีบ</b> คลิกตำแหน่งรอบเกสร <em>'+s.put.length+'/5</em>','<b>มัดก้าน</b> คลิกแกนด้ายเพื่อพันรอบก้าน <em>'+s.wind+'/6</em>','<b>เขียนป้าย</b> ชื่อดอกไม้นี้สะกดอย่างไร'][s.stage],
   draw:s=>{let out=table
    if(s.stage===0){let p=petalPts.map(([x,y])=>[300+x*1.5,146+y*1.5]);out+=R(195,24,210,244,'#fffaf0','stroke="#d9c39a" stroke-width="2"')+L('M'+p.map(q=>q.join(' ')).join('L')+'Z',s.cut===8?'#fff1cf':'none','#c23b22',2.5,'stroke-dasharray="7 6"');if(s.cut>0)out+=L('M'+[...p,p[0]].slice(0,s.cut+1).map(q=>q.join(' ')).join('L'),'none','#4a2412',4)
     let here=[...p,p[0]][s.cut],next=[...p,p[0]][s.cut+1];if(next){out+=Q('snip',halo(...next,20)+C(...next,5,'#ff7a1e'),true,'ตัดไปยังจุดถัดไป');let a=Math.atan2(next[1]-here[1],next[0]-here[0])*180/PI;out+=at(here[0],here[1],L('M0 0L44 -14M0 0L44 14','none','#8c9aa3',6)+C(-14,-10,10,'none','stroke="#c23b22" stroke-width="6"')+C(-14,10,10,'none','stroke="#c23b22" stroke-width="6"'),a)}
     for(let i=0;i<s.sheet;i++)out+=petal(80+i*36,250,0,.8)}
    if(s.stage===1)for(let i=0;i<5;i++){let x=90+i*105,on=s.curl.includes(i);out+=on?petal(x,240,0,1.1)+L('M'+(x-18)+' 146Q'+x+' 128 '+(x+20)+' 150','none','#c79a5e',4):L('M'+(x-30)+' 236L'+(x-40)+' 180L'+x+' 128L'+(x+40)+' 180L'+(x+30)+' 236Z','#fffaf0','#c79a5e',2);if(!on)out+=Q(i,halo(x,186,34),i===[0,1,2,3,4].find(j=>!s.curl.includes(j)),'ม้วนกลีบที่ '+(i+1))}
    if(s.stage>=2){let cx=300,cy=150;out+=L('M300 158V300','none','#7f9a4e',9);for(let i=0;i<5;i++){let a=i*72,on=s.put.includes(i);if(on||s.stage>2)out+=petal(cx,cy,a,1.15);else{let q=a*PI/180;out+=Q(i,halo(cx+Math.sin(q)*68,cy-Math.cos(q)*68,24),i===[0,1,2,3,4].find(j=>!s.put.includes(j)),'วางกลีบที่ '+(i+1))}}
     out+=C(cx,cy,17,'#e8b444','stroke="#9b6a2b" stroke-width="2"')+range(7).map(i=>C(cx+Math.sin(i)*9,cy+Math.cos(i)*9,2.4,'#fff2b8')).join('')
     for(let i=0;i<s.wind;i++)out+=L('M290 '+(196+i*8)+'q10 8 20 0','none','#c23b22',4)
     if(s.stage===3)out+=Q('wind',R(414,190,52,60,'#c23b22','rx="8"')+R(406,184,68,10,'#8a5a35')+R(406,246,68,10,'#8a5a35')+halo(440,220,44)+L('M414 214Q360 190 312 '+(196+s.wind*8),'none','#c23b22',3),true,'พันด้าย')
     if(s.stage===4)out+=L('M318 240L372 226H560V286H372Z','#fff8e4','#a5672f',3)+X(466,264,'ดอกไม้จัน…',26)+Q('ทน์',R(80,170,110,58,'#ffd277','rx="12" stroke="#8b4a1c" stroke-width="2"')+X(135,208,'…ทน์',26),false,'สะกดด้วย ท น การันต์')+Q('ทร์',R(80,92,110,58,'#ffd277','rx="12" stroke="#8b4a1c" stroke-width="2"')+X(135,130,'…ทร์',26),false,'สะกดด้วย ท ร การันต์')}
    return out},
   hit:(id,s)=>{
    if(s.stage===0){if(id!=='snip'||s.busy)return;s.cut++;tone(1500,.05,.09,'square');if(s.cut===8){s.busy=true;setTimeout(()=>{if(Desk.o?.st!==s)return;s.busy=false;s.cut=0;if(++s.sheet>=sheets)s.stage=1;Desk.good('ตัดได้กลีบแล้ว')
     Desk.draw()},500)}return}
    if(s.stage===1&&!s.curl.includes(+id)){s.curl.push(+id);Desk.good('');if(s.curl.length===5)s.stage=2;return}
    if(s.stage===2&&!s.put.includes(+id)){s.put.push(+id);Desk.good('');if(s.put.length===5)s.stage=3;return}
    if(s.stage===3){s.wind++;tone(420+s.wind*40,.12);if(s.wind>=6){if(label)s.stage=4;else if(!s.busy){s.busy=true;s.wind=6;setTimeout(()=>{if(Desk.o?.st===s)Desk.end(done)},700)}}return}
    if(s.stage===4)id==='ทน์'?Desk.end(done):Desk.oops('“จันทร์” คือดวงจันทร์บนฟ้า ดอกไม้นี้ได้ชื่อจากไม้จันทน์หอม')}
  })
 }

 // ---------- โซน 2 ----------
 const kit=[['ระนาดเอก','🎶',0,true],['ฆ้องวงใหญ่','🟡',1,true],['กลองทัด','🥁',2,true],['ฉิ่ง','🔔',3,true],['ปี่ชวา','🎺',5,true],['ตะโพน','🪘',4,false,'ตะโพนอยู่วงปี่พาทย์พิธี วงนางหงส์ใช้กลองทัด'],['สังข์','🐚',6,false,'สังข์อยู่วงแตรสังข์'],['เปียโน','🎹',7,false,'เปียโนอยู่บนเวทีดนตรีสากล']]
 function sound(i){if(i<5)return hit(i,1);if(i===5){[0,1,2,3].forEach(k=>setTimeout(()=>tone([587,659,587,523][k],.3,.12,'sawtooth'),k*150));return}if(i===6)return tone(233,1.5,.2,'triangle');tone(523,.6,.16);tone(659,.6,.1)}
 function tuneIn(){
  let list=[0,1,3,2],st={n:0,heard:false,stage:0,seat:[]}
  let pic=(n,x,y,on)=>{let i=kit[n][2],g=[()=>L('M-52 8Q0 34 52 8L44 26Q0 48 -44 26Z','#8a3f22','#5a2413',2)+range(9).map(k=>R(-46+k*10.4,-6+Math.sin(k/8*PI)*12,8.6,20,'#e0a35a','stroke="#7a4a24"')).join(''),()=>L('M-40 26A44 40 0 1 1 40 26','none','#8a3f22',9)+range(7).map(k=>{let a=(-130+k*43)*PI/180;return C(Math.sin(a)*42,-2-Math.cos(a)*34,9,'#e8b444','stroke="#8a5a1f" stroke-width="2"')+C(Math.sin(a)*42,-2-Math.cos(a)*34,3,'#a5721f')}).join(''),()=>[-24,24].map(d=>R(d-20,-14,40,38,'#a13e28','rx="8" stroke="#5a2413" stroke-width="2"')+E(d,-14,20,8,'#fff0d2','stroke="#5a2413" stroke-width="2"')).join(''),()=>[-18,18].map(d=>L('M'+(d-18)+' 12Q'+d+' -26 '+(d+18)+' 12Z','#e8b444','#8a5a1f',2)).join('')+L('M-18 -10Q0 -34 18 -10','none','#c23b22',3),()=>E(0,4,44,24,'#a95a2e','stroke="#5a2413" stroke-width="3"')+E(-38,4,9,20,'#fff0d2','stroke="#5a2413"')+E(38,4,9,20,'#fff0d2','stroke="#5a2413"'),()=>L('M0 -34L-5 18H5Z','#6d3820','#3d1c0e',2)+L('M-14 32L-5 16H5L14 32Z','#e8b444','#8a5a1f',2),()=>L('M-30 20Q-46 -18 0 -24Q42 -22 30 14Q18 34 -2 14Q-10 30 -30 20Z','#fff8ec','#a08a6a',3)+L('M-6 -20Q10 0 4 18','none','#d0b894',3),()=>L('M-40 24V-14Q-20 -34 40 -14V24Z','#2f3142','#15161f',2)+R(-38,6,76,12,'#fff')][i];return at(x,y,R(-62,-46,124,96,on?'#ffe7a8':'#fff6de','rx="14" stroke="'+(on?'#e0912b':'#b98a55')+'" stroke-width="'+(on?4:2)+'"')+g())}
  Desk.run({k:4,st,title:'ตามหาเสียงให้วงปี่พาทย์',goal:'เตร๊งเตรงต้องรวบรวมเพื่อนให้ครบก่อนบรรเลงถวาย ฟังเสียงให้ออก แล้วพาเพื่อนที่อยู่ในวงปี่พาทย์นางหงส์ขึ้นเวที',tip:'ลูกไม้เสียงพราว คือระนาด โลหะกังวานยาว คือฆ้อง เสียงแหลมสั้น คือฉิ่ง เสียงทุ้มหนัก คือกลอง',keysText:'คลิกลำโพงเพื่อฟัง แล้วคลิกเครื่องดนตรีที่ได้ยิน',
   say:s=>s.stage===0?'<b>ฟังเสียงที่ '+(s.n+1)+'/4</b> '+(s.heard?'เสียงนี้มาจากเครื่องใด':'กดลำโพงเพื่อฟังก่อน'):'<b>จัดวงปี่พาทย์นางหงส์</b> เลือก 5 เครื่องขึ้นเวที <em>'+s.seat.length+'/5</em>',
   draw:s=>s.stage===0?table+Q('play',C(300,72,42,'#17645b')+L('M282 62h10l14 -12v44l-14 -12h-10zM314 60q10 12 0 24M322 52q18 20 0 40','#fff3d3','#fff3d3',3)+(s.heard?'':halo(300,72,50)),!s.heard,'ฟังเสียง')+[0,1,2,3].map(i=>Q('i'+i,pic(i,92+i*139,190,false)+X(92+i*139,258,kit[i][0],17,'#fff5dd'),false,kit[i][0])).join(''):
    R(0,0,600,340,'#6d2a2a')+R(0,120,600,220,'#d9a35c')+R(30,18,540,96,'#8f3a34','rx="10"')+range(5).map(k=>R(48+k*103,26,92,80,'#fff2',' rx="10" stroke="#ffdf9d" stroke-dasharray="5 5"')).join('')+s.seat.map((i,k)=>'<g transform="translate('+(94+k*103)+' 66) scale(.68)">'+pic(i,0,0,true)+'</g>').join('')+kit.map((v,i)=>{let x=82+(i%4)*145,y=174+Math.floor(i/4)*106;return s.seat.includes(i)?'':Q('s'+i,'<g transform="translate('+x+' '+y+') scale(.82)">'+pic(i,0,0,false)+'</g>'+X(x,y+53,v[0],15),false,v[0])}).join(''),
   hit:(id,s)=>{
    if(s.stage===0){if(id==='play'){s.heard=true;sound(list[s.n]);return}let i=+id[1];if(!s.heard)return Mat.msg('กดลำโพงฟังเสียงปริศนาก่อน');sound(i);if(i!==list[s.n])return Desk.oops('นี่คือเสียง'+kit[i][0]+' ลองกดลำโพงฟังเทียบอีกครั้ง');Mat.msg('ใช่แล้ว นี่คือ'+kit[i][0]);if(++s.n===4){s.stage=1;Mat.msg('หูดีมาก ทีนี้พาเพื่อนขึ้นเวที')}else s.heard=false;return}
    let i=+id.slice(1),v=kit[i];if(id[0]!=='s')return;sound(v[2]);if(!v[3])return Desk.oops(v[4]);s.seat.push(i);Mat.msg(v[0]+' ขึ้นเวทีแล้ว');if(s.seat.length===5)setTimeout(()=>{if(Desk.o?.st===s)Desk.end(()=>finish(4,'วงปี่พาทย์นางหงส์ใช้ปี่ชวาและกลองทัด ต่างจากวงปี่พาทย์พิธีที่ใช้ปี่ในและตะโพน'))},900)}
  })
 }
 function drumClock(){
  let st={h:3,n:0,order:[]},names=['วงแตรสังข์','วงปี่ไฉนกลองชนะ','วงปี่พาทย์นางหงส์'],cx=185,cy=170,A=h=>h*15*PI/180
  Desk.run({k:5,st,title:'ตีสัญญาณประโคมย่ำยาม',goal:'เจ้าพนักงานต้องรู้เวลาทำงาน หมุนเข็มไปยังเวลาประโคม แล้วตีมโหระทึกให้ครบ ๖ รอบของวัน',tip:'รอบแรก ๖ โมงเช้า จากนั้นเพิ่มครั้งละ ๓ ชั่วโมง จนถึง ๒๑.๐๐ น.',keysText:'ลากเข็มนาฬิกา หรือใช้ลูกศรซ้ายขวา • Enter / Space bar เพื่อตีมโหระทึก',
   say:s=>s.n<6?'<b>รอบที่ '+(s.n+1)+'/6</b> '+(s.n?'ห่างจากรอบก่อน ๓ ชั่วโมง':'รอบแรกเริ่ม ๖ โมงเช้า')+' • ตอนนี้ <em>'+String(s.h).padStart(2,'0')+'.00 น.</em>':'<b>ให้คิววงดนตรี</b> หนึ่งรอบต้องบรรเลงวงใดก่อนหลัง <em>'+s.order.length+'/3</em>',
   draw:s=>{let day=s.h>=6&&s.h<18
    if(s.n===6)return R(0,0,600,340,'#4f2530')+R(0,230,600,110,'#c98f4e')+names.map((n,i)=>{let x=110+i*190,on=s.order.indexOf(i);return Q('b'+i,R(x-82,70,164,170,on>=0?'#ffe7a8':'#fff6de','rx="16" stroke="#b9772f" stroke-width="3"')+(i===0?at(x,140,L('M-46 10Q0 -50 44 -18L52 -34V2L40 -8Q6 -26 -32 18Z','#e8b444','#8a5a1f',3)):i===1?at(x,140,R(-26,-34,52,60,'#b83a2c','rx="10" stroke="#5a1713" stroke-width="3"')+L('M-26 -20L26 14M26 -20L-26 14','none','#e8b444',4)):at(x,140,L('M-52 0Q0 26 52 0L42 24Q0 44 -42 24Z','#8a3f22','#5a2413',2)+range(8).map(k=>R(-44+k*11,-14+Math.sin(k/7*PI)*12,9,20,'#e0a35a')).join('')))+X(x,212,n,16)+(on>=0?C(x+66,86,17,'#17645b')+X(x+66,92,on+1,19,'#fff'):''),false,n)}).join('')
    return R(0,0,600,340,day?'#a5d9ea':'#1d3454')+(day?C(520,60,30,'#ffd34f'):C(520,60,24,'#f4efd2')+range(20).map(i=>C(i*83%600,i*47%130,1.5,'#fff')).join(''))+C(cx,cy,138,'#8a4a26')+C(cx,cy,126,'#fff4d6')+range(24).map(h=>{let ok=h>=6&&(h-6)/3<s.n&&h%3===0;return X(cx+Math.sin(A(h))*106,cy-Math.cos(A(h))*106+6,h,h%3?13:18,ok?'#17645b':h%3?'#b79a70':'#5a2413')}).join('')+L('M'+cx+' '+cy+'L'+(cx+Math.sin(A(s.h))*82)+' '+(cy-Math.cos(A(s.h))*82),'none','#c23b22',9)+C(cx,cy,10,'#5a2413')+C(cx+Math.sin(A(s.h))*82,cy-Math.cos(A(s.h))*82,13,'#e0912b','stroke="#fff" stroke-width="3"')+
     Q('drum',at(460,205,R(-62,-30,124,86,'#7a5a2c','rx="16" stroke="#3f2b12" stroke-width="3"')+E(0,-30,66,20,'#c99a44','stroke="#3f2b12" stroke-width="3"')+range(8).map(k=>L('M0 -30L'+Math.sin(k*PI/4)*46+' '+(-30-Math.cos(k*PI/4)*14),'none','#7a5a2c',2)).join('')+L('M46 -92L10 -36','none','#5a2413',7)+C(8,-34,10,'#fff0d2','stroke="#5a2413" stroke-width="2"'))+X(460,298,'🥁 ตีมโหระทึก',20,day?'#4a2412':'#fff'),true,'ตีมโหระทึก')+range(6).map(i=>C(370+i*36,40,12,i<s.n?'#17645b':'#fff8','stroke="#fff" stroke-width="2"')+X(370+i*36,46,i+1,14,i<s.n?'#fff':'#5a2413')).join('')},
   down:(x,y,s)=>{if(s.n<6&&Math.hypot(x-cx,y-cy)<145){s.drag=true;s.h=(24+Math.round(Math.atan2(x-cx,cy-y)*12/PI))%24}},move:(x,y,s)=>{if(s.drag)s.h=(24+Math.round(Math.atan2(x-cx,cy-y)*12/PI))%24},up:(x,y,s)=>{s.drag=false},miss(){Desk.draw()},
   keys:(c,s)=>{if(s.n<6)s.h=(s.h+(/Right|Up|KeyD|KeyW/.test(c)?1:23))%24},
   hit:(id,s)=>{
    if(s.n<6){if(id!=='drum')return;tone(110,1,.3);tone(228,.7,.12);if(s.h!==6+3*s.n)return Desk.oops('ยังไม่ถึงเวลา รอบนี้ต้องเป็น '+(s.n?'อีก ๓ ชั่วโมงจาก '+(3+3*s.n)+'.00 น.':'๖ โมงเช้า'));Mat.msg(String(s.h).padStart(2,'0')+'.00 น. เจ้าพนักงานได้ยินสัญญาณแล้ว');s.n++;return}
    let i=+id[1];if(id[0]!=='b'||s.order.includes(i))return;if(i!==s.order.length)return Desk.oops(['วงแตรสังข์ของสำนักพระราชวังเริ่มก่อน','ต่อจากแตรสังข์คือวงปี่ไฉนกลองชนะ มีมโหระทึกประกอบ','วงปี่พาทย์นางหงส์เล่นปิดท้าย'][s.order.length]);sound([6,2,0][i]);s.order.push(i);Mat.msg(music[i]);if(s.order.length===3)setTimeout(()=>{if(Desk.o?.st===s)Desk.end(()=>finish(5,'ประโคมวันละ ๖ รอบ แต่ละรอบเริ่มด้วยแตรสังข์ ต่อด้วยปี่ไฉนกลองชนะ ปิดด้วยปี่พาทย์นางหงส์'))},1000)}
  })
 }
 function stages(){shadow()}
 function shadow(){
  let st={x:120,t:0}
  let yak=L('M0 -96L10 -72L24 -66L20 -46Q34 -30 22 -12L46 4L62 -22L70 -16L54 22L26 18L30 60L44 100H20L4 62L-12 100H-38L-22 56L-26 18L-56 34L-62 26L-34 0L-20 -12Q-32 -30 -20 -46L-24 -66L-10 -72Z')
  Desk.run({k:7,st,title:'เวทีที่ ๑ โขนและหนังใหญ่',goal:'คืนวันที่ ๒๖ ตุลาคม ๒๕๖๐ สนามหลวงมีมหรสพสมโภช ๓ เวที ช่วยเชิดหนังใหญ่ให้เงาพอดีกับกรอบบนจอ',tip:'ตัวหนังยิ่งใกล้ไฟ เงายิ่งใหญ่ ถอยไปหาจอเงาจะเล็กลง',keysText:'ลากตัวหนังซ้ายขวา หรือใช้ลูกศร • กดปุ่มเชิดเมื่อเงาพอดีกรอบ',
   say:'<b>เวที ๑/๓</b> ขยับตัวหนังระหว่างกองไฟกับจอ',
   draw:s=>{let k=.62+(300-s.x)/300*1.15;return R(0,0,600,340,'#1b1420')+R(330,26,250,256,'#ffe3a4','stroke="#8a4a26" stroke-width="8"')+at(455,166,yak.replace('fill="none"','fill="#3b1d12"'),0,r1(k*100)/100)+'<rect x="391" y="50" width="128" height="230" fill="none" stroke="#c23b22" stroke-width="3" stroke-dasharray="8 6"/>'+L('M30 292Q10 250 42 214Q46 240 62 232Q76 262 56 292Z','#ff9d1e','#ffd34f',3)+at(s.x,190,yak.replace('fill="none"','fill="#a5672f" stroke="#ffd277" '),0,.55)+L('M'+(s.x-6)+' 238V310M'+(s.x+8)+' 238V310','none','#c99a5a',5)+Q('show',R(224,292,150,42,'#ffd277','rx="13"')+X(299,320,'เชิดตรงนี้',19),true,'เชิดหนัง')},
   down:(x,y,s)=>{if(y<288){s.drag=true;s.x=Math.max(90,Math.min(300,x))}},move:(x,y,s)=>{if(s.drag)s.x=Math.max(90,Math.min(300,x))},up:(x,y,s)=>{s.drag=false},miss(){Desk.draw()},
   keys:(c,s)=>{s.x=Math.max(90,Math.min(300,s.x+(/Right|KeyD/.test(c)?8:-8)))},
   hit:(id,s)=>{let k=.62+(300-s.x)/300*1.15;if(k>1.1&&k<1.25){Desk.good('');Desk.end(puppet)}else Desk.oops(k<=1.1?'เงายังเล็กกว่ากรอบ ขยับเข้าใกล้ไฟอีกนิด':'เงาใหญ่เกินกรอบ ขยับเข้าใกล้จอ')}
  })
 }
 function puppet(){
  let pose=['ไหว้','รำ','บิน'],plan=[0,1,2,1,0],st={n:0,now:-1}
  let doll=k=>{let a=k===0?[-50,50]:k===1?[-120,40]:[-100,100],s=h=>{let q=a[h<0?0:1]*PI/180,x=Math.sin(q)*52,y=-Math.cos(q)*30;return k===0?L('M'+h*22+' -18Q'+h*44+' 14 0 -2','none','#e8b444',11):L('M'+h*22+' -18L'+(h*22+x)+' '+(-18+y),'none','#e8b444',11)+C(h*22+x,-18+y,7,'#f4cfa0')};return L('M-26 -28H26L38 60H-38Z','#b83a5c','#7d1f3a',3)+C(0,-52,20,'#f4cfa0','stroke="#a5672f" stroke-width="2"')+L('M-20 -62Q0 -78 20 -62L0 -106Z','#e8b444','#8a5a1f',2)+C(-7,-52,2.6,'#3b1d12')+C(7,-52,2.6,'#3b1d12')+s(-1)+s(1)+(k===2?L('M-38 60Q0 84 38 60','none','#8fd3e8',5):'')}
  Desk.run({k:7,st,title:'เวทีที่ ๒ ละครและหุ่นกระบอก',goal:'เชิดหุ่นกระบอกเรื่องพระอภัยมณีตามท่าที่ครูให้ อ่านชื่อท่าแล้วกดก้านไม้',tip:'ดูชื่อท่าในป้ายครู แล้วกดปุ่มท่าเดียวกัน',keysText:'กดก้านไม้ใต้หุ่นตามป้ายของครู',
   say:s=>'<b>เวที ๒/๓</b> ครูให้ทำท่า “'+pose[plan[Math.min(s.n,4)]]+'” <em>'+s.n+'/5</em>',
   draw:s=>R(0,0,600,340,'#3a1f42')+R(110,20,380,226,'#f3c9a4','stroke="#8a4a26" stroke-width="10"')+R(110,20,46,226,'#8f2f45')+R(444,20,46,226,'#8f2f45')+at(300,170,doll(s.now<0?0:s.now))+pose.map((p,i)=>Q('p'+i,R(118+i*126,262,112,54,'#ffd277','rx="13" stroke="#8b4a1c" stroke-width="2"')+X(174+i*126,297,p,22),false,'ท่า'+p)).join(''),
   hit:(id,s)=>{let i=+id[1];s.now=i;tone(440+i*90,.25);if(s.n>4)return;if(i!==plan[s.n])return Desk.oops('ครูให้ทำท่า “'+pose[plan[s.n]]+'”');if(++s.n===5)setTimeout(()=>{if(Desk.o?.st===s)Desk.end(pianoStage)},700)}
  })
 }
 function piano(o){
  let names=['โด','เร','มี','ฟา','ซอล','ลา','ที','โด'],hz=[262,294,330,349,392,440,494,523],st={n:0,flash:-1}
  Desk.run({k:o.k,st,title:o.title,goal:o.goal,tip:'กดคีย์ที่มีแสงสีทอง',keysText:'กดคีย์ที่เรืองแสงทีละคีย์',say:s=>'<b>'+o.head+'</b> โน้ตที่ '+Math.min(s.n+1,o.notes.length)+'/'+o.notes.length+' <em>'+names[o.notes[Math.min(s.n,o.notes.length-1)]]+'</em>',
   draw:s=>R(0,0,600,340,'#24324a')+R(40,34,520,74,'#fff9e6','rx="8"')+range(5).map(i=>L('M56 '+(50+i*11)+'H544','none','#b79a70',1.5)).join('')+o.notes.map((v,i)=>{let x=80+i*(440/(o.notes.length-1)),y=96-v*6;return C(x,y,7,i<s.n?'#17645b':i===s.n?'#e0912b':'#4a2412')+L('M'+(x+6)+' '+y+'V'+(y-28),'none',i<s.n?'#17645b':'#4a2412',2.5)}).join('')+R(32,122,536,200,'#14100f','rx="12"')+range(8).map(i=>Q('k'+i,R(44+i*64.2,136,61,172,i===o.notes[s.n]?'#ffdf7e':s.flash===i?'#ffeec0':'#fffdf5','rx="6" stroke="#6b5a4a" stroke-width="2"')+X(74+i*64.2,292,names[i],17),i===o.notes[s.n],'คีย์ '+names[i])).join('')+[0,1,3,4,5].map(i=>R(88+i*64.2,136,34,96,'#1b1614','rx="4" pointer-events="none"')).join(''),
   hit:(id,s)=>{let i=+id[1];s.flash=i;tone(hz[i],.8,.2);tone(hz[i]*2,.4,.04);if(s.n>=o.notes.length)return;if(i!==o.notes[s.n])return Mat.msg('ได้ยินเสียง '+names[i]+' แล้ว ลองกดคีย์สีทอง');if(++s.n===o.notes.length)setTimeout(()=>{if(Desk.o?.st===s)Desk.end(o.done)},900)}
  })
 }
 function pianoStage(){piano({k:7,title:'เวทีที่ ๓ ดนตรีสากล',goal:'เวทีนี้มีวงดุริยางค์และวงดนตรีหลายวงบรรเลงเพื่อแสดงความอาลัย เล่นทำนองฝึกซ้อมร่วมกับวง',head:'เวที ๓/๓',notes:[4,2,4,7,5,4,2,0],done:()=>finish(7,'มหรสพสมโภชมีทั้งโขน หนังใหญ่ ละคร หุ่น และดนตรีสากล เล่นต่อเนื่องจนรุ่งเช้า')})}

 // ---------- โซน 3 ----------
 const comic=[
  ['อากง','👴🏻','วันนี้อากงพามุกกับฉันท์มาทำบุญให้ในหลวงรัชกาลที่ ๙ พ่อแม่อากงมาจากเมืองจีน ได้อยู่ใต้ร่มพระบารมีจนตั้งตัวได้'],
  ['มุก','👧🏻','หม่าม้าบอกว่าคนจีนเผาของที่ทำจากกระดาษส่งไปให้ผู้ล่วงลับ จริงไหมคะอากง'],
  ['อากง','👴🏻','จริงตามความเชื่อของเรา พิธีนี้ชื่อกงเต๊ก “กง” คือการกระทำ “เต๊ก” คือบุญกุศล รวมกันคือการกระทำที่เป็นบุญกุศล'],
  ['ฉันท์','👦🏻','แล้วทำไมต้องเป็นกระดาษล่ะครับ'],
  ['อากง','👴🏻','สมัยโบราณฝังสิ่งของจริงไว้ในสุสาน อย่างหุ่นทหารและม้าที่สุสานจิ๋นซีฮ่องเต้ ต่อมาเปลี่ยนเป็นของจำลองจากกระดาษ แล้วเผาส่งไป'],
  ['มุก','👧🏻','งั้นเครื่องกระดาษก็คือของที่เราอยากให้คนที่เรารัก ใช่ไหมคะ'],
  ['อากง','👴🏻','ใช่แล้ว มันบอกความกตัญญู มาพับก้อนทองกระดาษชิ้นแรกกัน แล้วใส่กล่องเครื่องกระดาษของเรา']
 ]
 function kong(){
  let st={i:0}
  Desk.run({k:8,html:true,st,title:'กงเต๊กคืออะไร ทำไมต้องใช้กระดาษ',goal:'ฟังอากงเล่าให้มุกและฉันท์ฟัง แล้วพับเครื่องกระดาษชิ้นแรก',keysText:'คลิก หรือกด Enter / Space bar เพื่อฟังต่อ',
   say:s=>'<b>เรื่องเล่าของอากง</b> <em>'+(s.i+1)+'/'+comic.length+'</em>',
   draw:s=>{let [n,f,t]=comic[s.i];return '<div class="comic"><div class="faces">'+[['อากง','👴🏻'],['มุก','👧🏻'],['ฉันท์','👦🏻']].map(([a,b])=>'<span class="'+(a===n?'on':'')+'"><i>'+b+'</i>'+a+'</span>').join('')+'</div><div class="bubble"><b>'+n+'</b><p>'+t+'</p></div></div><div class="row">'+(s.i?'<button type="button" data-h="back">ย้อนกลับ</button>':'')+'<button type="button" class="main go" data-h="next">'+(s.i<comic.length-1?'ฟังต่อ':'เริ่มพับก้อนทอง')+'</button></div>'},
   hit:(id,s)=>{tone(560,.1);if(id==='back')s.i--;else if(s.i<comic.length-1)s.i++;else return Desk.end(ingot);if(!muted)narrator(comic[s.i][2])}
  })
  if(!muted)narrator(comic[0][2])
 }
 function ingot(){fold({k:8,title:'พับก้อนทองกระดาษ',goal:'กระดาษทองพับเป็นก้อนทอง แทนทรัพย์ที่ลูกหลานตั้งใจอุทิศให้ผู้ล่วงลับ',paper:['#f3bf45','#d98b2b'],steps:folds.ingot,finish:'ก้อนทองพร้อมใส่กล่องแล้ว',
  after:[{say:'กดตรงกลางให้ก้อนทองพองขึ้น',at:[300,160],art:on=>on?E(300,140,46,22,'#ffdc7a','stroke="#a5672f" stroke-width="2"'):''}],
  done:()=>{let d=P.d;d.pairs=2;d.join=d.returned=true;P.stampIt(0);P.sync();cardAfter(8,'P.pair()')}})}
 function house(){fold({k:9,title:'พับพระตำหนักเปี่ยมสุข',goal:'ช่างจำลองพระตำหนักที่วังไกลกังวล หัวหิน ผนังขาว หลังคาแดงเข้ม มีหอสูง พับจากกระดาษสองสีหนึ่งแผ่น',paper:['#fff8e8','#a63a2a'],steps:folds.house,cy:190,finish:'พระตำหนักตั้งได้แล้ว',
  after:[{say:'ตัดช่องประตู',at:[300,258],art:on=>on?R(284,232,32,48,'#6b3a24'):''},{say:'ติดหน้าต่างฝั่งซ้าย',at:[240,236],art:on=>on?R(226,222,28,26,'#8fc6d6','stroke="#6b3a24" stroke-width="3"'):''},{say:'ติดหน้าต่างฝั่งขวา',at:[360,236],art:on=>on?R(346,222,28,26,'#8fc6d6','stroke="#6b3a24" stroke-width="3"'):''},{say:'ต่อหอสูง',at:[368,112],art:on=>on?R(352,82,32,62,'#fff8e8','stroke="#8a5a35" stroke-width="2"')+L('M344 84L368 54L392 84Z','#a63a2a','#8a5a35',2):''}],
  done:study})}
 function study(){taps({k:9,title:'จัดห้องทรงงาน',goal:'ในห้องทรงงานจำลองมีของที่เล่าว่าพระองค์ทรงงานอย่างไร วางของจิ๋วให้ครบ แล้วปั้นสุนัขทรงเลี้ยงจากดินญี่ปุ่น',tip:'แตะตำแหน่งที่เรืองแสง',
  bg:()=>R(0,0,600,340,'#f1dfbb')+R(0,250,600,90,'#a8683d')+R(60,170,300,16,'#8a4a26')+R(76,186,14,90,'#6b3a24')+R(330,186,14,90,'#6b3a24')+R(400,50,150,96,'#bfe3ec','stroke="#8a5a35" stroke-width="8"'),
  phases:[{say:'วางของใช้บนโต๊ะทรงงาน',spots:[[120,140],[210,140],[300,140]],each:['คอมพิวเตอร์ พระองค์ทรงใช้ทรงงานและวาดภาพ','เครื่องสื่อสาร ใช้ติดต่อติดตามงาน','กล้องส่องทางไกล ใช้มองพื้นที่ไกล ๆ'],art:(x,y,on,i)=>!on?'':[R(x-26,y-24,52,38,'#33465c','rx="4"')+R(x-21,y-19,42,27,'#9fd3e0')+R(x-8,y+14,16,16,'#33465c'),R(x-18,y-10,36,40,'#4a4a4a','rx="5"')+L('M'+(x+10)+' '+(y-10)+'V'+(y-44),'none','#4a4a4a',4)+R(x-11,y-3,22,11,'#ffd277'),R(x-24,y-8,20,38,'#2f3142','rx="6"')+R(x+4,y-8,20,38,'#2f3142','rx="6"')+R(x-6,y+2,12,9,'#e8b444')][i]},
   {say:'นวดดินญี่ปุ่นเป็นลำตัว',spots:[[440,266],[525,266]],r:34,hz:300,each:['คุณทองแดง','คุณหลวงแจ่ม'],art:(x,y,on,i)=>on?E(x,y+8,i?36:28,i?28:21,i?'#f2e6d2':'#b86f38','stroke="#6b3a24" stroke-width="2"'):C(x,y+10,18,'#e8dcc8','stroke="#a08a6a"')},
   {say:'ปั้นหัว หู และหาง',spots:[[440,226],[525,216]],r:26,hz:360,each:['คุณทองแดง ฉลาดและมีมารยาทดี','คุณหลวงแจ่ม พันธุ์เซนต์เบอร์นาร์ด ตัวใหญ่ใจดี'],art:(x,y,on,i)=>!on?'':C(x,y+6,i?23:18,i?'#f2e6d2':'#b86f38','stroke="#6b3a24" stroke-width="2"')+[-1,1].map(h=>E(x+h*(i?21:15),y+6,7,13,'#7d4526')+C(x+h*7,y+3,2.6,'#2a1710')).join('')+E(x,y+12,5,3.6,'#2a1710')+L('M'+(x+(i?34:26))+' '+(y+44)+'q14 -12 8 -24','none',i?'#c98d52':'#b86f38',7)}],
  done:()=>{let d=P.d;Object.assign(d,{correct:true,turn:0,wall:2,roof:true,lift:false,tool:1,dogs:true,book:true});P.stampIt(1);P.sync();cardAfter(9,'P.build()')}})}
 function hall(){fold({k:10,title:'พับสมุดโน้ตเล่มจิ๋ว',goal:'ศาลาเริงใช้ทรงกีฬาและพระราชทานเลี้ยง ช่างจัดวงแจ๊สกระดาษพร้อมสมุดโน้ตเล่มเล็กไว้บนเปียโน',paper:['#fffdf4','#e8dcc0'],steps:folds.book,scale:112,
  after:[{say:'เขียนโน้ตบนปก',at:[356,228],art:on=>on?L('M340 246V204L374 196V238','none','#24324a',5)+E(334,247,8,6,'#24324a')+E(368,239,8,6,'#24324a'):''}],
  done:()=>piano({k:10,title:'บรรเลงกับวงแจ๊สกระดาษ',goal:'วางสมุดบนที่วางโน้ต แล้วลองบรรเลงทำนองฝึกหัดกับวง ในหลวงรัชกาลที่ ๙ ทรงพระราชนิพนธ์เพลงไว้ ๔๘ เพลง',head:'เปียโน',notes:[0,2,4,5,4,2,1,0],done:cat})})}
 function cat(){
  let st={found:-1},list=[['trum','ทรัมเป็ต',90,200],['sax','แซกโซโฟน',190,210],['guitar','กีตาร์',500,205],['chair','เก้าอี้เปียโน',330,280],['cat','คุณติโต',392,96]]
  Desk.run({k:10,st,title:'ตามหาคุณติโต',goal:'ผู้ฟังตัวน้อยซ่อนอยู่ในศาลาเริง แมวตัวผู้สีน้ำตาลเข้ม ตาสีฟ้า ลองหาดู',tip:'หนังสือเล่าว่าคุณติโตชอบนั่งบนหลังเปียโน',keysText:'คลิกที่สิ่งของเพื่อส่องดู',say:'<b>ค้นหา</b> แตะสิ่งที่คิดว่าเป็นคุณติโต',
   draw:s=>R(0,0,600,340,'#e9c98f')+R(0,240,600,100,'#a8683d')+range(6).map(i=>R(i*110-10,0,12,240,'#8a4a26')).join('')+
    Q('trum',at(90,210,L('M-44 0H20L46 -18V18L20 0','none','#d99b32',8)+R(-14,-16,28,28,'none','stroke="#d99b32" stroke-width="6" rx="6"')),false,'ทรัมเป็ต')+Q('sax',at(190,205,L('M-8 -56V20Q-6 44 18 38Q32 30 28 4','none','#e0a83f',14)),false,'แซกโซโฟน')+Q('guitar',at(500,205,E(0,34,32,30,'#b8642f','stroke="#5a2413" stroke-width="3"')+E(0,-4,22,20,'#b8642f','stroke="#5a2413" stroke-width="3"')+C(0,22,9,'#3b1d12')+R(-5,-92,10,96,'#5a2413')),false,'กีตาร์')+
    R(262,132,170,92,'#241a22','rx="8"')+R(268,196,158,16,'#fff')+R(272,120,150,14,'#3a2a38')+R(312,138,50,40,'#fff8e4','stroke="#b98a55" stroke-width="2"')+R(276,224,12,58,'#241a22')+R(406,224,12,58,'#241a22')+
    Q('chair',R(306,266,60,12,'#a63a2a','rx="4"')+R(314,278,7,34,'#5a2413')+R(351,278,7,34,'#5a2413'),false,'เก้าอี้')+
    Q('cat',at(392,104,E(0,4,17,14,'#4a2a22')+C(0,-14,12,'#4a2a22')+L('M-11 -20L-9 -34L-2 -24M11 -20L9 -34L2 -24','#4a2a22','#4a2a22',2)+C(-4.5,-15,3,'#64c8f0')+C(4.5,-15,3,'#64c8f0')+L('M16 10Q32 8 28 -8','none','#4a2a22',5)),false,'สิ่งเล็ก ๆ บนเปียโน')+(s.found>=0?C(392,96,36,'none','stroke="#ff9d1e" stroke-width="5"'):''),
   key:()=>Mat.msg('ลองดูบนหลังเปียโน'),
   hit:(id,s)=>{if(id!=='cat')return Desk.oops('นี่คือ'+list.find(v=>v[0]===id)[1]+' ลองมองให้สูงกว่าคีย์เปียโน');s.found=1;tone(900,.2);tone(700,.4,.1);Mat.msg('เจอคุณติโตแล้ว');setTimeout(()=>{if(Desk.o?.st===s)Desk.end(()=>{let d=P.d;Object.assign(d,{book:true,rack:true,cat:true,unfold:true});P.part='notes';P.layer='jazz';P.stampIt(2);P.sync();cardAfter(10,'P.hall()')})},900)}
  })
 }
 const farmDone=j=>()=>{let d=P.d,first=!d.done.includes(j);d.phase[j]=2;if(first){win(12+j);d.done.push(j)}save();let full=!visitor.done.includes(11)&&d.done.length>=2;if(full)P.stampIt(3);P.sync();projectCard(j,full)}
 const veg=(x,y)=>[-1,0,1].map(h=>E(x+h*9,y-6-(h?0:5),8,11,h?'#6faf4e':'#9acb63','stroke="#3f7a35"')).join('')
 const farms=[
  ()=>fold({k:12,title:'พับเครื่องบินฝนหลวง',goal:'ช่างจำลองเครื่องบินฝนหลวงไว้ในเครื่องกระดาษ พับให้เสร็จ แล้วพาไปบินเหนือไร่ที่แห้งแล้ง',paper:['#fffdf4','#7fb7c9'],steps:folds.plane,bg:sky(),done:rain}),
  ()=>{let hub=[300,166],slots=range(6).map(i=>[300+Math.sin(i*PI/3)*78,166-Math.cos(i*PI/3)*78]);taps({k:13,title:'ประกอบกังหันน้ำชัยพัฒนา',goal:'น้ำในบ่อเน่าเสียเพราะออกซิเจนน้อย ติดซองตักน้ำให้ครบ แล้วไปหมุนกังหัน',bg:()=>sky('#bfe0e6','#5c7f74',214)+R(170,222,90,20,'#e8b444','rx="8"')+R(340,222,90,20,'#e8b444','rx="8"')+L('M215 222L300 166L385 222','none','#6b7a80',9)+C(300,166,60,'none','stroke="#6b7a80" stroke-width="7"')+C(300,166,14,'#33465c'),
   phases:[{say:'ติดซองตักน้ำรอบวงล้อ',spots:slots,art:(x,y,on)=>L('M300 166L'+x+' '+y,'none','#6b7a80',5)+(on?at(x,y,R(-20,-11,40,22,'#ffd277','rx="3" stroke="#8a5a1f" stroke-width="2"')+C(-10,0,2.5,'#8a5a1f')+C(0,0,2.5,'#8a5a1f')+C(10,0,2.5,'#8a5a1f'),Math.atan2(x-300,166-y)*180/PI):'')}],wait:500,done:spin})},
  ()=>taps({k:14,title:'เรียงฝายชะลอน้ำ',goal:'ต้นน้ำบนเขาชัน น้ำไหลแรงพาดินไปหมด เรียงหินขวางลำห้วยเพื่อชะลอน้ำและดักตะกอน',tip:'ฝายต้องวางขวางทางน้ำ ไม่ใช่วางตามแนวตลิ่ง',bg:s=>R(0,0,600,340,'#7fae69')+L('M210 0Q250 90 220 180Q200 260 240 340H380Q350 260 372 180Q400 90 360 0Z','#5fb2cc')+range(s.p?4:9).map(i=>L('M'+(250+i%3*40)+' '+(20+i*36)+'q8 14 0 28','none','#dff5fa',4)).join('')+range(14).map(i=>{let x=i%2?60+i*9:430+i*10,y=30+(i*67)%280;return L('M'+x+' '+(y-36)+'L'+(x-17)+' '+y+'H'+(x+17)+'Z','#3f7a4a','#2c5a36',2)}).join(''),
   phases:[{say:'วางหินก้อนใหญ่เป็นฐานขวางลำห้วย',spots:[[232,196],[266,198],[300,199],[334,198],[366,196]],wrong:[[190,110,'ตรงนี้คือตลิ่ง น้ำยังไหลผ่านไปแรงเหมือนเดิม'],[404,270,'วางตามแนวน้ำจะไม่ช่วยชะลอ ต้องวางขวาง']],hz:180,art:(x,y,on)=>on?E(x,y,22,17,'#8d8378','stroke="#5c534a" stroke-width="2"'):''},{say:'วางหินชั้นบน',spots:[[250,172],[284,173],[318,173],[350,172]],hz:220,art:(x,y,on)=>on?E(x,y,20,15,'#a59a8d','stroke="#5c534a" stroke-width="2"'):''},{say:'ดูตะกอนที่ถูกดักไว้เหนือฝาย',spots:[[300,130]],r:34,art:(x,y,on)=>on?E(x,y+10,66,16,'#a8743f99')+X(x,y-20,'ตะกอนดินอยู่ตรงนี้',17,'#fff'):''}],done:farmDone(2)}),
  ()=>taps({k:15,title:'เปลี่ยนไร่บนดอย',goal:'พ.ศ. ๒๕๑๒ โครงการหลวงชวนชาวเขาปลูกพืชเมืองหนาวแทนฝิ่น ลงมือปลูกในแปลงเดิม ไม่ถางป่าเพิ่ม',bg:()=>sky('#cfe6ee','#7fa866',150)+L('M0 160L120 60L230 160ZM180 160L330 40L480 160ZM420 160L530 80L600 140V160Z','#5f8f72','#4a7560',2)+range(3).map(i=>R(70,186+i*46,370,30,'#8a5632','rx="8"')).join('')+L('M478 250H568L556 312H490Z','#c18b4b','#7a5226',3)+X(523,336,'ตะกร้าผลผลิต',14,'#fff'),
   phases:[{say:'ถอนต้นฝิ่นออกจากแปลง',keep:false,spots:[[120,198],[230,198],[340,198],[120,244],[230,244],[340,244]],art:(x,y,on)=>on?'':L('M'+x+' '+(y+10)+'V'+(y-14),'none','#5b7f45',4)+C(x,y-19,8,'#c9546c')},{say:'ปลูกผักเมืองหนาวในแปลงเดิม',keep:false,spots:[[120,198],[230,198],[340,198],[120,244],[230,244],[340,244]],wrong:[[290,104,'ตรงนี้คือป่าต้นน้ำ ใช้แปลงเดิมดีกว่าถางป่าเพิ่ม']],art:(x,y,on)=>on?veg(x,y):''},{say:'เก็บผลผลิตส่งร้านโครงการหลวง',spots:[[120,198],[230,198],[340,198],[120,244],[230,244],[340,244]],art:(x,y,on,i)=>on?veg(496+(i%3)*26,252-Math.floor(i/3)*16):veg(x,y)}],done:farmDone(3)}),
  ()=>taps({k:16,title:'ผลิตไบโอดีเซล',goal:'น้ำมันปิโตรเลียมมีวันหมดและราคาแพง ลองเปลี่ยนน้ำมันจากพืชเป็นเชื้อเพลิงให้รถไถ',bg:s=>sky('#d7ecd9','#9cbf78',250)+L('M80 250Q74 190 84 140','none','#8a5a35',14)+range(7).map(i=>at(84,140,L('M0 0Q36 -34 74 -8Q36 -16 0 0Z','#4f9150','#35693a',1.5),i*51)).join('')+R(230,166,96,84,'#7f8f98','rx="8" stroke="#46555c" stroke-width="3"')+R(218,150,120,18,'#46555c','rx="5"')+L('M326 226H380','none','#46555c',9)+R(380,150,70,100,'#e9f3f0aa','rx="12" stroke="#46555c" stroke-width="3"')+R(384,s.p>1?172:246,62,s.p>1?74:2,s.p>2?'#f3c33e':'#e58b2a')+at(530,244,R(-36,-40,60,34,'#c23b22','rx="5"')+R(-10,-66,32,28,'#c23b22')+C(-22,0,14,'#2f2f2f')+C(16,-3,20,'#2f2f2f')),
   phases:[{say:'เก็บผลปาล์มลงเครื่อง',spots:[[66,158],[100,164],[84,186]],wrong:[[180,296,'ก้อนหินไม่มีน้ำมัน เลือกผลปาล์ม']],art:(x,y,on,i)=>on?C(256+i*22,142,9,'#c2501f'):C(x,y,11,'#c2501f','stroke="#7d2f12"')},{say:'หมุนเครื่องบีบน้ำมัน',spots:[[250,206],[278,206],[306,206]],r:18,hz:160,art:(x,y,on)=>C(x,y,12,on?'#e58b2a':'#dfe6e9')},{say:'เติมสารทำปฏิกิริยา ให้น้ำมันพืชกลายเป็นไบโอดีเซล',spots:[[415,130]],hz:620,art:(x,y,on)=>on?range(5).map(i=>C(396+i*10,190+(i%3)*16,4,'#fff8')).join(''):L('M'+(x-10)+' '+(y-34)+'H'+(x+10)+'L'+(x+5)+' '+(y-4)+'H'+(x-5)+'Z','#8fc6d6','#46555c',2)},{say:'เติมเชื้อเพลิงให้รถไถ',spots:[[530,196]],hz:200,art:(x,y,on)=>on?X(x-10,y-34,'บรื๊น!',20,'#c23b22'):''}],done:farmDone(4)}),
  ()=>taps({k:17,title:'ปลูกหญ้าแฝกกันดินพัง',goal:'ฝนตกแต่ละครั้งดินบนเนินไหลลงมา ปลูกหญ้าแฝกเป็นแถวขวางทางลาดให้รากช่วยยึดดิน',tip:'น้ำไหลจากบนลงล่าง แถวหญ้าต้องเรียงขวาง',bg:s=>R(0,0,600,340,'#bcdce8')+L('M0 60L600 190V340H0Z','#a86a3a')+L('M0 60L600 190V206L0 76Z','#7fae5a')+(s.p>1?range(26).map(i=>L('M'+(i*24+8)+' '+(i*37)%90+'l-5 16','none','#5b9bc4',3)).join(''):''),
   phases:[{say:'ขุดหลุมเป็นแนวเดียวกันกลางเนิน',spots:[[210,117],[250,126],[290,135],[330,144],[370,152]],wrong:[[60,86,'บนยอดเนินต้นเดียวยังกันดินทั้งลาดไม่ได้'],[540,190,'น้ำไหลพ้นเนินไปแล้ว ปลูกกลางลาดดีกว่า']],hz:170,r:20,art:(x,y,on)=>on?E(x,y,12,5,'#5a3317'):''},{say:'ปักหญ้าแฝกลงหลุม',spots:[[210,117],[250,126],[290,135],[330,144],[370,152]],r:20,art:(x,y,on)=>on?range(5).map(i=>L('M'+x+' '+y+'Q'+(x+(i-2)*8)+' '+(y-26)+' '+(x+(i-2)*13)+' '+(y-44),'none',i%2?'#4f8f3f':'#82b552',4)).join(''):''},{say:'ฝนมาแล้ว แตะดูรากใต้ดิน',spots:[[290,220]],r:36,art:(x,y,on)=>on?[210,250,290,330,370].map((a,i)=>range(3).map(k=>L('M'+a+' '+(120+i*8.5)+'Q'+(a+(k-1)*18)+' '+(190+i*6)+' '+(a+(k-1)*12)+' '+(268+i*6),'none','#ffe9c4',3)).join('')).join('')+X(450,306,'รากลึกยึดดินไว้',19,'#fff'):''}],done:farmDone(5)}),
  ()=>taps({k:18,title:'หัวมันบนตาชั่ง',goal:'หัวมันเทศที่วางไว้บนตาชั่งในพระตำหนักงอกได้เอง จึงเป็นที่มาของชื่อโครงการชั่งหัวมัน ลองทำให้มันงอกและนำไปปลูก',bg:s=>sky('#cfe6ee','#8fb56a',232)+R(180,186,150,56,'#c23b22','rx="12"')+C(255,214,20,'#fff')+L('M255 214L'+(s.p||s.on.length?266:255)+' '+(s.p||s.on.length?204:198),'none','#c23b22',3)+R(196,170,118,12,'#8d9aa0','rx="5"')+R(420,250,130,40,'#8a5632','rx="10"')+X(485,314,'แปลงบ้านไร่',16,'#33502a'),
   phases:[{say:'วางหัวมันบนตาชั่ง',spots:[[255,152]],r:30,art:(x,y,on,i,s)=>(on||s.p)&&s.p<2?E(x,y,46,20,'#b1523c','stroke="#6d2a1c" stroke-width="2"'):E(90,262,40,17,'#b1523c').repeat(s.p?0:1)},{say:'รอเวลาผ่านไปสามวัน แตะดวงอาทิตย์วันละครั้ง',spots:[[430,60],[480,60],[530,60]],art:(x,y,on,i,s)=>C(x,y,17,on?'#ffb52e':'#fff6')+(on&&s.p<2?L('M'+(240+i*16)+' 136q-4 -'+(12+i*7)+' 6 -'+(20+i*8),'none','#4f8f3f',5)+E(248+i*16,112-i*7,9,5,'#6faf4e'):'')},{say:'นำหน่อไปปลูกในแปลง',spots:[[446,256],[486,256],[526,256]],art:(x,y,on)=>on?veg(x,y):''}],done:farmDone(6)})
 ]
 function rain(){
  let st={x:-40,seed:[],clouds:[[120,1],[230,0],[340,1],[450,0],[535,1]]}
  let field=(x,on)=>range(4).map(i=>on?veg(x-30+i*20,300):L('M'+(x-30+i*20)+' 302v-12','none','#b98a55',4)).join('')
  Desk.run({k:12,st,title:'บินทำฝนหลวง',goal:'ฝนหลวงต้องดูอากาศก่อน โปรยสารได้ผลเมื่อเมฆมีความชื้นและลมเหมาะ รอให้เครื่องบินอยู่เหนือเมฆชื้นสีเข้ม แล้วโปรย',tip:'เมฆสีเข้มมีความชื้นมาก เมฆบางสีขาวยังแห้งเกินไป',keysText:'คลิกที่ใดก็ได้ หรือกด Enter / Space bar เพื่อโปรย',say:s=>'<b>เมฆที่กลายเป็นฝน '+s.seed.length+'/3</b> โปรยเหนือเมฆสีเข้ม',
   draw:s=>sky('#9fd0e6','#c9a765',270)+s.clouds.map(([x,w],i)=>{let on=s.seed.includes(i);return (on?range(9).map(k=>L('M'+(x-34+k*8)+' '+(170+(performance.now()*.12+k*31)%90)+'l-3 14','none','#3f84b5',3)).join(''):'')+at(x,140,E(0,0,46,20,w?'#6f8798':'#ffffffaa')+C(-20,-12,20,w?'#7f97a7':'#ffffffaa')+C(14,-15,24,w?'#8aa1b0':'#ffffffaa'))+X(x,146,w?'ชื้น':'แห้ง',14,w?'#fff':'#6b7a80')+(w?field(x,on):'')}).join('')+at(s.x,62,L('M-34 0L34 -4L-20 18Z','#fffdf4','#4a6a78',2)+L('M-34 0L34 -4L-30 -22Z','#dbeaf0','#4a6a78',2))+(s.fx>0?range(8).map(k=>C(s.fxAt-18+k*5,80+(1-s.fx)*50+(k%3)*6,2.6,'#fff')).join(''):'')+Q('go',R(0,0,600,340,'#fff0'),true,'โปรยสาร'),
   tick:(dt,s)=>{s.x+=dt*105;if(s.x>640)s.x=-40;s.fx=Math.max(0,(s.fx||0)-dt)},
   hit:(id,s)=>{if(s.busy)return;s.fx=1;s.fxAt=s.x;tone(700,.15);let i=s.clouds.findIndex(([x])=>Math.abs(x-s.x)<42);if(i<0)return Mat.msg('ตรงนี้ยังไม่มีเมฆ รออีกนิด');if(!s.clouds[i][1])return Desk.oops('เมฆนี้ความชื้นน้อย โปรยแล้วฝนไม่ตก');if(s.seed.includes(i))return Mat.msg('เมฆนี้เป็นฝนแล้ว');s.seed.push(i);Desk.good('เมฆรวมตัวเป็นฝน ไร่ด้านล่างได้น้ำแล้ว');if(s.seed.length===3){s.busy=true;setTimeout(()=>{if(Desk.o?.st===s)Desk.end(farmDone(0))},1500)}}
  })
 }
 function spin(){
  let st={a:0,v:0,o:0}
  Desk.run({k:13,st,title:'หมุนกังหันน้ำชัยพัฒนา',goal:'ซองตักน้ำขึ้นไปแล้วปล่อยให้ตกเป็นฝอย น้ำได้สัมผัสอากาศจึงมีออกซิเจนเพิ่ม',tip:'กดซ้ำ ๆ ให้วงล้อหมุนต่อเนื่อง',keysText:'คลิกวงล้อซ้ำ ๆ หรือกด Space bar รัว ๆ',say:s=>'<b>ออกซิเจนในน้ำ</b> <em>'+Math.floor(s.o)+'%</em>',
   draw:s=>{let c=['#66766a','#5f8a84','#4f9fae','#45b1cc'][Math.min(3,Math.floor(s.o/26))];return R(0,0,600,340,'#cbe7ee')+R(0,218,600,122,c)+R(170,222,90,20,'#e8b444','rx="8"')+R(340,222,90,20,'#e8b444','rx="8"')+Q('spin',at(300,166,C(0,0,96,'#fff0')+C(0,0,60,'none','stroke="#6b7a80" stroke-width="7"')+range(6).map(i=>at(0,0,R(-3,-78,6,78,'#6b7a80')+at(0,-78,R(-20,-11,40,22,'#ffd277','rx="3" stroke="#8a5a1f" stroke-width="2"')),i*60)).join('')+C(0,0,14,'#33465c'),s.a),true,'หมุนกังหัน')+(s.v>30?range(12).map(k=>{let t=(performance.now()*.0011+k*.083)%1;return C(360+t*70+k%3*6,110+t*t*120,3.4,'#eafcff')}).join(''):'')+range(Math.floor(s.o/9)).map(i=>C(40+i*50,262+(i%3)*22,6,'none','stroke="#e9ffff" stroke-width="2.5"')).join('')+(s.o>60?at(100,300,E(0,0,22,10,'#f08a4b')+L('M20 0L36 -10V10Z','#f08a4b'))+at(480,290,E(0,0,20,9,'#ffd34f')+L('M-18 0L-34 -9V9Z','#ffd34f')):'')+R(520,40,34,150,'#fff8','rx="10" stroke="#33465c" stroke-width="3"')+R(524,186-1.42*s.o,26,1.42*s.o,'#2f9fc4','rx="6"')+X(537,30,'O₂',18)},
   tick:(dt,s)=>{s.a+=s.v*dt;s.v=Math.max(0,s.v-dt*70);s.o=Math.min(100,s.o+s.v*dt*.09);if(s.o>=100&&!s.busy){s.busy=true;setTimeout(()=>{if(Desk.o?.st===s)Desk.end(farmDone(1))},900)}},
   hit:(id,s)=>{s.v=Math.min(330,s.v+75);tone(260+s.v*.6,.1,.08)}
  })
 }

 // ---------- งานระหว่างทาง ----------
 function lotus(done){fold({title:'พับกลีบบัวกระดาษ',goal:'ดอกบัวใช้บูชาพระและแทนความเคารพ พับกลีบต้นแบบก่อน แล้วติดกาวให้ครบดอก',paper:['#ffc2d1','#ee86a4'],poly:[[0,-1],[1,0],[0,1],[-1,0]],steps:folds.petal,scale:118,done:()=>{
  let pos=n=>range(n).map(i=>{let a=i*TAU/n;return [300+Math.sin(a)*66,160-Math.cos(a)*66]}),pet=(x,y,on,c)=>on?at(300,160,L('M0 0Q-30 -40 0 -104Q30 -40 0 0Z',c,'#c2577a',2),Math.atan2(x-300,160-y)*180/PI):''
  taps({title:'ติดกลีบบัว',goal:'ทากาวแล้ววางกลีบสลับชั้น',bg:()=>table,phases:[{say:'วางกลีบชั้นนอก',spots:pos(8),r:20,art:(x,y,on)=>pet(x,y,on,'#ffc2d1')},{say:'วางกลีบชั้นใน',spots:pos(5).map(([x,y])=>[300+(x-300)*.6,160+(y-160)*.6]),r:18,art:(x,y,on)=>on?at(300,160,L('M0 0Q-22 -30 0 -74Q22 -30 0 0Z','#ee86a4','#a83e62',2),Math.atan2(x-300,160-y)*180/PI):''},{say:'ติดเกสรสีทอง',spots:[[300,160]],r:26,art:(x,y,on)=>on?C(x,y,18,'#f3bf45','stroke="#a5672f" stroke-width="2"')+range(6).map(i=>C(x+Math.sin(i)*9,y+Math.cos(i)*9,2.5,'#8a5a1f')).join(''):''}],done})}})}
 function garland(done){
  let plan=[0,0,1,0,0,1,0,2],st={n:0},c=[['มะลิ','#fffdf2'],['กุหลาบ','#d8415f'],['ดาวเรือง','#f2a532']],dot=(x,y,i,r=15)=>C(x,y,r,c[i][1],'stroke="#7a5a2c" stroke-width="1.6"')+range(5).map(k=>C(x+Math.sin(k*1.26)*r*.45,y+Math.cos(k*1.26)*r*.45,r*.3,'#ffffff55')).join('')
  Desk.run({st,title:'ร้อยมาลัยดอกไม้',goal:'ใช้ดอกไม้ที่เก็บมาร้อยตามแบบของมะลิ',tip:'ดูลำดับดอกไม้ในแบบแถวบน',say:s=>'<b>ดอกที่ '+Math.min(8,s.n+1)+'/8</b> ร้อยดอก'+c[plan[Math.min(7,s.n)]][0],
   draw:s=>table+X(70,54,'แบบ',18)+plan.map((v,i)=>dot(130+i*56,48,v,i===s.n?19:13)).join('')+L('M80 '+150+'Q300 250 520 150','none','#7a5a2c',4)+plan.slice(0,s.n).map((v,i)=>{let t=(i+1)/9;return dot(80+440*t,150+200*t*(1-t),v,20)}).join('')+c.map(([n],i)=>Q('f'+i,R(120+i*130,262,110,66,'#c18b4b','rx="14" stroke="#7a5226" stroke-width="3"')+range(5).map(k=>dot(145+i*130+k*15,276+(k%2)*8,i,11)).join('')+X(175+i*130,319,n,16,'#fff'),i===plan[s.n],'ดอก'+n)).join(''),
   hit:(id,s)=>{let i=+id[1];if(s.n>7)return;if(i!==plan[s.n])return Mat.msg('แบบตรงนี้เป็นดอก'+c[plan[s.n]][0]);Desk.good('',500+s.n*50);if(++s.n===8)setTimeout(()=>{if(Desk.o?.st===s)Desk.end(done)},800)}})
 }
 function archery(done){
  let facts=['พระนารายณ์ลงมาเกิดเรียกว่า อวตาร','ปางอวตารปางหนึ่งคือ พระราม','พระรามใช้ศรเป็นอาวุธ','พระมหากษัตริย์ราชวงศ์จักรีในภาษาอังกฤษใช้ King Rama','คำนี้มาจากพระนาม “พระราม”'],st={aim:300,t:0,hit:0,shots:12,arrow:null}
  let pos=(s,i)=>[130+i*170+Math.sin(s.t*(.9+i*.25)+i*2)*62,92+i%2*26]
  Desk.run({st,title:'ซ้อมยิงธนูแบบพระราม',goal:'เล็งให้ตรงเป้าที่ลานซ้อม ยิงโดนครั้งหนึ่งจะรู้เรื่องพระรามหนึ่งเรื่อง',tip:'เผื่อระยะไปข้างหน้าเป้าเล็กน้อย เพราะลูกศรใช้เวลาเดินทาง',keysText:'ขยับเมาส์เล็งแล้วคลิก • หรือใช้ลูกศรซ้ายขวาเล็ง แล้วกด Space bar',say:s=>'<b>โดนเป้า '+s.hit+'/5</b> ลูกศรเหลือ <em>'+s.shots+'</em>',
   draw:s=>sky('#bfe3ec','#8fb56a',150)+range(8).map(i=>L('M'+(i*80+20)+' 150l-20 0l20 -54l20 54z','#4f8a5a')).join('')+[0,1,2].map(i=>{let [x,y]=pos(s,i);return R(x-3,y,6,96,'#7a5226')+[[34,'#fff6df'],[25,'#c6402e'],[15,'#fff6df'],[7,'#e8b444']].map(([r,c])=>C(x,y,r,c,'stroke="#7a5226"')).join('')}).join('')+at(s.aim,300,L('M-50 0Q0 -44 50 0','none','#8a4a26',7)+(s.arrow?L('M-50 0H50','none','#fff',2):L('M-50 0L0 22L50 0','none','#fff',2)+L('M0 22V-46','none','#5a2413',5)+L('M-7 -42L0 -58L7 -42Z','#8d9aa0')))+(s.arrow?at(s.arrow[0],s.arrow[1],L('M0 26V-20','none','#5a2413',5)+L('M-7 -18L0 -34L7 -18Z','#8d9aa0')):'')+C(s.aim,40,5,'#c23b2288')+Q('shoot',R(0,0,600,340,'#fff0'),true,'ยิง'),
   move:(x,y,s)=>{s.aim=Math.max(40,Math.min(560,x))},keys:(c,s)=>{s.aim=Math.max(40,Math.min(560,s.aim+(/Right|KeyD/.test(c)?16:-16)))},
   tick:(dt,s)=>{s.t+=dt;if(s.arrow){s.arrow[1]-=dt*620;for(let i=0;i<3;i++){let [x,y]=pos(s,i);if(Math.abs(s.arrow[0]-x)<34&&Math.abs(s.arrow[1]-34-y)<22){s.arrow=null;Mat.msg('🎯 '+facts[s.hit]);s.hit++;tone(620,.3);if(s.hit===5)setTimeout(()=>{if(Desk.o?.st===s)Desk.end(done)},1500);return}}if(s.arrow[1]<-20){s.arrow=null;if(s.shots<=0&&s.hit<5){s.shots=8;Mat.msg('ครูรามเติมลูกศรให้อีก 8 ดอก ลองใหม่ได้เลย')}}}},
   hit:(id,s)=>{if(s.arrow||s.hit>=5||s.shots<=0)return;s.shots--;s.arrow=[s.aim,280];tone(240,.12,.12)}
  })
 }
 function khon(done){
  let dirs=[['บน','▲',300,70],['ซ้าย','◀',150,170],['ขวา','▶',450,170]],lives=hasGear('shield')?6:3,st={n:0,now:1,left:2.4,life:lives,pose:-1}
  let man=(x,c,m,flip,arm)=>at(x,246,L('M-16 0L-8 -46H8L18 0','none',c,14)+L('M-18 -46H18L14 -100H-14Z',c,'#5a2413',2)+C(0,-116,17,m,'stroke="#5a2413" stroke-width="2"')+L('M-14 -126L0 -164L14 -126Z','#e8b444','#8a5a1f',2)+L('M12 -92L'+[40,64,46][arm]+' '+[-128,-94,-64][arm],'none',c,10)+L('M'+[40,64,46][arm]+' '+[-128,-94,-64][arm]+'l'+['10 -58','54 -8','40 30'][arm],'none','#d7a96c',7),0,1).replace('scale(1)','scale('+(flip?-1:1)+' 1)')
  Desk.run({st,title:'ซ้อมโขนยกรบ',goal:'คณะโขนซ้อมชุดพระรามข้ามสมุทรและยกรบ คู่ซ้อมจะบอกทิศที่ฟันมา ยกดาบไม้รับให้ทัน',tip:'ดูลูกศรสีทอง แล้วกดทิศเดียวกันก่อนวงเวลาหมด',keysText:'คลิกทิศที่เรืองแสง หรือกดลูกศร ↑ ← →',say:s=>'<b>ท่าที่ '+Math.min(8,s.n+1)+'/8</b> รับด้าน'+dirs[s.now][0]+' • พลาดได้อีก <em>'+s.life+'</em>',
   draw:s=>R(0,0,600,340,'#5a2430')+R(0,246,600,94,'#c98f4e')+R(0,0,600,24,'#e8b444')+man(236,'#3f7f5a','#dfe9d0',false,s.pose<0?0:s.pose)+man(364,'#a63a2a','#3b8a55',true,s.now)+dirs.map(([n,a,x,y],i)=>Q('d'+i,C(x,y+(i?80:0)-(i?0:14),30,i===s.now?'#ffd34f':'#fff3','stroke="#fff3d3" stroke-width="3"')+X(x,y+(i?90:10)-(i?0:14),a,28,i===s.now?'#5a2413':'#fff3d3'),false,'รับด้าน'+n)).join('')+R(150,312,300,12,'#0005','rx="6"')+R(150,312,Math.max(0,300*s.left/s.max||0),12,'#ffd34f','rx="6"'),
   tick:(dt,s)=>{s.max??=2.4;if(s.n>=8)return;s.left-=dt;if(s.left<=0)fail(s,'ช้าไปนิด ลองจับจังหวะใหม่')},
   keys:(c,s)=>{let i=/Up|KeyW/.test(c)?0:/Left|KeyA/.test(c)?1:/Right|KeyD/.test(c)?2:-1;if(i>=0)press(i,s)},hit:(id,s)=>press(+id[1],s)
  })
  function fresh(s){s.now=(s.now+1+Math.floor(Math.random()*2))%3;s.max=s.left=Math.max(1.2,2.4-s.n*.13)}
  function fail(s,t){tone(170,.25);s.life--;Mat.msg(t);if(s.life<0){s.n=0;s.life=lives;Mat.msg('พักหายใจแล้วเริ่มท่าแรกใหม่'+(hasGear('shield')?'':' • โล่หวายจากร้านช่วยให้พลาดได้มากขึ้น'))}fresh(s)}
  function press(i,s){if(s.n>=8)return;s.pose=i;if(i!==s.now)return fail(s,'คู่ซ้อมฟันมาทาง'+dirs[s.now][0]);tone(880,.12,.12,'square');Mat.msg('รับได้พอดี');if(++s.n===8)setTimeout(()=>{if(Desk.o?.st===s)Desk.end(done)},700);else fresh(s)}
 }
 function garden(done){let sp=[[110,220],[205,220],[300,220],[395,220],[490,220]];taps({title:'ปลูกดาวเรืองริมทาง',goal:'ดอกสีเหลืองเป็นสีวันพระราชสมภพของในหลวงรัชกาลที่ ๙ ช่วยตาปลูกให้เต็มแปลง',bg:()=>sky('#bfe3ec','#8fb56a',170)+R(50,196,500,74,'#8a5632','rx="16"')+C(530,54,28,'#ffd34f'),
  phases:[{say:'ใช้จอบขุดหลุม',spots:sp,hz:170,art:(x,y,on)=>on?E(x,y+8,24,9,'#4f2d16'):''},{say:'วางต้นกล้าลงหลุม',spots:sp,art:(x,y,on)=>on?L('M'+x+' '+(y+8)+'V'+(y-20)+'M'+x+' '+(y-6)+'q-14 -4 -16 -14M'+x+' '+(y-8)+'q14 -4 16 -14','none','#4f8f3f',5):''},{say:'รดน้ำให้ดอกบาน',spots:sp,hz:620,art:(x,y,on)=>on?range(8).map(i=>C(x+Math.sin(i*.785)*13,y-32+Math.cos(i*.785)*13,8,'#f7b62f')).join('')+C(x,y-32,10,'#e58b2a'):''}],done})}
 function fishes(done){
  let st={food:[],n:0,f:range(7).map(i=>({x:80+i*70,y:120+(i*53)%160,c:['#f08a4b','#ffd34f','#fff','#e0563f'][i%4],a:0}))}
  Desk.run({st,title:'ให้อาหารปลา',goal:'พักเหนื่อยริมสระ โปรยอาหารทีละน้อย รอให้ปลาว่ายมากิน',tip:'แตะผิวน้ำตรงที่อยากโปรย แล้วรอปลา',keysText:'คลิกผิวน้ำเพื่อโปรยอาหาร • หรือกด Space bar',say:s=>'<b>ปลากินแล้ว '+s.n+'/6</b> โปรยทีละน้อย น้ำจะได้ไม่เสีย',
   draw:s=>R(0,0,600,340,'#3a97a8')+range(9).map(i=>E((i*137)%600,(i*71)%340,34,5,'#ffffff22')).join('')+[[60,60],[540,70],[520,290],[80,300]].map(([x,y])=>E(x,y,42,22,'#4d9a63','stroke="#35733f" stroke-width="2"')+C(x+10,y-6,10,'#f59ab4')).join('')+Q('w',R(0,0,600,340,'#fff0'),false,'ผิวน้ำ')+s.food.map(p=>range(5).map(k=>C(p[0]+Math.sin(k*2)*8,p[1]+Math.cos(k*2)*8,3,'#e9cf98','pointer-events="none"')).join('')).join('')+s.f.map(f=>'<g pointer-events="none">'+at(f.x,f.y,E(0,0,20,9,f.c)+L('M-16 0L-32 -9V9Z',f.c)+C(12,-2,2,'#222'),f.a)+'</g>').join(''),
   key:s=>{if(s.food.length<3)s.food.push([200+Math.random()*200,110+Math.random()*120])},
   hit:(id,s,p)=>{if(s.food.length>=3)return Mat.msg('รอให้ปลากินหมดก่อน');if(p[0]){s.food.push(p);tone(1000,.08)}},
   tick:(dt,s)=>{let now=performance.now()*.001;s.f.forEach((f,i)=>{let t=s.food[0]||[300+Math.sin(now*.3+i)*230,170+Math.cos(now*.4+i*2)*110],dx=t[0]-f.x,dy=t[1]-f.y,d=Math.hypot(dx,dy)||1,v=(s.food[0]?120:40)*dt;f.x+=dx/d*Math.min(v,d);f.y+=dy/d*Math.min(v,d);f.a=Math.atan2(dy,dx)*180/PI;if(s.food[0]&&d<14){s.food.shift();s.n++;tone(760,.1);if(s.n===6)setTimeout(()=>{if(Desk.o?.st===s)Desk.end(done)},700)}})}
  })
 }
 function mask(done){
  let cols=[['เขียว','#3b8a55'],['ทอง','#e8b444'],['ขาว','#fffaf0'],['แดง','#c23b2c'],['ดำ','#2a1710']],part=[['ใบหน้า',0],['มงกุฎ',1],['ลูกตา',2],['ริมฝีปาก',3],['คิ้ว',4]],st={c:0,on:{}}
  Desk.run({st,title:'ลงสีหัวโขนทศกัณฐ์',goal:'ช่างใช้สีบอกตัวละคร ผู้ชมจึงรู้ทันทีว่าเป็นใคร เลือกสีแล้วแต้มตามแบบ',tip:'หน้าเขียว มงกุฎทอง ตาขาว ปากแดง คิ้วดำ',keysText:'เลือกสีด้านล่าง แล้วคลิกส่วนของหัวโขน',say:s=>{let p=part.find((_,i)=>s.on[i]==null);return '<b>'+Object.keys(s.on).length+'/5</b> '+(p?p[0]+'ใช้สี'+cols[p[1]][0]:'สวยครบทุกส่วน')},
   draw:s=>{let f=i=>s.on[i]!=null?cols[s.on[i]][1]:'#f3e6cc',o='stroke="#5a2413" stroke-width="3"';return table+Q('m1',L('M218 118L238 74L262 86L284 44L300 8L316 44L338 86L362 74L382 118Z',f(1),'#5a2413',3),s.on[1]==null&&s.c===1,'มงกุฎ')+Q('m0',E(300,166,82,72,f(0),o),s.on[0]==null&&s.c===0,'ใบหน้า')+Q('m2',E(268,156,21,17,f(2),o)+E(332,156,21,17,f(2),o)+C(268,157,7,'#2a1710')+C(332,157,7,'#2a1710'),s.on[2]==null&&s.c===2,'ลูกตา')+Q('m4',L('M242 134Q266 112 290 132L286 140Q266 126 246 142ZM358 134Q334 112 310 132L314 140Q334 126 354 142Z',f(4),'#5a2413',2),s.on[4]==null&&s.c===4,'คิ้ว')+Q('m3',L('M256 200Q300 184 344 200Q300 240 256 200Z',f(3),'#5a2413',3)+L('M268 200l6 -16l8 14M332 200l-6 -16l-8 14','#fffaf0','#5a2413',2),s.on[3]==null&&s.c===3,'ริมฝีปาก')+cols.map(([n,c],i)=>Q('c'+i,C(150+i*75,296,s.c===i?27:21,c,'stroke="'+(s.c===i?'#ffd34f':'#fff')+'" stroke-width="5"'),false,'สี'+n)).join('')},
   hit:(id,s)=>{let i=+id[1];if(id[0]==='c'){s.c=i;tone(500+i*50,.1);return}if(part[i][1]!==s.c)return Mat.msg(part[i][0]+'ของทศกัณฐ์ใช้สี'+cols[part[i][1]][0]);if(s.on[i]!=null)return;s.on[i]=s.c;Desk.good('');if(Object.keys(s.on).length===5)setTimeout(()=>{if(Desk.o?.st===s)Desk.end(done)},1100)}
  })
 }
 function sweep(done){
  let st={x:300,y:170,leaf:range(18).map(i=>[50+(i*89)%400,50+(i*61)%240,i*40]),n:0}
  Desk.run({st,title:'กวาดลานด้วยใจอาสา',goal:'ช่วงงานพระบรมศพมีประชาชนจำนวนมากมาเป็นจิตอาสา กวาดใบไม้ไปรวมที่กองด้านขวา',tip:'ลากไม้กวาดจากซ้ายไปขวา ใบไม้จะไหลตาม',keysText:'กดค้างแล้วลากไม้กวาดไปทางขวา • หรือกด Space bar กวาดทีละใบ',say:s=>'<b>เก็บแล้ว '+s.n+'/18 ใบ</b> กวาดไปที่กองด้านขวา',
   draw:s=>R(0,0,600,340,'#e2cfa3')+range(12).map(i=>L('M'+(i*55)+' 0V340M0 '+(i*55)+'H600','none','#cdb685',2)).join('')+E(552,170,44,130,'#b98a4a88')+range(s.n).map(i=>at(552+Math.sin(i*2)*24,170+Math.cos(i*3)*90,L('M0 -9Q8 0 0 9Q-8 0 0 -9Z',['#d9822b','#c25a24','#e0b03a'][i%3],'#7a4a1c',1),i*50)).join('')+s.leaf.map(([x,y,a],i)=>at(x,y,L('M0 -13Q11 0 0 13Q-11 0 0 -13Z',['#d9822b','#c25a24','#e0b03a'][i%3],'#7a4a1c',1.5),a)).join('')+at(s.x,s.y,L('M0 -8L-46 -96','none','#8a5a2b',7)+L('M-14 -14L14 -20L26 24Q0 34 -18 26Z','#c79b4e','#7a5226',2)),
   down:(x,y,s)=>{s.drag=true;s.x=x;s.y=y},up:(x,y,s)=>{s.drag=false},
   move:(x,y,s)=>{let dx=x-s.x,dy=y-s.y;s.x=x;s.y=y;if(!s.drag)return;s.leaf=s.leaf.filter(l=>{if(Math.hypot(l[0]-x,l[1]-y)<42){l[0]+=dx*1.25+Math.sign(dx)*2;l[1]+=dy*.8;l[2]+=dx;l[0]=Math.max(20,l[0]);l[1]=Math.max(20,Math.min(320,l[1]))}if(l[0]>512){s.n++;tone(400+s.n*20,.07);return false}return true});check(s)},
   key:s=>{if(s.leaf.length){s.leaf.pop();s.n++;tone(400+s.n*20,.07);check(s)}}
  })
  function check(s){if(s.n>=18&&!s.busy){s.busy=true;setTimeout(()=>{if(Desk.o?.st===s)Desk.end(done)},700)}}
 }
 return {wordsTask,meru,faiths,calendar,sandalwood,tuneIn,drumClock,stages,kong,house,hall,farm:i=>farms[i](),lotus,garland,archery,khon,garden,fishes,mask,sweep,fold,folds,sentences}
})()
