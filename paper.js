const paperSpots=[[-2.32,2.86],[2.32,2.86],[0,-11.38],[-3.86,-18.87],[3.86,-18.87],[-3.86,-23.84],[3.86,-23.84],[-3.86,-28.82],[3.86,-28.82],[-3.86,-33.84]]
const paperLabels=['กง • เต๊ก','ต่อพระตำหนัก','ศาลาเริง','ไร่ขาดน้ำ','บ่อออกซิเจนต่ำ','น้ำไหลแรง','อาชีพบนดอย','พลังงานจากพืช','ดินถูกชะล้าง','หัวมันบนตาชั่ง']
const paperNames=['ฝนหลวง','กังหันน้ำชัยพัฒนา','ฝายชะลอน้ำ','โครงการหลวง','ไบโอดีเซล','หญ้าแฝก','ชั่งหัวมัน']
const paperLines={"68":"เห็นเปียโนตัวนี้ไหม เล็กขนาดนี้ ช่างยังทำสมุดโน้ตให้ด้วยนะ","69":"ครอบครัวอากงระลึกถึงในหลวงรัชกาลที่เก้า เรามาดูวิธีที่ช่างถ่ายทอดความคิดถึงกัน","70":"ดูรอยพับสิ เจ้าตัวนี้เป็นงานกระดาษ ลองจับแผ่นข้าง ๆ ดู","75":"แผ่นไหนหมายถึงการลงมือทำ ลองวางบนรูปมือดูสิ","76":"เต๊กสื่อถึงบุญกุศล ลองฟังอีกแผ่นดูนะ","77":"ใช่แล้ว กงคือการกระทำ ทีนี้อีกแผ่นจะเข้าคู่กับอะไร","78":"คนทำพิธีนี้ตั้งใจทำบุญให้ผู้ล่วงลับ เป็นวิธีหนึ่งที่เขาแสดงความกตัญญู","79":"ตามความเชื่อนี้ เขาเผาของจำลองเพื่อส่งให้ผู้ที่จากไป","83":"ในเล่มเล่าถึงวัดจีนนิกายกับอนัมนิกาย แต่ละครอบครัวมีวิธีอุทิศบุญต่างกัน","84":"นี่คือที่จัดพิธีถวายพระบรมศพรัชกาลที่เก้า หนังสือบันทึกไว้ห้าครั้ง","85":"เล่มนี้พาไปดูหุ่นในสุสานโบราณ ก่อนเล่าถึงการใช้กระดาษทำของจำลอง","91":"ช่างต้องดูของจริงให้ละเอียดก่อนทำของจิ๋ว มาช่วยอากงต่อพระตำหนักเปี่ยมสุขที","95":"ถ้าเราเดินเข้าทางนี้ เห็นช่องประตูไหม ลองหมุนดูอีกด้านนะ","97":"พระตำหนักเปี่ยมสุขอยู่ที่วังไกลกังวล หัวหิน ส่วนพิธีจัดในกรุงเทพฯ จำสองที่นี้ได้ไหม","99":"กล้องส่องทางไกลช่วยมองพื้นที่ไกล ๆ หนังสือใส่รายละเอียดนี้ไว้ในห้องทรงงาน","100":"เก็บไว้ก่อนได้นะ เดี๋ยวเราจะเจอกันอีกทีที่เปียโน","101":"แถวนี้มีสองตัวที่ช่างปั้นขึ้นมา ลองหาดูว่าคู่ไหน","102":"ตรงนี้ยังเห็นรอยพับ ลองมองหาผิวโค้งที่ปั้นขึ้นดู","103":"คุณทองแดงกับคุณหลวงแจ่มคู่นี้ปั้นจากดินญี่ปุ่นนะ ช่างเลือกวัสดุให้เข้ากับงาน","105":"ทีนี้ลองเข้าไปดูข้างในกันไหม","112":"ลองดึงแถบกระดาษดู พื้นเดียวกันนี้เปลี่ยนไปทำอะไรได้บ้าง","113":"ที่นี่คือศาลาเริง เคยใช้ทรงกีฬาด้วยนะ","114":"บางโอกาสก็ใช้เป็นที่พระราชทานเลี้ยง","118":"ช่างทำสมุดจิ๋วไว้ด้วย เธอจะวางไว้ตรงไหน","119":"จำสมุดที่เธอเก็บได้ไหม ลองหาที่วางให้มันที","120":"กล้องบนโต๊ะใช้มองไกล แต่คนเล่นต้องมองโน้ตได้ตอนมืออยู่บนคีย์นะ","121":"ถ้าเรานั่งทับสมุด จะมองเห็นโน้ตไหมนะ","122":"ใช่เลย แค่สมุดเล่มจิ๋วก็ชวนให้นึกถึงพระปรีชาสามารถด้านดนตรี","123":"ยังมีผู้ฟังเงียบ ๆ อีกหนึ่งตัว เห็นหูเล็ก ๆ คู่นั้นไหม","124":"กลุ่มนี้คือวงแจ๊สจ้ะ ผู้ฟังที่เราตามหาอยู่สูงกว่าคีย์เปียโนนิดหนึ่ง","125":"เจอแล้ว นี่คือคุณติโต ในภาพที่หนังสือเล่าถึง คุณติโตนั่งอยู่บนหลังเปียโน","126":"หนังสือเล่าว่าในหลวงรัชกาลที่เก้าทรงพระราชนิพนธ์เพลงไว้ถึงสี่สิบแปดเพลง","128":"ถ้าช่างอยากเล่าว่าพระองค์ทรงช่วยผู้คน เขาจะทำอะไรเพิ่มดีนะ","141":"สองฝั่งนี้มีเมฆต่างกัน ตรงไหนน่าจะมีโอกาสช่วยไร่ที่ขาดน้ำได้","142":"มองหาความชื้นกับเมฆที่เหมาะก่อนนะ เครื่องบินอย่างเดียวทำให้ฝนตกไม่ได้","143":"นี่คือแนวคิดของฝนหลวง ต้องดูสภาพอากาศก่อนช่วยพื้นที่แห้งแล้ง","146":"น้ำบ่อนี้มีออกซิเจนน้อย จะทำอย่างไรให้น้ำสัมผัสอากาศมากขึ้น","147":"ฝายช่วยชะลอน้ำไหล แต่บ่อนี้น้ำนิ่ง ลองหาชิ้นที่ตักน้ำขึ้นมาได้","148":"นี่คือกังหันน้ำชัยพัฒนา น้ำที่กระจายลงมาช่วยเติมออกซิเจนให้บ่อ","151":"เห็นเม็ดดินไหลตามน้ำไหม เราจะช่วยให้น้ำไหลช้าลงตรงไหน","152":"ลองหมุนแนวฝายให้ขวางทางน้ำดู","153":"ฝายช่วยชะลอน้ำและดักตะกอนบางส่วนไว้ตรงนี้","156":"ถ้าอยากปลูกพืชให้มีรายได้ และยังเก็บป่าไว้ เราเลือกแปลงไหนดี","157":"แปลงเดิมตรงนี้ยังมีที่ ลองดูว่าปลูกอะไรได้บ้าง","158":"โครงการหลวงส่งเสริมอาชีพบนพื้นที่สูง ช่วยให้ชุมชนมีทางเลือกแทนการปลูกฝิ่น","161":"พืชชนิดไหนในถาดนี้ให้น้ำมันที่นำไปผลิตเชื้อเพลิงได้","162":"ชิ้นนี้เกี่ยวกับลำธาร ลองดูว่าพืชชนิดไหนมีน้ำมัน","163":"น้ำมันพืชผ่านกระบวนการจึงเป็นไบโอดีเซล ใช้เป็นพลังงานทดแทนได้","166":"เวลาฝนตก ดินสีน้ำตาลไหลไปกับน้ำ เราจะช่วยยึดดินได้อย่างไร","167":"ลองให้แถวหญ้าพาดขวางทางที่น้ำไหลลงมาสิ","168":"รากหญ้าแฝกช่วยยึดดิน แนวหญ้าช่วยชะลอน้ำและกรองตะกอน","171":"มีตาชั่งอยู่ในแปลงเกษตรด้วย ลองเอาหัวมันเทศขึ้นวางดูสิ","172":"ชั่งได้เหมือนกัน แต่ชิ้นไหนจะงอกได้ล่ะ","173":"เล่มนี้เล่าว่าหัวมันเทศที่งอกบนตาชั่งเป็นที่มาของชื่อชั่งหัวมัน","174":"ที่อำเภอท่ายาง จังหวัดเพชรบุรี มีแปลงตัวอย่างให้เกษตรกรเรียนรู้","176":"ถ้าเก็บไว้เผื่อซ่อมงานวันหน้า เธอคิดว่าเรากำลังเตรียมรับอะไรอยู่","178":"พอประมาณ มีเหตุผล และเตรียมรับการเปลี่ยนแปลง ต้องอาศัยทั้งความรู้และคุณธรรม","181":"พอเราพับกระดาษเก็บ สิ่งไหนที่เธอยังอยากเล่าให้เพื่อนฟัง","183":"เล่มเล็กนิดเดียว แต่เธอก็เห็นแล้วว่าช่างตั้งใจเก็บเรื่องดนตรีไว้แค่ไหน","184":"เธอจำได้ทั้งของที่ช่างทำและคนที่ได้ประโยชน์จากน้ำที่ดีขึ้น","185":"เธอมองไปถึงรากที่อยู่ใต้ดินด้วย นั่นละรายละเอียดที่ทำให้เราเข้าใจงานชิ้นนี้"}
const experiments=[
 [['ฟ้าโปร่ง','เมฆชื้นเหนือไร่'],[1],'ดูผลที่แปลง','มองหาเมฆด้านขวาและแปลงใต้เมฆ','เมฆพัฒนาและเกิดฝนได้เมื่อสภาพอากาศเหมาะสม ผลจริงขึ้นกับหลายปัจจัย'],
 [['ฝาย','หญ้าแฝก','กังหันลอยน้ำ'],[2],'หมุนกังหัน','มองหาซองตักน้ำที่หมุนได้','ซองตักน้ำขึ้นแล้วปล่อยให้กระจาย ออกซิเจนเพิ่มขึ้น น้ำยังไม่ใช่น้ำดื่ม'],
 [['ขวางลำห้วย','ขนานลำน้ำ'],[0],'ปล่อยน้ำ','ลองขวางทางไหลจากต้นน้ำลงมา','น้ำยังไหลผ่านได้ เม็ดดินส่วนหนึ่งตกค้างเหนือแนวฝาย'],
 [['ปลูกในป่า','พืชเมืองหนาวในแปลงเดิม'],[1],'ส่งผลผลิตเข้าตะกร้า','บนดอยอากาศเย็น ใช้แปลงเดิมเพื่อรักษาป่า','เมื่อมีพืชที่เหมาะกับพื้นที่และตลาดรับซื้อ ชุมชนมีรายได้โดยรักษาพื้นที่ป่า'],
 [['ปาล์มน้ำมัน','ก้อนหิน','เมล็ดทานตะวัน'],[0,2],'ผ่านกระบวนการผลิต','มองหาพืชที่นำมาสกัดน้ำมันได้','พืชให้น้ำมัน → กระบวนการผลิต → เชื้อเพลิงทดแทน'],
 [['แนวตามน้ำ','แนวระดับขวางลาด'],[1],'ทดลองฝนและดูราก','มองทางลาดแล้ววางแถวหญ้าขวางทางน้ำ','รากยึดดินไว้ใต้แนวแฝก แถวหญ้าช่วยชะลอน้ำและกรองตะกอน'],
 [['หัวมันเทศ','ตุ้มน้ำหนัก'],[0],'หมุนเวลา','ชิ้นไหนมีชีวิตและงอกได้','ที่อำเภอท่ายาง จังหวัดเพชรบุรี มีแปลงตัวอย่างให้เกษตรกรเรียนรู้']
]
const P={
 index:-1,active:false,
 enter(){
 stopFitting();leaveStory();if(zone>=0)eventLog('ออก');destroyWorld();zone=2;closeBox();tools();startTune()
 this.d=visitor.flags.folds??={pairs:0,turn:2,wall:0,done:[],phase:Array(7).fill(0),paper:true}
 let d=this.d;this.index=0;this.active=false;this.ending=false;this.opening=true;this.fixed=!!d.fixed;this.resetLocal()
 stage.innerHTML='<canvas class="walk" id="atelier" aria-label="เรือนช่าง อากงชุน"></canvas><div id="paperStill" hidden></div>'
 hud.innerHTML='<div id="pins"></div><div id="foldBar"></div><div id="foldTalk"></div><div id="foldNav"></div>'
 let el=$('#atelier'),r
 try{r=renderer(el)}catch{el.hidden=true;$('#paperStill').hidden=false;$('#paperStill').innerHTML=paperDoll([1,0,6,0,0,2,0,2,0])+paperDoll(visitor.look||defaultLook)}
 if(r)this.init(el,r)
 installHUD();this.open(0);eventLog('เข้า');this.fx();syncState()
 },
 resetLocal(){Object.assign(this,{wrong:'',errors:0,hint:false,held:'',zoom:1,yaw:0,tilt:0,layer:'jazz',part:'',before:false,point:'',actions:[],arrival:null,aim:null,stamp:0})},
 fx(kind=0){
 if(muted)return
 try{let a=audioCtx;if(!a?.createBuffer)return
 let len=Math.floor(a.sampleRate*(kind===1?.65:.32)),buf=a.createBuffer(1,len,a.sampleRate),v=buf.getChannelData(0)
 for(let j=0;j<len;j++)v[j]=(Math.random()-.5)*Math.sin(j/len*PI)*(.32+.68*Math.sin(j/len*12)**2)
 let src=a.createBufferSource(),g=a.createGain(),filter=a.createBiquadFilter()
 filter.type='bandpass';filter.frequency.value=kind===1?790:kind===2?3820:1850;g.gain.value=.22*fxVolume;src.buffer=buf;src.connect(filter);filter.connect(g);g.connect(a.destination);src.start()
 if(!kind)setTimeout(()=>{if(zone===2&&!muted)P.fx(2)},197)
 }catch{}
 },
 splash(){
 if(muted)return
 for(let k=0;k<10;k++)setTimeout(()=>{if(zone===2&&!muted)tone(440+Math.random()*530,.11,.047)},k*87)
 },
 get w(){return world?.paper?world:null},
 stampIt(i){let k=8+i;if(!visitor.done.includes(k)){win(k);visitor.done.push(k);eventLog('ผ่านกิจกรรม');refreshHUD()}save()},
 speak(line){
 this.line=paperLines[line]||line;this.stamp=performance.now();this.render()
 narrator(this.line)
 },
 call(line,actions,tip,tag=''){
 this.actions=actions;this.tip=tip||'สังเกตชิ้นงานตรงหน้า แล้วลองลงมือดูนะ';this.point=tag
 if(Mat.opened)Mat.close();this.sync();this.speak(line);save();if(Mat.kind())Mat.paper()
 },
 render(){
 if(zone!==2)return
 let d=this.d,i=this.index,active=this.active,bar=$('#foldBar')
 let marks=[0,1,2,3].map(j=>btn(visitor.done.includes(8+j)?'◆':'◇','P.go('+(j===3?4:j)+')',(!this.opening&&j===Math.min(i,3))?'active':'','aria-label="จุด '+(j+1)+' '+stations[8+j]+'" title="'+stations[8+j]+'"')).join('')
 bar.innerHTML='<b>'+(this.ending?'พับเก็บความทรงจำ':this.opening?'วิเศษสุดเครื่องกระดาษ':i>=3&&d.done.includes(i-3)?paperNames[i-3]:paperLabels[i])+'</b><div>'+marks+'</div>'+btn('แผนที่','P.map()','sm')+btn('กลับเมือง','lobby()','sm')
 $('#foldTalk').hidden=!active
 if(active){
 let action=Mat.kind()?btn("เปิดโต๊ะกิจกรรม","Mat.paper()","main"):this.actions.map(([n,k],j)=>btn(n,'P.pick('+j+')',j===0&&this.actions.length<3?'main':'','data-fold="'+j+'"')).join('')
 let ctr=(c,k,n)=>btn(c,k,'sm','aria-label="'+n+'" title="'+n+'"')
 $('#foldTalk').innerHTML='<div class="foldLine"><strong>อากงชุน</strong>'+ctr('↻','P.replay()','ฟังซ้ำ')+ctr('◼','silenceStory()','หยุดเสียง')+ctr('✧','P.clue()','ขอคำใบ้')+ctr('ก','P.font()','ขยายคำบรรยาย')+ctr(d.hide?'เปิดคำ':'ปิดคำ','P.captions()','สลับคำบรรยาย')+'<small id="voiceHint"></small></div><div aria-live="polite" class="foldWords '+(d.big?'big':'')+'">'+(d.hide&&!muted?'':esc(this.line.replaceAll('|',' ')))+'</div><div class="foldChoices">'+action+'</div>'+(this.actions.some(a=>a[1]==='missions')?'<small>'+balanceLine()+'</small>':'')
 }
 if($('#foldPad'))$('#foldPad').hidden=active
 let nav=active?[['เดินเอง','guide=false;refreshHUD();P.walk()'],['หมุน','P.spin()'],['ขยาย','P.enlarge()']]:[['Enter • คุย','P.interact()'],['กลับโต๊ะอากง','P.find()'],['ไปจุดถัดไป','P.next()']]
 $('#foldNav').innerHTML=nav.concat(room&&active?[['ชี้ให้เพื่อน','P.pointOut()']]:[],[['สมุด','P.notes()'],['เพื่อน','groupBox()']]).map(([t,k])=>btn(t,k,'sm')).join('')
 },
 captions(){this.d.hide=!this.d.hide;this.render();save()},
 font(){this.d.big=!this.d.big;this.d.hide=false;this.render();save()},
 replay(){if(muted)soundToggle();narrator(this.line)},
 spin(){this.yaw+=.42;this.touch()},
 enlarge(){this.zoom=this.zoom<.86?1:.68;this.touch()},
 touch(){this.stamp=performance.now()},
 clue(){penalty(true);this.hint=true;this.speak(this.tip);this.flash()},
 flash(){if(this.w)this.w.flash=performance.now()+3200},
 miss(line,tag){
 penalty();this.errors++;this.wrong=tag;this.hint=this.errors>=2;this.sync();this.flash();this.speak(this.hint?this.tip:line)
 },
 open(i){
 this.ending=false;this.contributed=false;this.pending=null;this.autoDesk=false;this.index=i;this.active=true;this.resetLocal();keys={};if(this.w){this.w.goal=null;this.w.arrive=null}
 this.d.last=i;this.d.extra=0
 if(this.opening)return this.call(introText[2]+' | จะเดินเองหรือใช้นำทางก็ได้นะ',[['เปิดตัวช่วย • ดูในมืออากง','intro'],['เดินสำรวจเอง','walk'],['ดูภารกิจ','missions']],balanceLine(),'piano')
 if(i===0)return this.pair()
 if(i===1)return this.build()
 if(i===2)return this.hall()
 this.farm()
 },
 intro(){this.opening=true;this.call('ของจิ๋วในมืออากงคือเปียโนกระดาษสำหรับพิธีกงเต๊ก คำว่า กงเต๊ก มาจากสองคำ ลองเดาสิว่า กง กับ เต๊ก หมายถึงอะไร',[['ลองลากจับคู่','pair'],['ทำให้ใครเหรอ','who'],['ทำจากอะไร','made']],'ช่างทำสมุดโน้ตเล็ก ๆ มาคู่กับเปียโนด้วยนะ','piano')},
 pair(){
 this.opening=false;let d=this.d
 if(!d.returned){this.call('ลองลากแผ่นคำไปที่รูปมือกับดอกบัว แล้วช่วยอากงจัดของจำลองลงกล่อง',[['เปิดถาดอุปกรณ์','kit'],['ถามเพิ่มเติม','extra']],'กงคือการกระทำ เต๊กสื่อถึงบุญกุศล','gong');return Mat.kong()}
 return this.call('ตามความเชื่อนี้ เขาเผาของจำลองเพื่อส่งให้ผู้ที่จากไป | ช่างยังจำลองพระราชกรณียกิจ เพื่อเล่าว่าการทรงงานช่วยผู้คนอย่างไร',[['ไปโต๊ะช่าง','buildGo'],['ดูกระดานโครงการ','projects'],['ถามเพิ่ม','extra'],['ลองใหม่','again']],'กง คือการกระทำ เต๊ก สื่อถึงบุญกุศล','case')
 },
 build(){
 let d=this.d
 if(d.dogs)return this.call(105,[['ก้าวเข้าไป','inside'],['ดูจากโต๊ะ','static'],['ประกอบซ้ำ','again']],'ประตูเปิดแล้ว เลือกมุมกล้องที่ชอบได้','door')
 if(!d.correct)return this.call(91,[['หมุนแบบ 90°','turn'],['ตรวจทางเข้า','check'],['เทียบวัสดุ','material']],'เริ่มจากด้านหลัง หมุนสองครั้งให้เห็นบานประตูสีน้ำตาลตรงกลาง','door')
 if(d.wall<2)return this.call(d.wall?'อีกด้านเป็นหน้าที่ของเธอ พับให้ตั้งขึ้นเลย':'ประตูหันถูกทางแล้ว ลองพับผนังขึ้นทีละด้าน',d.wall?[['พับอีกด้าน','fold'],['วางหลังคา','early']]:[['พับผนัง','fold'],['ทำให้ดูหน่อย','demo'],['ขอลองเอง','fold']],'พับทั้งสองด้านขึ้นก่อนวางหลังคา','side')
 if(!d.roof)return this.call('ผนังพร้อมแล้ว หยิบหลังคาสีแดงมาวางกัน',[['วางหลังคา','roof'],['เทียบวัสดุ','material']],'ลากหลังคาไปที่ผนัง','roof')
 if(!d.lift)return this.call(97,[['เปิดหลังคา','lift'],['ดูหมุดสองแห่ง','places']],'หัวหินเป็นต้นแบบ พระที่นั่งดุสิตมหาปราสาทเป็นสถานที่ประกอบพิธี','roof')
 if(!d.tool){
 if(this.held)return this.call(['กล้องส่องทางไกลใช้มองพื้นที่ไกล ๆ','คอมพิวเตอร์ช่วยจัดการข้อมูล','เครื่องสื่อสารใช้ติดต่อกัน'][+this.held.slice(-1)],[['วางบนโต๊ะทรงงาน','desk'],['เลือกใหม่','clear']],'วางอุปกรณ์ที่เลือกบนโต๊ะ','door')
 return this.call('ลองหยิบของใช้สักชิ้นมาจัดบนโต๊ะทรงงาน',[['กล้อง','tool0'],['คอมพิวเตอร์','tool1'],['อุปกรณ์สื่อสาร','tool2'],...(!d.book?[['สมุดโน้ตเพลง','note']]:[])],'สมุดโน้ตใช้ที่เปียโน เลือกอุปกรณ์ทำงานสักชิ้น','tool0')}
 this.call(101,[['ส่องหลังคา','look'],['ส่องหน้าต่าง','front'],['ส่องหุ่นสุนัขคู่','dogs']],'ดูส่วนโค้งของหุ่นคู่ขวา เทียบกับขอบตัดบนหน้าต่าง','dogs')
 },
 hall(){
 let d=this.d
 if(!this.part)return this.call(112,[['ดึงแถบกีฬา','sport'],['ดึงแถบงานเลี้ยง','dine'],['ขอดูเปียโนก่อน','jazz']],'ดึงแถบทองที่พื้น หรือเลือกฉากเปียโน','sport')
 if(!d.rack&&!this.held)return this.call(d.book?119:118,[[d.book?'หยิบจากกระเป๋า':'หยิบสมุด','note'],['ดูศาลาอีกครั้ง','layers']],'สมุดต้องอยู่ระดับสายตาเมื่อเรานั่งบรรเลง','note')
 if(!d.rack)return this.call('ถ้านั่งเล่นเปียโน มืออยู่บนคีย์ สายตาจะมองสมุดที่ไหน',[['โต๊ะทรงงาน','desk'],['เก้าอี้','chair'],['ที่วางโน้ต','rack']],'เทียบเก้าอี้กับกรอบทองเหนือคีย์ ที่ไหนอ่านได้ขณะเล่น','rack')
 if(!d.cat)return this.call(123,[['หุ่นนักดนตรี','band'],['หูบนเปียโน','cat'],['ช่วยชี้','hint']],'ดูบนหลังเปียโนด้านขวาของสมุด มีหูแหลมและตาสีฟ้า','cat')
 this.call(125,[['คลี่สมุดต่อ','route'],['อยากรู้เรื่องดนตรี','music'],['เปลี่ยนฉากศาลา','layers']],'คลิกที่สมุดอีกครั้งเพื่อฟังเรื่องเพลง หรือคลี่สมุดไปลานโครงการ','cat')
 },
 farm(){
 let d=this.d,i=this.index-3,[opts,good,test,hint,why]=experiments[i],level=d.phase[i]
 if(level===2)return this.call(143+i*5,[[this.before?'ดูหลังทดลอง':'เทียบก่อนทำ','compare'],['ดูใกล้ ๆ','why'],['กระดานโครงการ','projects'],...(d.done.length>=2?[['พับเก็บและทบทวน','more']]:[])],why,'field')
 if(level===1)return this.call(['เลื่อนเครื่องบินถึงกลุ่มเมฆแล้ว ลองดูว่าเกิดอะไรขึ้น','วงล้อพร้อมแล้ว ลองหมุนให้ซองตักน้ำดู','วางฝายแล้ว ลองปล่อยน้ำให้ไหลผ่าน','ลองส่งผักจากแปลงไปที่จุดรับซื้อ','น้ำมันพืชต้องผ่านกระบวนการก่อนใช้เป็นเชื้อเพลิง','ลองดูใต้แนวหญ้าเมื่อฝนตก','เวลาผ่านไป หัวมันจะเป็นอย่างไร'][i],[[test,'test'],['ย้ายชิ้นใหม่','resetFarm']],hint,'field')
 this.call(141+i*5,opts.map((name,k)=>[name,'opt'+k]),hint,'field')
 },
 pick(i){let k=this.actions[i]?.[1];if(k)this.do(k)},
 do(k){
 if(zone!==2||!this.active)return
 this.contributed=true;if(room&&this.sharedStep(k))return this.propose(k)
 this.apply(k)
 },
 apply(k){
 let d=this.d,i=this.index,j=i-3
 this.touch();hush();this.fx(k==='chair'?2:0);this.hint=false
 let call=(...args)=>this.call(...args),again=()=>this.open(i)
 if(k==='walk'){guide=false;refreshHUD();this.opening=false;return this.walk()}
 if(k==='intro'){guide=true;refreshHUD();return this.intro()}
 if(k==='missions')return missionBoard()
 if(k==='projects')return projectBoard()
 if(k==='kit')return Mat.kong()
 if(k==='who'||k==='made'){d.open=true;this.yaw=k==='made'?.49:0;return call(k==='who'?69:70,[['ลองต่อคำ','pair'],['ถามอีกเรื่อง','intro']])}
 this.opening=false
 if(k==='hint')return this.clue()
 if(k==='again'){if(!i)Object.assign(d,{pairs:0,join:false,returned:false,kit:null});else Object.assign(d,{turn:2,correct:false,wall:0,roof:false,lift:false,tool:0,dogs:false});return again()}
 if(k==='clear'){this.held='';return i?this.build():this.pair()}
 if(!i){
 if(k==='pair'){this.yaw=0;d.open=true;d.extra=0;return this.pair()}
 if(k==='extra')return call('อยากถามอากงเรื่องไหน',[['ทุกวัดทำไหม','temples'],['กงเต๊กหลวง','royal'],['ก่อนมีงานกระดาษ','history']])
 if(['temples','royal','history'].includes(k)){d.extra=1+['temples','royal','history'].indexOf(k);return call(k==='royal'?'แตะหมุดพระที่นั่งดุสิตมหาปราสาทในกรุงเทพฯ กัน':k==='history'?85:83,k==='royal'?[['ปักหมุดพระที่นั่ง','pin'],['กลับ','pair']]:[['ถามต่อ','extra'],['กลับโต๊ะ','pair']])}
 if(k==='pin')return call(84,[['อ่านหลักฐาน','notes'],['กลับโต๊ะ','pair']])
 if(k==='buildGo')return this.go(1)
 }
 if(i===1){
 if(k==='turn'&&!d.correct){d.turn=(d.turn+1)%4;this.sync();save();return this.speak(d.turn?'ลองดูอีกด้าน เห็นประตูหรือยัง':'เห็นช่องประตูแล้ว ลองตรวจทางเข้า')}
 if(k==='check'){if(d.turn)return this.miss(95,'door');d.correct=true;return this.build()}
 if(k==='material'){d.paper=!d.paper;this.sync();save();return this.speak(d.paper?'งานกระดาษมีรอยพับ ขอบตัดบาง ลองซูมดู':'นี่คือแบบจำลองสถานที่เพื่อการศึกษา ลองเทียบความหนากับกระดาษ')}
 if(k==='early')return this.miss('หลังคายังไม่มีผนังรองรับอีกด้าน','roof')
 if(k==='demo'||k==='fold'){d.wall=Math.min(2,d.wall+1);this.build();if(k==='demo')this.speak('อากงพับให้ดูด้านเดียว อีกด้านลองทำเองนะ');return}
 if(k==='roof'){d.roof=true;return this.build()}
 if(k==='places'){d.extra=4;return call('พระที่นั่งดุสิตมหาปราสาทอยู่ในกรุงเทพฯ ส่วนพระตำหนักเปี่ยมสุขอยู่หัวหิน',[['กลับไปเปิดหลังคา','lift'],['ดูในสมุด','notes']])}
 if(k==='lift'){d.extra=0;d.lift=true;return this.build()}
 if(k==='note'){d.book=true;this.build();return this.speak(100)}
 if(k.startsWith('tool')){this.held=k;let auto=this.autoDesk;this.autoDesk=false;this.build();if(auto)this.do('desk');return}
 if(k==='desk'&&this.held){d.tool=+this.held.slice(-1)+1;this.held='';return call([0,99,'คอมพิวเตอร์ช่วยจัดการข้อมูลในห้องทรงงาน','อุปกรณ์สื่อสารช่วยให้ติดต่อกันได้'][d.tool],[['รับแว่นขยาย','glass']])}
 if(k==='glass')return this.build()
 if(k==='look'||k==='front'){this.zoom=.78;this.yaw=-.19;return this.miss(102,k)}
 if(k==='dogs'){d.dogs=true;d.lift=false;this.stampIt(1);this.zoom=.8;return call(103,[['เปิดบานประตู','gate'],['ดูชื่อทั้งคู่','dogNames']],'วัสดุนี้ระบุเฉพาะหุ่นสุนัขสองตัวในตัวอย่าง','dogs')}
 if(k==='dogNames')return call('คุณทองแดงกับคุณหลวงแจ่ม เฉพาะหุ่นคู่นี้นะที่เชิงอรรถระบุวัสดุไว้',[['ไปที่ประตู','gate']])
 if(k==='gate')return this.build()
 if(k==='static'||k==='inside'){this.transitionAt=performance.now();d.fixed=this.fixed=k==='static';d.bridge=true;save();return this.go(2)}
 }
 if(i===2){
 if(k==='sport'||k==='dine'){this.layer=k;this.foldTime=performance.now();return call(k==='sport'?113:114,[[k==='sport'?'ดึงแถบงานเลี้ยง':'ดึงแถบกีฬา',k==='sport'?'dine':'sport'],['เปิดฉากวงแจ๊ส','jazz']])}
 if(k==='jazz'||k==='layers'){this.aim=null;this.layer='jazz';this.part=k==='jazz'?'notes':'';this.foldTime=performance.now();this.zoom=1;return this.hall()}
 if(k==='note'){d.book=true;this.held='note';this.part='notes';return this.hall()}
 if(k==='desk'||k==='chair'||k==='band'){this.yaw=k==='desk'?.18:0;return this.miss(k==='desk'?120:k==='chair'?121:124,k)}
 if(k==='rack'){d.rack=true;this.held='';this.wrong='';this.yaw=0;return call(122,[['มองหาผู้ฟัง','search'],['แตะสมุด','score']],'มองด้านขวาของสมุด','cat')}
 if(k==='search'){this.part='notes';return this.hall()}
 if(k==='cat'){d.cat=true;this.stampIt(2);this.zoom=.85;this.aim='cat';return this.hall()}
 if(k==='music'||k.startsWith('jazz')){let n=k==='music'?0:(Number(k.slice(4))+1)%5;this.zoom=1;this.aim=null;this.flash();return call('ลองสังเกต'+['เปียโน','แซกโซโฟน','คลาริเน็ต','ทรัมเป็ต','กีตาร์'][n]+' ในวงจำลอง แล้วมองหารายละเอียดชิ้นถัดไป',[['เครื่องต่อไป','jazz'+n],['แตะสมุด','score'],['กลับ','search']],'สังเกตเครื่องที่อากงชี้',n?'jazz'+(n-1):'piano')}
 if(k==='score')return call(126,[['ดูเปียโนต่อ','search'],['ลองเสียงคีย์','piano']])
 if(k==='piano'){tone(329.63,.94,.24);tone(659.26,.45,.052);return this.replayIfNeeded()}
 if(k==='route'){d.unfold=true;this.aim=null;this.zoom=1;return call(128,[['กระดานโครงการ','projects'],['ตามสายน้ำ','water'],['ดูแปลงเกษตร','soil']])}
 if(k==='water'||k==='soil'){this.unfoldAt=performance.now();d.trail=k;save();return this.go(k==='water'?4:8)}
 }
 if(j>=0){
 let ex=experiments[j]
 if(k.startsWith('opt')){let a=+k.slice(3);if(!ex[1].includes(a)){d.phase[j]=-1;return this.miss(j===1&&a===1?'หญ้าแฝกช่วยยึดดินริมลาด บ่อนี้ต้องตักน้ำให้สัมผัสอากาศ':142+j*5,k)}
 d.phase[j]=1;this.wrong='';return this.farm()}
 if(k==='test'){if(j===1||j===2)this.splash();d.phase[j]=2;if(!d.done.includes(j)){win(12+j);d.done.push(j)};if(d.done.length>=2)this.stampIt(3);this.fx(1);return this.farm()}
 if(k==='compare'){this.before=!this.before;this.farm();return this.speak(this.before?'นี่คือภาพก่อนลงมือ สังเกตความต่างแล้วสลับกลับดู':ex[4])}
 if(k==='why')return call(ex[4],[['กลับมุมนี้','backFarm'],['ทดลองใหม่','resetFarm'],['เปิดสมุด','notes']])
 if(k==='backFarm')return this.farm()
 if(k==='resetFarm'){this.before=false;d.phase[j]=0;return this.farm()}
 if(k==='more'){if(d.done.length<2)return this.map();return call(176,[['เก็บไว้ซ่อม','keep0'],['ใช้เท่าที่ขาด','keep1'],['ดูก่อนว่าพังตรงไหน','keep2']])}
 if(k.startsWith('keep')){d.thought=+k.slice(-1);return call(['เก็บแผ่นไว้สำรอง คือเตรียมรับการเปลี่ยนแปลง มีภูมิคุ้มกัน','ตัดเท่าที่ใช้ เป็นการเลือกอย่างพอประมาณ','ตรวจรอยเสียหายก่อนเลือกวิธีซ่อม นี่คือการใช้เหตุผล'][d.thought],[['หลักคิดนี้คืออะไร','wisdom'],['กลับโต๊ะช่าง','final']])}
 if(k==='wisdom')return call(178,[['พับกลับสู่โต๊ะ','final'],['เศรษฐกิจพอเพียง','notes']])
 if(k==='final')return this.end()
 }
 if(k.startsWith('memory')){let n=+k.slice(6);d.memory=n===-1?'สมุดโน้ต':paperNames[n];return call(n===-1?183:n===1?184:n===5?185:'เธอเลือก'+paperNames[n]+' เพราะของจิ๋วชิ้นนี้เล่าเรื่องชีวิตผู้คนได้',[['พับเก็บในสมุด','finish']])}
 if(k==='finish')return call('ถ้าอยากเล่าเรื่องของใครสักคนด้วยกระดาษ เธอจะเลือกทำอะไรให้เขา',[['จดไว้ในสมุด','write'],['เก็บไว้ในใจ','heart']])
 if(k==='write'){this.apply('heart');journal();return}
 if(k==='heart')return call('แม้งานกระดาษอยู่เพียงชั่วคราว ความทรงจำและสิ่งดี ๆ ที่ผู้คนได้รับยังอยู่',[['เล่นมุมอื่น','map'],['ชวนเพื่อน','group'],['ออกจากเรือน','out']])
 if(k==='out')return onward(2)
 if(k==='group')return groupBox()
 if(k==='notes')return this.notes()
 if(k==='map')return this.map()
 },
 replayIfNeeded(){if(!this.line)this.hall()},
 end(){this.index=0;this.ending=true;this.yaw=0;this.zoom=1;this.opening=false
 let d=this.d;this.call(181,[-1,...d.done.slice(-2)].map(n=>[n===-1?'สมุดโน้ต':paperNames[n],'memory'+n]))},

 sync(){
 let w=this.w;if(!w)return
 let d=this.d,i=this.index,h=w.hall
 if(i<2||!w.ready)refreshBench(w,d)
 for(let j=0;j<7;j++)if(!w.ready||j===i-3)farm3(w,j,this.before&&j===i-3?0:d.phase[j])
 w.ready=true;h.sheet.visible=h.cat.visible=!!d.rack;h.glow.intensity=d.rack?6:.3
 h.tray.visible=!d.rack&&!this.held&&!d.book;h.seat.position.z=this.wrong==='chair'?2.16:1.62
 for(let l of ['bandstand','sport','dine'])h[l].visible=l===(this.layer==='jazz'?'bandstand':this.layer)
 w.tiny.visible=!!this.opening||(!i&&d.join&&!d.returned&&!this.ending);w.mine.visible=!!this.ending
 w.held.visible=!!this.held;w.held.rotation.z=this.held==='note'?0:.55
 w.sheet.visible=this.actions.some(a=>a[1]?.startsWith('keep')||a[1]==='wisdom')
 w.sheet.scale.x=d.thought===1?.48:1;w.sheet.rotation.x=1.38;w.sheet.rotation.y=d.thought===2?.7:0
 w.sheet.position.y=d.thought===0?-.68:-.5
 w.bridge.visible=!!d.bridge
 w.target=null
 w.pieces[i]?.traverse(o=>{if(o.userData.paper===this.point&&!w.target)w.target=o})
 },
 walk(){
 if(!this.w){this.opening=false;return this.map()}
 this.opening=this.ending=this.active=false;hush();send({op:'drop'});keys={}
 let w=this.w;w.angle=0;w.pitch=.28;this.zoom=1;w.goal=null;w.greeted=false
 w.tiny.visible=w.mine.visible=w.held.visible=w.sheet.visible=false
 this.render();this.pins();this.touch()
 },
 next(){let i=[0,1,2,3].find(i=>!visitor.done.includes(8+i));if(i===3)i=3+experiments.findIndex((v,j)=>!this.d.done.includes(j));if(i==null)return this.map();this.go(i)},
 find(){this.go(0)},
 go(i){
 if(modal.open)closeBox();this.opening=this.ending=false
 let w=this.w;if(!w||this.fixed||still)return this.open(i)
 this.walk();this.index=i;let [x,z]=paperSpots[i],goal=[x,z+(i<2?2.42:i===2?2.92:2.24)]
 w.showTrail=true;w.arrive=i;w.angle=w.z<goal[1]?PI:0;w.goal=goal;w.route=[]
 if(Math.abs(w.z-goal[1])>3){
 if(w.z>4.24&&goal[1]<1.5)w.route.push([5.39,w.z],[5.39,.53],[0,.53])
 else if(w.z<1.5&&goal[1]>4.24)w.route.push([0,w.z],[0,.56],[5.39,.56],[5.39,5.29])
 else w.route.push([0,w.z])
 w.route.push([0,goal[1]],goal);w.goal=w.route.shift()}
 w.travel=performance.now();this.render()
 },
 interact(){if(!this.w)return this.map();if(usePrompt())return;let w=this.w;if(w.near>=0)return this.open(w.near)
 if(Math.hypot(w.actor.position.x-w.x,w.actor.position.z-w.z)<3.1)return this.open(0)
 this.find()},
 pins(){
 $('#pins').innerHTML=paperSpots.map((v,i)=>btn((i<3?i+1+' • ':this.d.done.includes(i-3)?'✓ ':'')+paperLabels[i],'P.go('+i+')','pin3','id="p3pin'+i+'" hidden')).join('')+btn('อากงชุน','talkGuide()','pin3 guide3','id="p3guide" hidden')
 },
 map(){let d=this.d;openBox('เรือนช่างของอากงชุน',row(btn('กระดานพระราชกรณียกิจ','projectBoard()')+btn('ไปจุดถัดไป','closeBox();P.next()','main')+btn(this.fixed?'ใช้กล้องเดินตาม':'ใช้กล้องนิ่ง','P.d.fixed=P.fixed=!P.fixed;save();P.map()')+btn('กลับเมือง','lobby()'))+'<p>ประมาณ 8 นาที • ไม่มีการจับเวลา • เลือกจุดที่ต้องการได้เลย</p>'+grid(paperLabels.slice(0,3).map((n,i)=>btn((visitor.done.includes(8+i)?'✓ ':'')+(i+1)+' '+n,'P.go('+i+')')).join(''),'third')+'<h3>4　ลานโครงการ • ผ่าน '+d.done.length+'/7 มุม</h3><p>เลือกสองมุมที่ต่างกัน จากนั้นลองมุมที่เหลือได้ตามใจชอบ</p>'+grid(paperNames.map((n,j)=>btn(d.done.includes(j)?'✓ '+n:n+' • '+paperLabels[j+3],'P.go('+(j+3)+')')).join(''))+row((d.done.length>=2?btn('พับเก็บและทบทวน','closeBox();P.open(3+P.d.done[0]);P.apply("more")','main'):'')+btn('เปิดสมุด','P.notes()')+btn('ไปเรือนดนตรี','enter(1)'))+'<small>เส้นทางย่อส่วนออกแบบเพื่อเรียนรู้ • ไม่ใช่แผนผังจริงของเขตพระราชฐาน</small>')},
 init(el,r){
 let s=new T.Scene(),camera=new T.PerspectiveCamera(48,1,.05,70)
 let w=world={s,r,camera,el,others:new Map(),x:-2.32,z:5.43,angle:0,pitch:.28,dir:PI,near:0,effects:[],paper:true,route:[]}
 studio(w);w.held=group(w.player.hand,0,-.53,.077);scoreBook(w.held).scale.setScalar(.36);w.held.rotation.x=1.46
 w.sheet=group(w.actor.hand,0,-.5,.087);box(w.sheet,ivory,0,0,0,.553,.033,.365)
 w.marker=mesh(s,new T.OctahedronGeometry(.105),new T.MeshBasicMaterial({color:0xffe359}))
 w.size=()=>{let x=el.clientWidth,y=el.clientHeight;if(!x||!y)return;r.setSize(x,y,false);camera.aspect=x/y;camera.updateProjectionMatrix()};w.size()
 this.pins()
 let drag
 function locate(e){let hits=pick(el,camera,s,e)
 for(let hit of hits){let o=hit.object,mark='',ix=-1,visible=true
 while(o){if(!o.visible)visible=false;if(o===w.actor)mark='guide'
 if(!mark&&o.userData.paper)mark=o.userData.paper
 if(w.pieces.includes(o))ix=w.pieces.indexOf(o);o=o.parent}
 if(visible&&(mark||ix>=0))return {mark,ix,at:hit.point}}
 return {}}
 el.onpointerdown=e=>{drag={x:e.clientX,y:e.clientY,turn:this.active?this.yaw:w.angle,pitch:this.active?this.tilt:w.pitch,hit:locate(e)};el.setPointerCapture(e.pointerId)}
 el.onpointermove=e=>{if(!drag)return;let x=e.clientX-drag.x,y=e.clientY-drag.y
 if(this.active){if(this.index>=3&&[3,4,5,8].includes(this.index)&&drag.hit.ix===this.index&&this.d.phase[this.index-3]!==2)return
 if(['sport','dine','jazz','side','roof','note','plane','gong','tek'].includes(drag.hit.mark))return
 this.yaw=drag.turn-x*.009;this.tilt=Math.min(.53,Math.max(-.26,drag.pitch+y*.005))}
 else{w.angle=drag.turn+x*.006;w.pitch=Math.max(.07,Math.min(.77,drag.pitch+y*.005))}}
 el.onpointercancel=()=>drag=null
 el.onpointerup=e=>{if(!drag)return;let hit=drag.hit,m=hit.mark,dx=e.clientX-drag.x,moved=Math.hypot(dx,e.clientY-drag.y)>8;drag=null
 if(this.active){
 if(Mat.kind())return Mat.paper();if(moved&&m==='note'&&this.index===2){let dest=locate(e).mark;if(!this.d.rack){this.do('note');if(['rack','chair','desk'].includes(dest))this.do(dest)}return}
 if(['gong','tek'].includes(m)&&!this.d.returned)return this.pair()
 if(moved&&this.index>=3&&this.actions.some(a=>a[1]==='test')&&hit.ix===this.index)return this.do('test')
 if(moved&&hit.ix===this.index&&this.actions.some(a=>a[1]==='opt0')&&[5,8].includes(this.index)){
 let across=Math.abs(dx)>Math.abs(e.clientY-drag.y);return this.do('opt'+(this.index===5?+!across:+across))}
 if(moved&&m==='plane'&&this.d.phase[0]<1)return this.do(dx>0?'opt1':'opt0')
 if(moved&&!['sport','dine','jazz','side','roof'].includes(m))return
 if(m==='guide')return this.replay()
 if(hit.ix===this.index&&this.index===9&&this.d.phase[6]===2)return this.speak(174)
 if(this.index===2&&m==='score'&&!this.d.rack)m='note'
 if(this.index===2&&m==='score'&&this.d.rack)return this.apply('score')
 if(this.index===2&&m==='piano')return this.apply('piano')
 let alias={side:'fold',case:'put',front:this.d.correct?'front':'check',door:this.held?'desk':'check',roof:this.d.tool?'look':this.d.roof?'lift':'roof',field:'test'}
 let k=this.actions.find(a=>a[1]===m||a[1]===alias[m]||a[1]==='band'&&m?.startsWith('jazz'))?.[1]
 if(this.index===2&&['dine','sport','jazz'].includes(m))k=m
 if(k)return this.do(k)
 if(this.index===1&&!this.d.correct&&hit.ix===1)return this.do('turn')
 return this.clue()}
 if(moved)return;if(m==='guide')return talkGuide()
 if(hit.ix>=0)return this.go(hit.ix)
 if(m==='floor'){w.goal=[hit.at.x,hit.at.z];w.arrive=null;w.route=[]}}
 el.onwheel=e=>{e.preventDefault();this.zoom=Math.max(.57,Math.min(1.46,this.zoom+e.deltaY*.001))}
 let last=0
 function frame(t){if(world!==w)return;w.frame=requestAnimationFrame(frame)
 if(t-last<32||document.hidden||modal.open)return
 let dt=Math.min(.065,(t-last)*.001);last=t;P.frame(w,t,dt)}
 w.frame=requestAnimationFrame(frame)
 },
 frame(w,t,dt){
 let {camera:c,actor:a,player:v}=w,i=this.index,[x,z]=paperSpots[i],intro=this.opening||this.ending
 let [dx,dz]=[+(keys.KeyD||keys.ArrowRight||0)-(keys.KeyA||keys.ArrowLeft||0),+(keys.KeyW||keys.ArrowUp||0)-(keys.KeyS||keys.ArrowDown||0)]
 if((dx||dz)&&this.active)this.walk()
 let moving=false,waiting=t-this.stamp>10000
 if(this.active){
 $('#pins').hidden=true;w.path.visible=false
 let dist=intro?3.78:i<2?4.77:i===2?5.65:5.54,spacing=intro?.89:i<2?1.85:i===2?2.46:2.59
 let zz=z+(intro?2.36:i<2?1.77:i===2?1.72:1.33)
 w.x=x+spacing;w.z=zz;w.angle=0
 a.position.set(-3.21,0,5.22);a.rotation.y=intro?.11:.87;v.position.set(w.x,0,zz);v.rotation.y=-.72
 let aimX=x+(this.aim==='cat'?.68:0),aimZ=intro?zz:z+(i===2?.54:.46),h=intro?.94:this.aim==='cat'?1.36:i<2?.77:i===2?.54:.81
 let far=dist*this.zoom*Math.max(1,1.39/c.aspect),pitch=(intro?.21:i===2?.31:.49)+this.tilt
 if(this.fixed)pitch=.44
 c.position.set(aimX+Math.sin(this.yaw)*far,h+Math.tan(pitch)*far,aimZ+Math.cos(this.yaw)*far);if(i<3){
 c.position.x=Math.min(6.38,Math.max(-6.38,c.position.x));c.position.y=Math.min(4.87,c.position.y)
 }
 c.lookAt(aimX,h,aimZ)
 let point=!!w.target&&(waiting||speaking||this.hint||muted||t<w.flash)
 a.pose(t,0,false,speaking);v.pose(t,0,t<(w.wave||0))
 a.hand.rotation.z=w.tiny.visible||w.sheet.visible?.37:point?1.34+(still?0:.09*Math.sin(t*.009)):.32
 if(w.tiny.visible||w.sheet.visible){a.hand.rotation.x=-1.545;a.hand.rotation.z=.138}
 if(w.held.visible||w.mine.visible){v.hand.rotation.x=-1.54;v.hand.rotation.z=.12}
 if(!still&&waiting)a.scale.y=.956+.031*Math.sin(t*.004);else a.scale.y=1
 w.marker.visible=point
 if(point){let b=new T.Box3().setFromObject(w.target);b.getCenter(w.marker.position);w.marker.position.y=b.max.y+.18+(still?0:.05*Math.sin(t*.006))}
 if(this.foldTime){let f=still?1:Math.min(1,Math.max(.01,(t-this.foldTime)/615));for(let l of ['sport','dine','bandstand'])w.hall[l].scale.y=f}
 }else{
 $('#pins').hidden=false;w.marker.visible=false
 let sn=Math.sin(w.angle),cs=Math.cos(w.angle),vx=dx*cs+dz*sn,vz=dx*sn-dz*cs
 if(dx||dz){w.goal=null;w.arrive=null;w.route=[]}
 if(w.goal){vx=w.goal[0]-w.x;vz=w.goal[1]-w.z;if(Math.hypot(vx,vz)<.204){w.goal=w.route.shift();if(!w.goal&&w.arrive!=null){let dest=w.arrive;w.arrive=null;this.open(dest);return}}}
 let len=Math.hypot(vx,vz);moving=len>.015
 if(moving){let step=Math.min(len,dt*(w.arrive!=null?6.9:4.45))
 let xx=w.x+vx*step/len,zz=w.z+vz*step/len
 if(zz>1.49&&zz<4.25&&Math.abs(xx)<4.97){if(w.arrive==null){if(Math.abs(w.x)<4.97)zz=w.z;else xx=w.x}}
 w.x=Math.max(-5.94,Math.min(5.94,xx));w.z=Math.max(-36,Math.min(8.39,zz));w.dir=Math.atan2(vx,vz)
 if(t-(w.foot||0)>390){tone(101,.088,.026);w.foot=t}}
 if(w.arrive!=null&&w.goal){let diff=Math.atan2(w.goal[0]-w.x,w.z-w.goal[1])-w.angle;w.angle+=Math.atan2(Math.sin(diff),Math.cos(diff))*Math.min(1,dt*6)}
 v.position.set(w.x,0,w.z);v.rotation.y=w.dir;v.pose(t,moving?1:0,t<(w.wave||0))
 let dist=4.32*this.zoom
 c.position.set(Math.max(-6.41,Math.min(6.41,w.x-sn*dist)),Math.min(4.78,1.62+Math.tan(w.pitch)*dist),w.z+cs*dist);c.lookAt(w.x+sn,1.12,w.z-cs)
 a.position.set(-3.21,0,5.22);a.rotation.y=Math.hypot(a.position.x-w.x,a.position.z-w.z)<4?Math.atan2(w.x-a.position.x,w.z-a.position.z):.42;a.pose(t,0,false);a.scale.y=1
 w.path.visible=w.showTrail||w.arrive!=null
 let [gx,gz]=w.goal||paperSpots[this.index]
 w.path.children.forEach((o,j)=>{let k=(j+1)/12;o.position.set(w.x+(gx-w.x)*k,0,w.z+(gz-w.z)*k);o.rotation.y=Math.atan2(w.x-gx,w.z-gz)})
 w.near=-1;let best=3.86
 paperSpots.forEach(([px,pz],j)=>{let d=Math.hypot(px-w.x,pz-w.z);if(d<best){best=d;w.near=j}})
 }
 let unfolded=this.d.unfold||w.z<-14
 w.pieces.forEach((p,j)=>{p.visible=this.active?j===i||i<2&&j<2:Math.abs(p.position.z-w.z)<18
 if(j>=3){let u=!this.unfoldAt||this.fixed||still||this.active?1:Math.min(1,Math.max(0,(t-this.unfoldAt-110*(j-3))/940));p.scale.y=unfolded?.06+.94*u:.43;p.rotation.x=(1-u)*-.86}})
 w.bridge.children.forEach((o,j)=>{o.scale.z=still||this.fixed||!w.travel?1:Math.max(.02,Math.min(1,(t-w.travel-j*102)/193))})
 for(let arch of w.arch)arch.visible=(arch.position.z<z-1||arch.position.z>c.position.z+.42)&&!(this.active&&i>=3&&arch.position.z===-15.23)
 if(!this.active)for(let arch of w.arch)arch.visible=(arch.position.z-w.z)*(arch.position.z-c.position.z)>0
 w.structure.visible=!(this.active&&i>=3)
 let folding=this.transitionAt&&!still&&!this.fixed?Math.max(0,Math.min(1,(t-this.transitionAt-950)/860)):1
 w.portal.visible=!!this.d.bridge&&folding<1
 w.portal.children.forEach((p,j)=>p.rotation.y=(j?1:-1)*folding*1.55)
 if(w.portal.visible){v.scale.setScalar(1-.48*Math.sin(PI*folding))}
 else{v.scale.setScalar(1);if(!waiting)a.scale.setScalar(1)}
 if(!still)animateFarms(w,t)
 c.updateMatrixWorld()
 let project=(e,x,y,z)=>{let q=new T.Vector3(x,y,z).project(c);e.hidden=q.z<0||q.z>1||Math.abs(q.x)>.98||Math.abs(q.y)>.78
 e.style.left=(q.x+1)*50+'%';e.style.top=(1-q.y)*50+'%'}
 if(!this.active){
 paperSpots.forEach(([px,pz],j)=>{let e=$('#p3pin'+j);project(e,px,j===2?2.34:1.98,pz);if(Math.abs(pz-w.z)>11)e.hidden=true})
 project($('#p3guide'),a.position.x,2.27,a.position.z)
 if(!w.goal&&Math.hypot(w.x-a.position.x,w.z-a.position.z)<2.42)promptAt(w,'อากงชุน','มาดูงานกระดาษในมืออากงไหม',talkGuide)
 else promptAt(w)
 }else promptAt(w)
 showPeers(w,t,project);playerTag(w);w.r.render(w.s,c)
 },

 sharedStep(k){return this.index>0&&/^(turn|check|fold|demo|roof|lift|tool[012]|desk|dogs|note|rack|cat|opt[012]|test)$/.test(k)},
 propose(k){if(this.pending&&performance.now()-this.pending.time<1600)return
 this.pending={k,i:this.index,time:performance.now()};send({op:'take',i:this.index,k})},
 packet(m){
 if(zone!==2||!room)return
 let pending=this.pending
 if(m.op==='permit'&&pending&&pending.i===m.i&&pending.k===m.k){
 if(this.index===m.i&&this.active)send({op:'lay',i:m.i,k:m.k})
 else send({op:'drop'})
 return}
 if(m.op==='busy'){this.pending=null;notify('เพื่อนกำลังวางชิ้นนี้ รอสักครู่แล้วลองอีกครั้ง');return}
 if(m.op==='point'&&!blocked.has(m.from)){notify((peers[m.from]?.nick||'เพื่อน')+' ชี้ที่ '+paperLabels[m.i]);if(m.i===this.index)this.flash();return}
 if(m.op!=='lay'||blocked.has(m.from))return
 let mine=m.from===myId
 if(mine)this.pending=null
 if(this.index!==m.i||!this.active||modal.open)return
 let legal=this.actions.some(a=>a[1]===m.k)
 if(!legal)return
 if(!mine&&!this.contributed){this.flash();notify('เพื่อนกำลังทำงานที่ '+paperLabels[m.i]+' • แตะชิ้นงานหรือชี้ให้เพื่อนเพื่อร่วมทำ');return}
 this.contributed=true;this.apply(m.k)
 },
 pointOut(){this.contributed=true;this.flash();send({op:'point',i:this.index});notify('ชี้จุดให้เพื่อนแล้ว')},
 notes(){
 let d=this.d
 openBox('สมุดช่าง • วิเศษสุดเครื่องกระดาษ',row(btn('สมุดเดินทาง','journal()')+btn('แผนที่เรือน','P.map()')+btn('กลับไปทำต่อ','closeBox()','main'))+
 '<p>อากงชุน บทสนทนาและการย่อส่วนเป็นเรื่องแต่งเพื่อการเรียนรู้ แบบจำลองทั้งหมดสร้างขึ้นใหม่</p>'+
 drawer('หน้า 2–9　ความผูกพันในครอบครัว','วันที่ 13 ตุลาคม 2559 ผู้คนหลายศาสนาร่วมแสดงความอาลัย หนังสือเล่าถึงอากงกับมุกและฉันท์ ครอบครัวเชื้อสายจีนระลึกถึงโอกาสที่บรรพบุรุษได้รับเมื่อมาอยู่เมืองไทย กง หมายถึงการกระทำ เต๊ก สื่อถึงบุญกุศล พิธีกงเต๊กเป็นวิธีหนึ่งในการทำบุญอุทิศให้ผู้ล่วงลับ เครื่องกระดาษเป็นสิ่งของจำลองที่ผู้ทำพิธีเชื่อว่าส่งให้ผู้ล่วงลับได้ด้วยการเผา ธรรมเนียมของแต่ละครอบครัวอาจต่างกัน หนังสือเปรียบเทียบหุ่นในสุสานโบราณกับงานกระดาษในเวลาต่อมา แต่ละท้องถิ่นมีที่มาของตนเอง')+
 drawer('หน้า 10–15　กงเต๊กหลวง','จากความหลากหลายทางศาสนาในเรือนแรก ลองพิจารณาจีนนิกายและอนัมนิกายในพุทธศาสนามหายาน มีหลักฐานพิธีในราชสำนักอย่างน้อยตั้งแต่สมัยรัชกาลที่ 4 หน้า 12 บันทึกพิธีกงเต๊กหลวงถวายพระบรมศพรัชกาลที่ 9 จำนวน 5 ครั้ง ใน พ.ศ. 2560 ณ พระที่นั่งดุสิตมหาปราสาท ในพระบรมมหาราชวัง กรุงเทพฯ ตัวอย่างหนึ่งคือวันที่ 28 กุมภาพันธ์ 2560')+
 drawer('หน้า 14–21　มองอย่างช่าง','ช่างสืบทอดฝีมือในครอบครัว ศึกษาต้นแบบพระตำหนักเปี่ยมสุข วังไกลกังวล หัวหิน จ.ประจวบคีรีขันธ์ ทั้งห้องทรงงาน เครื่องใช้ ข้าราชบริพาร ศาลาเริงและสัตว์ทรงเลี้ยง เชิงอรรถหน้า 16 ระบุว่าหุ่นคุณทองแดงกับคุณหลวงแจ่มคู่นี้ปั้นจากดินญี่ปุ่น หน้าพิมพ์ 18–19 ให้มองหาสมุดเพลงกับคุณติโตบนเปียโน รายละเอียดเล็ก ๆ เล่าเรื่องดนตรีและความผูกพันได้ การพับในเกมเป็นแบบฝึกที่ออกแบบขึ้นใหม่')+
 drawer('หน้า 20–32　งานที่ส่งผลถึงชีวิตผู้คน',paperNames.map((n,j)=>'<p><b>'+n+'</b>　'+experiments[j][4]+'</p>').join('')+'<p>ตำราฝนหลวงถ่ายทอดแนวคิดการสังเกตสภาพอากาศ • เมฆและความชื้น → ประเมินสภาพ → ตัวอย่างฝนในเกม ผลจริงไม่แน่นอน</p><p>โครงการหลวงสร้างทางเลือกแทนการปลูกฝิ่น โครงการชั่งหัวมันมีแปลงเกษตรตัวอย่างที่อำเภอท่ายาง จังหวัดเพชรบุรี ให้ผู้ประกอบอาชีพเกษตรกรรมศึกษา</p><p>ปรัชญาของเศรษฐกิจพอเพียงเชื่อมความพอประมาณ ความมีเหตุผล และภูมิคุ้มกัน ด้วยความรู้และคุณธรรม สิ่งดีที่ผู้คนได้รับยังอยู่แม้กระดาษอยู่เพียงชั่วคราว</p>')+
 (d.cat?'<div class="foldSketch">'+paperSketch()+'ศาลาเริง • คุณติโตบนเปียโน</div>':'')+
 (d.memory?info('ชิ้นงานที่อยากเล่าต่อ • '+esc(d.memory)):'')+
 '<p><a href="https://online.fliphtml5.com/gvcah/wvzq/#p=10" target="_blank" rel="noopener" onclick="hush()">เปิดหนังสือหน้าพิมพ์ 18–19</a></p>'+
 drawer('ลิ้นชัก • สื่อเสริมภายนอก','<p>Thai PBS • จากรากสู่เรา<br>ผู้คนใช้กระดาษสื่อความผูกพันอย่างไรบ้าง</p>'+btn('เปิดรายการต้นทาง','P.media(0)')+'<p>ประชาชาติธุรกิจ • เบื้องหลังร้านทำเครื่องกระดาษ<br>ช่างต้องหาข้อมูลอะไร ก่อนเริ่มทำของจิ๋ว</p>'+btn('เปิดที่ YouTube','P.media(1)')))
 },
 media(j){hush();window.open(['https://www.thaipbs.or.th/program/JakRakSuRao/watch/Kojx6n','https://www.youtube.com/watch?v=REg3gjvhVW4'][j],'_blank','noopener,noreferrer')},
 key(e){if(e.repeat)return
 let c=e.code
 if(c==='KeyM')this.map();if(c==='KeyP')this.notes();if(c==='KeyB')bag();if(c==='KeyC')photo()
 if(c==='KeyR'&&this.active)this.replay()
 if(isActionKey(e)){if(this.active){if(Mat.kind())Mat.paper();else this.pick(0)}else this.interact()}
 if(c==='Escape'){if(this.active)this.walk();else this.map()}
 if(this.active&&Mat.kind()&&/^Digit[1-4]$/.test(c))return Mat.paper();if(this.active&&/^Digit[1-4]$/.test(c))this.pick(+c.slice(-1)-1)
 }
}
function paperSketch(){return '<svg viewBox="0 0 185 96" width="178" height="90" fill="none" stroke="#533627" stroke-width="2"><path d="M18 39h143l8 30H12ZM15 59h151M23 70v19m136-19v19M48 39V12l34 7 35-7v27M82 19v20M125 39V13l7 6h11l8-6v26"/><path stroke-width="4" d="M132 25h3m5 0h3"/>'+Array.from({length:17},(_,i)=>'<path d="M'+(24+8*i)+' 60v9"/>').join('')+'</svg>'}
function paperSeal(){return '<svg width="36" height="36" viewBox="0 0 40 40" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 5h32v30H4zM20 5v30M4 5l10 6v18L4 35M36 5l-10 6v18l10 6M14 20h12"/></svg>'}

