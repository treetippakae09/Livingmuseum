// Handmade dioramas. Local +Z faces the visitor.
const ivory=0xffe4b1,verm=0xb84028,ink=0x253449,mint=0x287568,leaf=0x83aa53
function target3(p,name){p.userData.paper=name;return p}
function piano3(parent,mini=false){
 const p=target3(group(parent),'piano'),c=0x302534
 for(let i of [-1,1]){
 for(let k of [-1,1]){cyl(p,c,1.07*i,.43,.53*k,.072,.76,.049);cyl(p,G,i*1.07,.06,k*.53,.076,.09)}
 box(p,c,1.21*i,.98,.36,.134,.39,1.15)
 }
 box(p,c,0,.78,0,2.53,.17,1.87);box(p,c,0,1.05,-.23,2.5,.48,1.31)
 box(p,ivory,0,1.285,-.22,2.57,.047,1.41);box(p,0x563549,0,1.32,-.22,2.61,.049,1.45)
 box(p,G,0,1.078,.426,2.33,.032,.03)
 for(let i=0;i<21;i++){
 let x=(i-10)*.106
 box(p,W,x,.916,.69,.1,.08,.49)
 if(![2,6].includes(i%7))box(p,black,x+.05,.995,.573,.06,.082,.31)}
 let rack=target3(group(p,0,1.47,.37),'rack');rack.rotation.x=-.25
 box(rack,G,0,0,0,1.07,.6,.048);box(rack,c,0,0,.028,.992,.524,.039)
 box(rack,G,0,-.258,.095,1.14,.04,.214)
 if(mini){scoreBook(rack);batch(p);p.scale.setScalar(.175)}
 return p
}
function scoreBook(p){
 let o=target3(group(p,0,.012,.092),'score')
 for(let j of [-1,1]){
 let page=group(o,.249*j,0,.044);page.rotation.y=.18*j
 box(page,W,0,0,0,.496,.63,.033)
 for(let line of [-1,1]){
 for(let i=-2;i<=2;i++)box(page,0x866243,0,line*.135+.031*i,.021,.423,.007,.008)
 for(let i=-1;i<=1;i++){let y=line*.135+.034*Math.sin(i*2+j)
 ball(page,ink,.121*i,y,.031,.023,.016,.014);box(page,ink,.121*i+.021,y+.048,.03,.008,.099,.009)}
 }}
 batch(o);return o
}
function pet3(parent,x,y,z,cat,c){
 let p=target3(group(parent,x,y,z),cat?'cat':'dogs')
 ball(p,c,0,.26,0,.198,.257,.181);ball(p,c,0,.554,.041,.231,.204,.179)
 for(let i of [-1,1]){
 ball(p,c,.104*i,.115,.134,.083,.126,.084)
 if(cat)cyl(p,c,.145*i,.752,0,.003,.23,.115,4).rotation.z=-i*.19
 else ball(p,0x69392b,.198*i,.536,.01,.084,.183,.081).rotation.z=i*.25
 ball(p,cat?0x64dfff:ink,i*.091,.57,.207,.05,.05,.027)
 ball(p,black,i*.09,.564,.23,.017,.033,.012)
 ball(p,W,i*.09-.013,.588,.242,.01)}
 ball(p,cat?0xf69579:black,0,.504,.23,.038,.027,.024)
 ring(p,c,.168,.231,-.074,.185,.042,PI*1.32).rotation.x=.15;batch(p);return p
}
function roomLayers(w,p){
 let bandstand=group(p),sport=target3(group(p),'sport'),dine=target3(group(p),'dine')
 let piano=piano3(bandstand);piano.position.z=.22
 let sheet=scoreBook(piano.children.find(o=>o.userData.paper==='rack'))
 let cat=pet3(piano,.786,1.344,-.03,true,0x482c24)
 let seat=target3(group(bandstand,0,0,1.62),'chair');box(seat,verm,0,.5,0,1.1,.136,.5)
 for(let i of [-1,1])box(seat,D,.42*i,.24,0,.078,.48,.41)
 let desk=target3(group(bandstand,-2.44,0,.65),'desk');workDesk(desk,1)
 let players=target3(group(bandstand),'band')
 for(let i=0;i<4;i++){
 let q=target3(group(players,(i-1.5)*1.56,0,-1.85),'jazz'+i)
 q.rotation.y=(1.5-i)*.22
 let doll=person(q,false,[0x276863,0xb74934,0x39486c,0x5e3443][i]);doll.scale.setScalar(1.19)
 cyl(q,D,0,.018,0,.51,.06);cyl(q,ivory,0,2.17,0,.39,.07);cyl(q,ivory,0,2.31,0,.307,.235)
 for(let j of [-1,1])box(q,ivory,.316*j,1.26,.346,.09,.086,.51).rotation.x=-.36
 let a=group(q,0,1.46,.67);a.rotation.z=[.48,.31,-.3,-.87][i];a.rotation.x=[-.44,-.48,1.12,0][i]
 if(i===3){for(let j of [0,1])ball(a,0xc3692f,0,-.32+.3*j,0,.29-.05*j,.28,.086);ball(a,D,0,-.132,.084,.093,.093,.012);box(a,D,0,.338,0,.116,.82,.065);for(let k=-1;k<=1;k++)box(a,G,.026*k,.179,.086,.008,1.14,.011)}
 else{cyl(a,i===1?black:G,0,0,0,.039,.86,.073);for(let j=-2;j<3;j++)ball(a,W,.062,j*.093,.043,.034)
 cyl(a,i===1?black:G,0,-.45,0,.069,.226,.20)
 if(i===0){ring(a,G,.18,-.43,0,.18,.059,PI).rotation.x=PI;cyl(a,G,.36,-.238,0,.156,.39,.056)}}
 batch(q)}
 box(sport,mint,0,.06,0,6.5,.07,4.14)
 for(let j of [-1,0,1]){box(sport,W,0,.108,j*1.945,6.24,.016,.045);box(sport,W,3.07*j,.108,0,.045,.016,3.91)}
 for(let j of [-1,1]){ring(sport,G,j*.59,.16,.85,.347,.035).scale.y=1.29;box(sport,D,j*.59,.16,1.52,.08,.08,.57)}
 ball(sport,W,0,.23,.92,.13)
 box(dine,ivory,0,1,0,4,.124,1.8)
 for(let j of [-1,1])for(let k of [-1,0,1]){
 box(dine,D,k*1.32,.5,j*.61,.14,1,.14)
 let chair=group(dine,k*1.32,0,j*1.31)
 box(chair,verm,0,.47,0,.74,.095,.65);box(chair,D,0,.66,j*.28,.66,1.29,.06)
 cyl(dine,W,k*1.32,1.117,j*.49,.321,.05);ball(dine,G,k*1.32,1.19,j*.49,.13)}
 bloom(dine,.46,3,verm).position.y=1.13;batch(dine);batch(sport)
 let glow=put(bandstand,new T.PointLight(0xffb852,4,4),1.5,2.9,1.4)
 let tray=target3(group(bandstand,-1.61,.72,1.46),'note');tray.rotation.x=-.45;scoreBook(tray)
 let tabs=[]
 for(let j of [-1,0,1]){let q=target3(group(p,j*1.47,.05,2.26),['sport','dine','jazz'][j+1]);box(q,[mint,verm,ink][j+1],0,0,0,1.31,.044,.63);for(let h of [-1,1])box(q,G,.078*h,.03,0,.223,.025,.052).rotation.y=-h*.6;tabs.push(q)}
 w.hall={bandstand,sport,dine,cat,seat,sheet,glow,tray,piano,tabs}
}
function workDesk(p,tool){
 box(p,0x8f4530,0,.79,0,1.64,.11,.84)
 for(let j of [-1,1])box(p,D,j*.694,.36,0,.093,.79,.74)
 if(tool===1){for(let j of [-1,1]){cyl(p,ink,.104*j,1,0,.083,.36,.11).rotation.x=1.57;ball(p,0x7cb5ce,.104*j,1,.18,.084,.084,.01)}}
 if(tool===2){box(p,ink,0,1.18,0,.75,.61,.11);box(p,0x98cabb,0,1.2,.06,.64,.42,.02);box(p,black,0,.89,.19,.68,.034,.2)}
 if(tool===3){box(p,ink,0,1.11,0,.38,.5,.24);cyl(p,black,.14,1.5,0,.021,.41);box(p,W,0,1.17,.125,.25,.13,.02)}
}
function chun(p){
 let v=avatar(p,[1,0,6,0,0,2,0,2,0],true),a=v.head.parent
 box(a,0x9e5031,0,.874,.23,.475,.66,.062)
 for(let i of [-1,1])box(a,0x9e5031,.159*i,1.18,.215,.07,.186,.062)
 box(a,0x723524,0,.885,.279,.33,.207,.029);box(a,G,0,.974,.302,.33,.023,.018)
 cyl(a,0xffc557,.088,1.055,.282,.022,.226).rotation.z=-.18
 cyl(a,black,.111,1.195,.283,0,.068,.02)
 return v
}
function frameWall(p,x,z){
 let a=group(p,x,0,z)
 for(let i of [-1,1]){
 box(a,ivory,i*4.3,2.27,0,4.9,4.54,.15)
 box(a,verm,i*1.86,1.38,.13,.159,2.76,.164)
 box(a,G,i*1.74,1.38,.13,.04,2.76,.164)
 for(let j=0;j<6;j++)box(a,0xc59461,i*(2.1+.77*j),2.3,.1,.04,4.51,.07)}
 ring(a,verm,0,2.75,0,1.825,.114,PI).rotation.x=0
 box(a,D,0,4.9,0,13.75,.35,.38)
 return a
}
function studio(w){
 let s=w.s,structure=group(s)
 s.background=new T.Color(0xf2cc97);s.fog=new T.Fog(0xf5cb92,13,37)
 let sun=lighting(s);sun.position.set(-6,6,3);sun.intensity=2.25
 let planks=group(s)
 for(let k=0;k<48;k++){let z=9.4-k
 box(planks,k<25?[0x985136,0xa95d3d,0x8f4635,0xa75b38][k%4]:0xb4925d,0,-.122,z,14,.22,.983)
 for(let j=0;j<13;j++)box(planks,k<25?0x874328:0xcaa877,6*Math.sin(j*4.54+k),-.008,z+Math.sin(j*2+k)*.423,.43+(j%5)*.35,.005,.008)}
 batch(planks);w.floor=target3(planks,'floor')
 for(let i of [-1,1]){
 box(structure,0xfcd996,i*7.06,2.8,-3, .22,6,26)
 for(let z=9;z>=-15;z-=3){
 let panel=group(structure,i*6.84,0,z)
 box(panel,0xffedbc,0,2.83,0,.12,3.4,2.61)
 for(let j=-3;j<=3;j++)box(panel,D,0,2.83,j*.416,.2,3.55,.053)
 for(let h of [1.08,1.67,3.93,4.56])box(panel,D,0,h,0,.23,.093,2.91)
 cyl(panel,verm,0,2.8,1.4,.142,5.7,.18)
 for(let h of [.33,4.86,5.04])cyl(panel,G,0,h,1.4,.225,.123)
 let lamp=group(panel,-i*1.46,4.175,0)
 ball(lamp,verm,0,0,0,.368,.467,.368)
 for(let j of [-1,1])cyl(lamp,G,0,j*.422,0,.208,.102)
 cyl(lamp,D,0,.908,0,.017,1);cyl(lamp,G,0,-.718,0,.043,.47)
 box(structure,D,0,5.34,z,14,.19,.197)
 }
 for(let k=0;k<3;k++){
 let shelf=group(structure,i*6.13,0,1+k*2.86)
 for(let j of [-1,1])box(shelf,D,0,1.47,1.24*j,1.12,2.94,.092)
 for(let j=0;j<5;j++){box(shelf,D,0,.29+.644*j,0,1.27,.117,2.47)
 for(let k=0;k<5;k++)box(shelf,[verm,mint,G,ivory,ink][(k+j)%5],0,.408+.648*j+k*.078,-.33+.208*Math.sin(k),.91,.074,1.31)}
 }
 }
 box(structure,0x632f26,0,5.74,-3,14,.18,26)
 w.arch=[-1.92,-7.6,-15.23].map(z=>{let a=frameWall(s,0,z);batch(a);return a})
 let table=group(structure,0,0,2.86)
 for(let i of [-1,1])for(let j of [-1,1])box(table,D,i*4,.43,j*1,.24,.86,.24)
 box(table,D,0,.88,0,9.65,.194,2.57)
 for(let j=0;j<8;j++)box(table,[0x98432a,0xab5831][j%2],0,.997,(j-3.5)*.315,9.67,.038,.309)
 for(let j of [-1,1])box(table,G,0,.91,1.289*j,9.7,.025,.03)
 let lens=group(table,-.07,1.19,-.12);ring(lens,G,0,0,0,.438,.049).rotation.x=-1.24;box(lens,D,0,-.083,.749,.094,.079,.68)
 for(let j of [-1,1]){let u=group(structure,j*3.67,0,-4.84);workDesk(u,j<0?1:2);person(group(u,1.14,0,0),false,ivory)}
 for(let j of [-1,1]){let u=group(structure,j*4.12,0,-11.37);cyl(u,verm,0,2.61,0,.133,5.22);for(let h of [.42,4.36])cyl(u,G,0,h,0,.227,.195)}
 box(structure,0x922f28,0,.001,-11.22,8,.022,5.56);box(structure,0xd7a863,0,.016,-11.22,7.75,.013,5.33)
 let hills=group(s)
 for(let i=0;i<60;i++){let a=group(hills,(i%2?1:-1)*(10.5+i%4),0,-16-i*.39);cyl(a,[0x698760,0x407061,0x96ac73][i%3],0,1,0,0,4+i%5,2.72,5)}
 for(let k=-6;k<=6;k++)cyl(hills,[0x82935b,0x458178,0xacc68b][(k+6)%3],k*2.3,1,-41+(k%2)*1.23,0,5+Math.abs(k%3)*2.14,3.86,5)
 box(hills,0x46837c,0,-.5,-26,36,.43,30)
 batch(hills)
 let trail=group(s)
 for(let j=0;j<21;j++){let path=group(trail,0,.017,-16-j);box(path,ivory,0,0,0,2.97,.035,.998);box(path,G,0,.024,.46,2.98,.014,.037)}
 batch(trail);batch(structure);w.structure=structure
 let bridge=group(s)
 let portal=group(s,0,.045,-2.08);w.portal=portal
 for(let j of [-1,1]){let panel=group(portal,j*1.71,0,0);box(panel,verm,-j*.845,1.65,0,1.68,3.28,.117);box(panel,ivory,-j*.861,1.66,.071,1.31,2.96,.045);for(let k=0;k<7;k++)box(panel,G,-j*.856,.32+.433*k,.109,1.33,.028,.04);ball(panel,G,-1.41*j,1.54,.15,.115)}
 
 for(let i=0;i<8;i++){let panel=group(bridge,0,.035,-.2-i*.75);box(panel,ivory,0,0,0,2.89,.029,.75);box(panel,G,0,.022,.351,2.89,.012,.025)}
 w.bridge=bridge
 for(let z of [4,-5,-11,-19,-28])put(s,new T.PointLight(0xffca7a,13,8),-1,3.8,z)
 w.pieces=paperSpots.map(([x,z])=>group(s,x,0,z))
 roomLayers(w,w.pieces[2])
 w.actor=chun(s);w.player=avatar(s,visitor.look)
 w.tiny=piano3(w.actor.hand,true);w.mine=piano3(w.player.hand,true)
 for(let m of [w.tiny,w.mine]){m.position.set(.045,-.537,.091);m.rotation.x=PI/2;m.scale.setScalar(.219)}
 w.path=group(s);for(let i=0;i<11;i++){let a=group(w.path);for(let k of [-1,1])box(a,0xffed9e,.113*k,.083,0,.319,.021,.092).rotation.y=k*.58}
}
function placard(p,text,x,y,z,width=1.1){
 let c=document.createElement('canvas');c.width=512;c.height=194;let g=c.getContext('2d');if(!g.fillText)return
 g.fillStyle='#fff1cf';g.fillRect(0,0,512,194);g.strokeStyle='#ae652a';g.lineWidth=10;g.strokeRect(8,8,496,178);g.fillStyle='#552920';g.font='bold 88px sans-serif';g.textAlign='center';g.fillText(text,256,130,462)
 let map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace
 return mesh(p,new T.PlaneGeometry(width,width*.38),new T.MeshBasicMaterial({map,side:T.DoubleSide}),x,y,z)
}
function refreshBench(w,d){
 let a=w.pieces[0],b=w.pieces[1];for(let v of [a,b]){free(v);v.clear()}
 let v=target3(group(a,0,1.026,-.48),'case')
 box(v,verm,0,.192,0,1.44,.346,.83);box(v,G,0,.29,0,1.45,.027,.838)
 let lid=group(v,0,.373,-.417);box(lid,verm,0,0,.416,1.46,.095,.833);lid.rotation.x=d.open?-1.49:0
 if(d.returned)piano3(v,true).position.y=.33
 if(d.extra===1||d.extra===2){let pair=group(a,0,1.4,-.522);for(let j of [-1,1]){
 let q=target3(group(pair,j*.43,0,0),'pin');shrine(q,j>0?1:0);q.scale.setScalar(.218)}}
 if(d.extra===3)for(let j of [-1,1])person(group(a,.35*j,1.41,-.36),false,j<0?0xa47454:ivory).scale.setScalar(.34)
 for(let i of [0,1]){
 let x=i?1:-1
 let tag=target3(group(a,x*.71,1.052,.251),i?'lotus':'palm')
 box(tag,mint,0,.01,0,1.32,.044,.63)
 placard(tag,i?'บัว • บุญ':'มือ • ทำ',0,.061,0)?.rotation.set(-1.36,0,0)
 if(i)bloom(tag,.215,3,0xffb8a0).position.set(.6,.1,0)
 else{ball(tag,ivory,-.56,.093,0,.092,.047,.124);for(let j=-2;j<=2;j++)cyl(tag,ivory,-.56+j*.04,.123,-.123,.021,.124).rotation.x=-.91}
 let tile=target3(group(a,x*(d.join?.494:d.pairs>i?.712:.834),d.pairs>i?1.19:1.14,d.pairs>i?.212:.884),i?'tek':'gong')
 tile.rotation.x=-.85;box(tile,i?verm:ink,0,0,0,1,.484,.086)
 placard(tile,i?'เต๊ก':'กง',0,0,.047,.951)
 if(w.wrong==='tek'&&i)bloom(tile,.342,3,0xffae98).position.y=.31
 }
 let base=group(b,0,1.07,-.041);base.rotation.y=d.turn*PI/2
 box(base,mint,0,0,0,2.48,.1,1.62)
 let paper=d.paper!==false
 for(let j of [-1,1]){
 let side=target3(group(base,j*.994,0,0),'side');side.rotation.z=d.wall>=(j<0?1:2)?0:-j*1.41
 box(side,ivory,0,.49,0,paper?.049:.176,1,1.26)
 let front=target3(group(base,j*.673,.51,.649),'front')
 box(front,paper?ivory:W,0,0,0,.659,.966,paper?.061:.203)
 box(front,0x633126,0,.024,.12,.396,.551,.051);box(front,d.roof?0xffcd52:mint,0,.024,.154,.32,.473,.02)
 if(d.roof)front.children.at(-1).material.emissive.set(0xffa02c)
 for(let h of [0,.15,-.15])box(front,D,0,h,.182,.338,.017,.017)
 if(paper)for(let k=0;k<8;k++)box(front,0xc6a16e,.266,.39-k*.109,.04,.011,.064,.011)
 let roof=target3(group(base,0,d.roof&&!d.lift?1.026:1.675,j*.359),'roof')
 roof.rotation.x=j*.41;box(roof,verm,0,.13,0,2.375,paper?.058:.149,.858)
 box(roof,G,0,.13,j*.42,2.4,.073,.044)
 if(d.lift||!d.roof){roof.position.x=-1.48;roof.position.y=.36;roof.position.z=-.567+j*.147;roof.scale.setScalar(.49)}
 }
 box(base,ivory,0,.53,-.59,2,1,.084);box(base,D,0,.68,-.69,2.28,.62,.172)
 let door=target3(group(base,-.34,.488,.653),'door');box(door,D,.328,0,0,.65,.84,.095);door.rotation.y=d.dogs?-1.36:0
 if(d.tool)workDesk(group(base,0,.036,.04),d.tool)
 let dogs=group(b,1.462,1.06,.63)
 pet3(dogs,-.27,0,0,false,0xc17c46);pet3(dogs,.27,0,0,false,0xecca8a)
 if(!d.tool&&d.lift)for(let i=0;i<3;i++){let q=target3(group(b,-1.44+.57*i,1.1,1.01),'tool'+i);workDesk(q,i+1);q.scale.setScalar(.29)}
 if(!d.book&&!d.rack&&d.lift){let note=target3(group(b,.46,1.232,.97),'note');scoreBook(note).scale.setScalar(.52)}
 if(d.extra===2)placard(a,'กรุงเทพฯ',0,2.29,0,1.78)
 if(d.extra===4)placard(b,'หัวหิน',0,2.58,0,1.78)
}
function farm3(w,i,phase){
 let p=w.pieces[3+i];free(p);p.clear();p.userData.paper='field'
 let active=phase>=2,base=group(p,0,.55,0)
 box(base,0x894e30,0,-.36,0,4.42,.713,3.55)
 for(let j=0;j<4;j++)box(base,j%2?ivory:G,0,-.08-j*.127,0,4.45,.031,3.58)
 box(base,leaf,0,0,0,4.46,.074,3.58)
 function tree(x,z){cyl(base,D,x,.3,z,.057,.7);for(let k=0;k<3;k++)cyl(base,k%2?mint:leaf,x,.61+k*.25,z,0,.78,.45-k*.072,6)}
 function crop(x,z){for(let k=0;k<4;k++)ball(base,k%2?0x5f9345:0xb8c956,x+.094*Math.sin(k*1.54),.189,z+.088*Math.cos(k*1.54),.088,.218,.084).rotation.z=k-1.7}
 function pool(width,depth){box(base,0x428b9c,0,.058,0,width,.084,depth)
 for(let k=0;k<7;k++)box(base,0x92c5c8,Math.sin(k*2)*width*.31,.104,k*.438-1.36,.51,.009,.038)}
 let fx=group(p,0,.55,0),move=group(fx)
 w.effects[i]={fx,move,active,phase}
 if(i===0){
 for(let k=0;k<6;k++)box(base,0xbf863c,-1.69+k*.68,.08,.1,.59,.086,2.65)
 for(let j=0;j<6;j++)ball(base,W,.6+.21*j,1.94+.145*Math.sin(j),-.148,.365,.277,.298)
 ball(base,0xffbb31,-1.52,1.973,-.59,.29)
 let plane=target3(group(fx,phase?active?1:-1:0,1.452,.43),'plane')
 box(plane,ivory,0,0,0,1.16,.19,.26);box(plane,mint,0,.044,0,.22,.036,1.27);box(plane,verm,-.46,.14,0,.184,.32,.086)
 if(active)for(let k=0;k<9;k++)crop(.42+k%3*.49,-.7+.65*Math.floor(k/3))
 }
 if(i===1){
 pool(3.95,3.14)
 if(phase>0){
 move.position.y=.91
 for(let j of [-1,1]){ring(move,G,0,0,j*.48,.75,.067).rotation.x=0;box(base,mint,0,.175,j*.812,2.18,.25,.364);box(base,W,0,.66,j*.812,.117,.882,.107)}
 around(8,(_,a)=>{let u=group(move);u.rotation.z=a;box(u,ivory,0,.38,0,.05,.76,.078);box(u,0xeaa243,0,.748,0,.345,.067,1);box(u,verm,.168,.81,0,.051,.174,1)})}
 else if(phase<0)box(base,D,0,.182,0,3,.177,.252)
 tree(-1.84,-1.13);tree(1.71,-1.287)
 }
 if(i===2||i===5){
 if(i===2){pool(2.13,3.56);tree(1.58,-.93);tree(-1.72,.46)}
 else{box(base,0xa96a34,0,.26,0,4.31,.12,3.25).rotation.x=.14}
 if(phase){let fence=group(base,0,i===2?.19:.423,0);fence.rotation.y=phase<0?PI/2:0
 for(let j=-5;j<=5;j++){
 if(i===2)ball(fence,0x896644,j*.191,0,0,.132,.151,.183)
 else{for(let k=-1;k<=1;k++)cyl(fence,leaf,j*.255+k*.061,.22,0,.014,.613,.05,5).rotation.z=-k*.22
 if(active)for(let k=-1;k<=1;k++)cyl(fence,ivory,j*.261+k*.088,-.61,1.85,.024,.737,.011).rotation.z=k*.2}
 }}
 if(active&&i===5)box(base,0x814121,0,-.351,1.794,3.72,.679,.037)
 if(active)for(let j=0;j<23;j++)ball(base,0x915735,Math.sin(j*7)*.771,i===2?.141:.389,-.23-(j%5)*.057,.063)
 }
 if(i===3){
 for(let j=0;j<6;j++)tree(-1.87+j%2*.53,-.76+Math.floor(j/2)*.83)
 for(let k=0;k<3;k++){box(base,0xb26c34,.37,.094,-.79+k*.76,1.93,.19,.59);if(phase>0)for(let j=0;j<4;j++)crop(-.29+j*.44,-.79+k*.76)}
 cyl(base,D,1.72,.269,1.17,.417,.56,.29,9)
 if(active)for(let j=0;j<5;j++)ball(move,0xef6843,.136*Math.sin(j),.72,.129*Math.cos(j),.178)
 }
 if(i===4){
 for(let j of [-1,1]){
 let plant=group(base,j*1.57,0,-.75);cyl(plant,mint,0,.736,0,.04,1.53)
 around(12,(_,a)=>ball(plant,G,.375*Math.cos(a),1.57+.375*Math.sin(a),0,.151,.165,.08));ball(plant,D,0,1.58,.036,.34,.34,.096)}
 cyl(base,ink,0,.49,0,.396,.97);cyl(base,G,0,.733,0,.41,.071)
 if(phase>0)for(let j=0;j<8;j++)ball(base,0xe58419,-1.38+.28*Math.sin(j),.224,.69+.28*Math.cos(j),.176)
 if(active){box(base,mint,1.41,.583,.768,.82,1.08,.553);cyl(base,G,1.58,1.186,.761,.118,.226);ball(base,G,1.41,.631,1.066,.178,.227,.049)}
 }
 if(i===6){
 cyl(base,D,0,.301,.42,.237,.59,.519);cyl(base,G,0,.668,.42,.716,.165,.46)
 if(phase>0)ball(base,0xa64232,0,.902,.442,.474,.182,.196)
 if(phase<0)cyl(base,ink,0,.935,.42,.246,.379)
 if(active){cyl(move,mint,0,1.287,.426,.028,.614);for(let k of [-1,1])ball(move,leaf,k*.144,1.546,.445,.148,.256,.065).rotation.z=-k*.81}
 box(base,ivory,1.36,.427,-.87,1.269,.853,1.03);cyl(base,verm,1.36,1.079,-.87,.11,.545,1.14,4).rotation.y=.785;tree(-1.46,-.73)}
 batch(base)
 if(i===1){let g=target3(group(fx,0,1.94,0),'oxygen')
 for(let j=0;j<5;j++)ball(g,j===0?0xf5bc4a:active?0x74eeff:0x375253,.245*(j-2),0,0,.089)
 placard(g,'O₂',-.945,0,0,.61)}
 if(i===3)placard(fx,'อากาศเย็น',.53,1.41,-.78,1.59)
 if(i===4&&active)placard(fx,'เชื้อเพลิง',1.386,1.583,.44,1.48)
 if(i===6&&active)placard(fx,'ท่ายาง',1.297,1.76,-.74,1.26)
 if([0,1,2,5].includes(i)&&(active||i===2||i===5)){
 let grains=group(fx);w.effects[i].grains=grains
 for(let k=0;k<24;k++)ball(grains,i===1||i===0?0x98e6f6:0x723517,0,0,0,.045,i===0?.104:.049,.048)}
}
function animateFarms(w,t){
 w.effects.forEach(({move,grains,active},i)=>{
 if(active&&i===1)move.rotation.z=-t*.0014
 if(active&&i===3)move.position.set(.25+1.47*(t%3500)/3500,Math.sin(PI*(t%3500)/3500)*.69,(t%3500)/3500)
 if(active&&i===6){move.scale.y=.957+.043*Math.cos(t*.003)}
 if(grains)grains.children.forEach((o,k)=>{
 let v=(t*.0006+k*.321)%1,u=Math.sin(k*32)
 if(i===0)o.position.set(1+u*.635,1.88-1.69*v,k%4*.287-.58)
 else if(i===1)o.position.set(.5+v*.85,1.28-1.14*v*v,u*.46)
 else{let z=((t*(active?.000137:.00049)+k*.301)%1)*(active&&k%4?1.27:2.96)-1.54;o.position.set(u*.826,i===2?.153:.4-z*.14,z)}
 })
 })
}
