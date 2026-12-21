/* GFA LAW, PLLC: full Christmas theme (Dec 19 to Dec 31, Central time), every page.
   Lights under the header, falling snow, trees, gifts, ornaments, stars and candy canes,
   decorated corner trees with gifts that open, a sleigh across the sky, sparkles on tap,
   and one switch to turn the moving parts off. Nothing here blocks a link, form or button. */
(function(){
var d=document,W=window,H=d.documentElement;
function ct(){try{return new Intl.DateTimeFormat('en-CA',{timeZone:'America/Chicago',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date())}catch(e){return new Date().toISOString().slice(0,10)}}
var t=ct(),m=+t.slice(5,7),day=+t.slice(8,10);
var forceNY=/[?&]ny=1/.test(location.search);
if(!(m===12&&day>=19)&&!(m===1&&day<=2)&&!/[?&]xmas=1/.test(location.search)&&!forceNY)return;
H.classList.add('xmas');
/* Ryan 12/19/2026: Christmas through 12/26, then ease into New Year's (12/27 to 1/2), then regular business */
var ny=forceNY||(m===12&&day>=27)||(m===1);
if(ny)H.classList.add('xny');
/* ---- Christmas seal: green and red (Ryan 12/19/2026) ---- */
[].forEach.call(d.querySelectorAll('img[src*="seal-300"]'),function(im){im.src=im.getAttribute('src').replace(/seal-300\.(png|webp)/,(im.closest('.brand')?'seal-ornament-sm.webp':'seal-ornament.webp')+'?v=5');/* Ryan 12/19/2026: a real turning glass ball (video from Grok Imagine, keyed to transparent), not a tilted picture */
 var vt=d.createElement('video'),okv=false;try{okv=!!vt.canPlayType('video/webm; codecs="vp9"')&&!/^((?!chrome|android).)*safari/i.test(navigator.userAgent)}catch(e){}
 if(okv&&!reduce){vt.src='/assets/xmas/img/seal-ornament-turn.webm?v=2';vt.muted=true;vt.loop=true;vt.autoplay=true;vt.playsInline=true;vt.setAttribute('playsinline','');vt.setAttribute('aria-hidden','true');
  vt.poster=im.src;vt.className=im.className+' xvid';if(im.getAttribute('width'))vt.width=im.width;if(im.getAttribute('height'))vt.height=im.height;
  im.parentNode.insertBefore(vt,im);im.style.display='none';vt.play&&vt.play().catch(function(){})}if(im.srcset)im.removeAttribute('srcset')});
[].forEach.call(d.querySelectorAll('source[srcset*="seal-300"]'),function(so){so.srcset=so.srcset.replace(/seal-300\.(png|webp)/g,'seal-ornament.webp?v=5')});
var ls=function(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}};
var reduce=W.matchMedia&&W.matchMedia('(prefers-reduced-motion: reduce)').matches;
var small=innerWidth<900;
var IMG='/assets/xmas/img/',IM=function(n){return IMG+'xm-'+n+'.webp'};
var RED='#c3253a',GOLD='#E2C67C',GREEN='#2f9a52',DKG='#1f6b34',WHITE='#f6f2e6',WINE='#7b1f33';

/* ---- intro: a real tree, then the camera zooms into the GFA LAW ornament (once per visit) ---- */
(function(){var seen=false;try{seen=sessionStorage.getItem('gfa_xintro')==='1';sessionStorage.setItem('gfa_xintro','1')}catch(e){}
 if(seen||reduce||location.pathname!=='/')return;
 var ov=d.createElement('div');ov.className='xintro';ov.setAttribute('aria-hidden','true');
 ov.innerHTML='<div class="xin-img" style="background-image:url('+IMG+(innerWidth<900?'xm-scene-m.webp':'xm-scene.webp')+')"></div><p class="xin-t">'+(ny?'Happy New Year':'Merry Christmas')+'<span>from GFA LAW</span></p>';
 d.body.appendChild(ov);H.classList.add('xin-lock');
 function end(){if(!ov)return;ov.classList.add('out');H.classList.remove('xin-lock');var o=ov;ov=null;setTimeout(function(){o.remove()},800)}
 ov.addEventListener('click',end);addEventListener('keydown',end,{once:true});addEventListener('wheel',end,{once:true,passive:true});addEventListener('touchstart',end,{once:true,passive:true});
 /* fit the zoom to this screen: the ornament fills about 85% of the height (or 90% of the width on phones) */
 var W0=innerWidth,H0=innerHeight,ar=1672/941,dW=Math.max(W0,H0*ar),dH=dW/ar,s1=Math.min(.86*H0/(.80*dH),.9*W0/(.36*dW)),s0=s1*.55;
 var gi=ov.querySelector('.xin-img');gi.style.transform='scale('+s0.toFixed(3)+')';
 requestAnimationFrame(function(){requestAnimationFrame(function(){if(ov){ov.classList.add('go');gi.style.transform='scale('+s1.toFixed(3)+')'}})});
 setTimeout(end,3600);
})();

/* ---- lights under the header ---- */
var hd=d.querySelector('.hdr');
if(hd){var s=d.createElement('div');s.className='xl';s.setAttribute('aria-hidden','true');
 var n=Math.max(14,Math.min(60,Math.round(innerWidth/34))),h='';
 for(var i=0;i<n;i++)h+='<i class="b'+(i%4)+'" style="animation-delay:'+(((i*37)%23)/10)+'s"></i>';
 s.innerHTML=h;hd.appendChild(s)}

/* ---- corner trees with gifts ---- */
function treeSVG(id){
 return '<svg viewBox="0 0 120 150" aria-hidden="true"><defs><linearGradient id="tg'+id+'" x1="0" x2="1"><stop offset="0" stop-color="#1c5e2f"/><stop offset=".5" stop-color="#2f8f4c"/><stop offset="1" stop-color="#1c5e2f"/></linearGradient></defs>'+
 '<rect x="53" y="122" width="14" height="18" rx="2" fill="#6b4423"/>'+
 '<path d="M60 14 98 70H82l22 30H84l24 26H12l24-26H16l22-30H22z" fill="url(#tg'+id+')"/>'+
 '<path d="M34 64q26 12 52 0M26 94q34 14 68 0M20 120q40 12 80 0" fill="none" stroke="'+GOLD+'" stroke-width="2" opacity=".8"/>'+
 '<g class="xo"><circle cx="48" cy="56" r="4" fill="'+RED+'"/><circle cx="74" cy="60" r="4" fill="'+GOLD+'"/><circle cx="40" cy="84" r="4.5" fill="'+WHITE+'"/><circle cx="66" cy="90" r="4.5" fill="'+RED+'"/><circle cx="86" cy="86" r="4" fill="'+GOLD+'"/><circle cx="32" cy="112" r="5" fill="'+GOLD+'"/><circle cx="58" cy="116" r="5" fill="'+WHITE+'"/><circle cx="84" cy="112" r="5" fill="'+RED+'"/></g>'+
 '<path class="xstar" d="m60 2 3.5 7.2 7.9 1.1-5.7 5.6 1.3 7.9L60 20.1l-7 3.7 1.3-7.9-5.7-5.6 7.9-1.1z" fill="'+GOLD+'"/></svg>'}
function giftSVG(c,r){return '<svg viewBox="0 0 40 40" aria-hidden="true"><g class="lid"><rect x="2" y="10" width="36" height="9" rx="2" fill="'+c+'"/><rect x="17" y="10" width="6" height="9" fill="'+r+'"/><path d="M20 10c-6-8-14-4-8 0M20 10c6-8 14-4 8 0" fill="none" stroke="'+r+'" stroke-width="3"/></g><rect x="5" y="19" width="30" height="19" rx="2" fill="'+c+'"/><rect x="17" y="19" width="6" height="19" fill="'+r+'"/></svg>'}
var MSG=['Merry Christmas from GFA LAW!','\u201cFor unto us a child is born, unto us a son is given.\u201d Isaiah 9:6','\u201cGlory to God in the highest, and on earth peace, good will toward men.\u201d Luke 2:14',
 '\u201cO come, let us adore him, Christ the Lord.\u201d','\u201cBehold, I bring you good tidings of great joy.\u201d Luke 2:10','Merry Christmas from CJ and Ryan!',
 '\u201cAnd thou shalt call his name JESUS: for he shall save his people from their sins.\u201d Matthew 1:21','\u201cAnd the Word was made flesh, and dwelt among us.\u201d John 1:14','Joy to the world, the Lord is come!'];
function corner(side,id){
 var w=d.createElement('div');w.className='xtree '+side;
 w.innerHTML='<button type="button" class="xt" aria-label="Shake the Christmas tree"><img src="'+IM('tree')+'" alt=""></button>'+
  '<div class="xgifts"><button type="button" class="xgift" aria-label="Open a gift"><img src="'+IM('gifts')+'" alt=""></button></div>';
 d.body.appendChild(w);
 w.querySelector('.xt').addEventListener('click',function(e){var b=this;b.classList.remove('shake');void b.offsetWidth;b.classList.add('shake');burst(e.clientX,e.clientY,24,['orn','star','snow'])});
 [].forEach.call(w.querySelectorAll('.xgift'),function(g){g.addEventListener('click',function(e){
  if(g.classList.contains('open')){g.classList.remove('open');return}
  g.classList.add('open');var r=g.getBoundingClientRect();burst(r.left+r.width/2,r.top,30,['star','orn','gift','cane']);
  toast(MSG[Math.floor(Math.random()*MSG.length)]);setTimeout(function(){g.classList.remove('open')},4000)})});
 return w}
var trees=[];
trees.push(corner('r','r'));
if(!small)trees.push(corner('l','l'));

/* ---- toast ---- */
var tb;function toast(txt){if(!tb){tb=d.createElement('div');tb.className='xtoast';tb.setAttribute('role','status');d.body.appendChild(tb)}
 tb.textContent=txt;tb.classList.remove('on');void tb.offsetWidth;tb.classList.add('on')}

/* ---- sleigh ---- */
var sl=d.createElement('div');sl.className='xsleigh';sl.setAttribute('aria-hidden','true');
sl.innerHTML='<img src="'+IM('sleigh')+'" alt="">';
d.body.appendChild(sl);
function fly(){if(!on)return;sl.classList.remove('go');void sl.offsetWidth;sl.classList.add('go')}

/* ---- canvas: falling things and sparkles ---- */
var c,x,P=[],S=[],raf=0,w,hh,dpr=Math.min(2,W.devicePixelRatio||1),mx=-999,my=-999,mvx=0;
var on=!reduce;  /* Ryan 12/19/2026: no off switch; it's Christmas */
function rs(){if(!c)return;w=c.width=innerWidth*dpr;hh=c.height=innerHeight*dpr}
var KINDS=ny?['snow','snow','snow','snow','star','star','gorn','conf','conf','conf','conf','conf']:['snow','snow','snow','snow','snow','snow','snow','tree','gift','orn','gorn','star','cane','holly','wreath'];
var SPR={tree:'tree',gift:'gifts',orn:'ornament-red',gorn:'ornament-gold',cane:'candycane',holly:'holly',wreath:'wreath'},SI={};
Object.keys(SPR).forEach(function(k){var im=new Image();im.src=IM(SPR[k]);SI[k]=im});
function mk(top){var k=KINDS[Math.floor(Math.random()*KINDS.length)],big=k!=='snow';
 return{k:k,x:Math.random()*w,y:top?Math.random()*hh:-30*dpr,r:(big?11+Math.random()*11:1+Math.random()*2.6)*dpr,v:(big?.5+Math.random()*.7:.35+Math.random()*.9)*dpr,
  s:Math.random()*6.3,a:Math.random()*6.3,va:(Math.random()-.5)*.03,vx:0,c:[RED,GOLD,GREEN,WHITE][Math.floor(Math.random()*4)]}}
function star(r){x.beginPath();for(var i=0;i<10;i++){var q=i%2?r*.45:r,an=i*Math.PI/5-Math.PI/2;x.lineTo(Math.cos(an)*q,Math.sin(an)*q)}x.closePath();x.fill()}
function draw(p){x.save();x.translate(p.x,p.y);x.rotate(p.a);var r=p.r;
 var si=SI[p.k];if(si&&si.complete&&si.naturalWidth){var sc=r*2.6/Math.max(si.naturalWidth,si.naturalHeight);x.drawImage(si,-si.naturalWidth*sc/2,-si.naturalHeight*sc/2,si.naturalWidth*sc,si.naturalHeight*sc);x.restore();return}
 if(p.k==='snow'){x.fillStyle='rgba(255,255,255,.88)';x.beginPath();x.arc(0,0,r,0,7);x.fill()}
 else if(p.k==='tree'){x.fillStyle='#2f8f4c';x.beginPath();x.moveTo(0,-r*1.3);x.lineTo(r,r*.3);x.lineTo(r*.45,r*.3);x.lineTo(r*1.2,r*1.2);x.lineTo(-r*1.2,r*1.2);x.lineTo(-r*.45,r*.3);x.lineTo(-r,r*.3);x.closePath();x.fill();
  x.fillStyle='#6b4423';x.fillRect(-r*.18,r*1.2,r*.36,r*.4);x.fillStyle=GOLD;x.translate(0,-r*1.3);star(r*.35)}
 else if(p.k==='gift'){x.fillStyle=p.c===GOLD?RED:p.c;x.fillRect(-r,-r*.7,r*2,r*1.6);x.fillStyle=p.c===GOLD?GREEN:GOLD;x.fillRect(-r*.18,-r*.7,r*.36,r*1.6);x.fillRect(-r,-r*.05,r*2,r*.32);
  x.beginPath();x.ellipse(-r*.35,-r*.85,r*.35,r*.2,-.4,0,7);x.ellipse(r*.35,-r*.85,r*.35,r*.2,.4,0,7);x.fill()}
 else if(p.k==='orn'){x.fillStyle=p.c===WHITE?RED:p.c;x.beginPath();x.arc(0,0,r*.8,0,7);x.fill();x.fillStyle='rgba(255,255,255,.45)';x.beginPath();x.arc(-r*.28,-r*.28,r*.22,0,7);x.fill();x.fillStyle='#b9a26a';x.fillRect(-r*.22,-r*1.05,r*.44,r*.3)}
 else if(p.k==='star'){x.fillStyle=GOLD;star(r)}
 else if(p.k==='conf'){x.fillStyle=[GOLD,'#f3e3b0','#d8d8d8',GOLD][Math.floor(p.s)%4];x.fillRect(-r*.55,-r*.22,r*1.1,r*.44)}
 else if(p.k==='cane'){x.lineWidth=r*.38;x.lineCap='round';x.strokeStyle=WHITE;x.beginPath();x.moveTo(0,r*1.2);x.lineTo(0,-r*.3);x.arc(-r*.45,-r*.3,r*.45,0,Math.PI,true);x.stroke();
  x.strokeStyle=RED;x.setLineDash([r*.3,r*.3]);x.stroke();x.setLineDash([])}
 x.restore()}
function burst(px,py,nn,kinds){if(!on||!c)return;for(var i=0;i<nn;i++){var an=Math.random()*6.3,sp=(2+Math.random()*5)*dpr,k=kinds[Math.floor(Math.random()*kinds.length)];
 S.push({k:k,x:px*dpr,y:py*dpr,vx:Math.cos(an)*sp,vy:Math.sin(an)*sp-3*dpr,r:(k==='snow'?2.5:5+Math.random()*4)*dpr,a:0,va:(Math.random()-.5)*.3,life:1,c:[RED,GOLD,GREEN,WHITE][i%4]})}if(!raf)loop()}
function start(){if(c)return;c=d.createElement('canvas');c.className='xsnow';c.setAttribute('aria-hidden','true');d.body.appendChild(c);x=c.getContext('2d');rs();
 var N=small?34:110;P=[];for(var i=0;i<N;i++)P.push(mk(true));loop()}
function stop(){cancelAnimationFrame(raf);raf=0;if(c){c.remove();c=null}P=[];S=[]}
function loop(){if(!c){raf=0;return}x.clearRect(0,0,w,hh);var tt=performance.now()/1000;mvx*=.94;
 for(var i=0;i<P.length;i++){var p=P[i];p.y+=p.v;p.x+=Math.sin(tt+p.s)*.35*dpr+p.vx;p.vx*=.95;p.a+=p.va;
  var dx=p.x-mx,dy=p.y-my,dd=dx*dx+dy*dy,R=90*dpr;if(dd<R*R){var f=(1-Math.sqrt(dd)/R)*2.2*dpr;p.vx+=(dx>0?f:-f)+mvx*.05;p.y-=f*.3}
  if(p.y>hh+30*dpr||p.x<-40*dpr||p.x>w+40*dpr)P[i]=mk(false);draw(p)}
 for(var j=S.length-1;j>=0;j--){var q=S[j];q.vy+=.18*dpr;q.x+=q.vx;q.y+=q.vy;q.a+=q.va;q.life-=.012;if(q.life<=0||q.y>hh+40){S.splice(j,1);continue}x.globalAlpha=Math.max(0,q.life);draw(q);x.globalAlpha=1}
 raf=requestAnimationFrame(loop)}
addEventListener('resize',rs);
addEventListener('pointermove',function(e){mvx=(e.clientX*dpr-mx);mx=e.clientX*dpr;my=e.clientY*dpr},{passive:true});
addEventListener('pointerleave',function(){mx=my=-999});
d.addEventListener('pointerdown',function(e){var tg=e.target;if(tg.closest&&tg.closest('a,button,input,select,textarea,label,iframe,[role=button],.nav'))return;burst(e.clientX,e.clientY,14,['snow','star','orn'])},{passive:true});
d.addEventListener('visibilitychange',function(){if(d.hidden){cancelAnimationFrame(raf);raf=0}else if(on&&c&&!raf)loop()});


/* ---- countdown in the greeting strip ---- */
var cd=d.querySelector('.closure.xm p');
var cs=d.querySelector('.closure.xm');if(cs){var ho=d.createElement('img');ho.className='xholly';ho.src=IM('holly');ho.alt='';cs.appendChild(ho)}
if(ny){var es=/^\/es/.test(location.pathname),xg=d.querySelector('.closure .xg');if(xg)xg.textContent=es?'Feliz A\u00f1o Nuevo':'Happy New Year';}
if(cd){var left=25-day,txt=ny?(m===1?'Happy New Year! Welcome to 2027.':(32-day)+(32-day===1?' day':' days')+' until 2027'):left>1?left+' days until Christmas':left===1?'Christmas Eve! One day until Christmas':left===0?'Christmas Day! Christ is born.':'';
 if(txt){var b=d.createElement('span');b.className='xcd';b.textContent=txt;cd.appendChild(b)}}

/* ---- star of Bethlehem, hanging ornaments and holly in the first hero ---- */
var hero=d.querySelector('.hero,.phero');
if(hero){
 var st=d.createElement('div');st.className='xbeth';st.setAttribute('aria-hidden','true');
 st.innerHTML='<svg viewBox="0 0 200 200"><defs><radialGradient id="xbg"><stop offset="0" stop-color="#fff8dc" stop-opacity=".95"/><stop offset=".25" stop-color="#E2C67C" stop-opacity=".55"/><stop offset="1" stop-color="#E2C67C" stop-opacity="0"/></radialGradient></defs>'+
  '<circle cx="100" cy="100" r="96" fill="url(#xbg)"/><g fill="#fff8dc"><path d="M100 6 106 92 194 100 106 108 100 194 94 108 6 100 94 92z"/><path d="M100 40 104 96 160 100 104 104 100 160 96 104 40 100 96 96z" transform="rotate(45 100 100)" opacity=".7"/></g></svg>';
 hero.appendChild(st);
 var og=d.createElement('div');og.className='xorns';
 var cols=[RED,GOLD,GREEN,WHITE,RED,GOLD,WINE],k=small?4:7,hh2='';
 for(var o=0;o<k;o++){var len=40+((o*53)%90);
  hh2+='<button type="button" class="xorn" aria-label="Ornament" style="left:'+(6+o*(88/(k-1||1)))+'%;--len:'+len+'px;animation-delay:-'+(o*.7)+'s"><img src="'+IM(o%2?'ornament-gold':'ornament-red')+'" alt=""></button>'}
 og.innerHTML=hh2;hero.appendChild(og);
 [].forEach.call(og.querySelectorAll('.xorn'),function(b){b.addEventListener('click',function(e){b.classList.remove('spin');void b.offsetWidth;b.classList.add('spin');burst(e.clientX,e.clientY,18,['star','snow','orn']);chime(660+Math.random()*440)})});
}

/* ---- nativity and snowbank above the footer ---- */
var ft=d.querySelector('.ftr');
if(ft){var nv=d.createElement('div');nv.className='xnat';
 nv.innerHTML='<div class="xbank" aria-hidden="true"></div><img class="xwr l" src="'+IM('wreath')+'" alt=""><img class="xwr r" src="'+IM('wreath')+'" alt=""><div class="xnat-in"><svg viewBox="0 0 420 170" aria-hidden="true"><g fill="none" stroke="#E2C67C" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">'+
  '<path d="M90 160V78L210 22l120 56v82"/><path d="M70 86 210 18l140 68"/><path d="M110 160V90M310 160V90"/>'+
  '<path d="M172 160l8-34h60l8 34M176 140h68"/><path d="M186 126q24-14 48 0"/><circle cx="210" cy="118" r="6"/>'+
  '<circle cx="150" cy="92" r="8"/><path d="M150 100q-20 20-16 60h32q4-40-16-60z"/><path d="M142 92q8-14 16 0"/>'+
  '<circle cx="270" cy="86" r="8"/><path d="M270 94q-18 22-14 66h28q4-44-14-66z"/><path d="M286 96v64"/>'+
  '</g><path fill="#fff8dc" d="M210 0l3 9 9 1-9 3-3 9-3-9-9-3 9-1z"/><path d="M210 22V8" stroke="#fff8dc" stroke-width="1" opacity=".6"/></svg>'+
  '<p class="xverse">\u201cFor unto you is born this day in the city of David a Saviour, which is Christ the Lord.\u201d <span>Luke 2:11</span></p>'+
  '<p class="xwish">Merry Christmas from all of us at GFA LAW</p></div>';
 ft.parentNode.insertBefore(nv,ft)}

/* ---- snowman beside the left tree ---- */
if(!small){var sm=d.createElement('button');sm.type='button';sm.className='xsnowman';sm.setAttribute('aria-label','Snowman');
 sm.innerHTML='<img src="'+IM('snowman')+'" alt="">';
 d.body.appendChild(sm);sm.addEventListener('click',function(e){sm.classList.remove('hop');void sm.offsetWidth;sm.classList.add('hop');burst(e.clientX,e.clientY,20,['snow']);toast('Merry Christmas from GFA LAW!')})}

/* ---- carol: Joy to the World (Isaac Watts, 1719; tune 1839, public domain) ---- */
var AC=null;function ctx(){if(!AC){var A=W.AudioContext||W.webkitAudioContext;if(!A)return null;AC=new A()}return AC}
function bell(f,t0,dur,vol){var a=ctx();if(!a)return;var o=a.createOscillator(),o2=a.createOscillator(),g=a.createGain();o.type='sine';o2.type='triangle';o.frequency.value=f;o2.frequency.value=f*2;
 g.gain.setValueAtTime(0,t0);g.gain.linearRampToValueAtTime(vol||.18,t0+.02);g.gain.exponentialRampToValueAtTime(.001,t0+dur);o.connect(g);o2.connect(g);g.connect(a.destination);o.start(t0);o2.start(t0);o.stop(t0+dur+.05);o2.stop(t0+dur+.05)}
function chime(f){var a=ctx();if(a)bell(f,a.currentTime,1.2,.12)}
var NT={D4:293.66,E4:329.63,'F#4':369.99,G4:392,A4:440,B4:493.88,'C#5':554.37,D5:587.33};
var JOY=[['D5',1.5],['C#5',.5],['B4',1.5],['A4',.5],['G4',1.5],['F#4',.5],['E4',1],['D4',1.5],['A4',.5],['B4',1.5],['B4',.5],['C#5',1.5],['C#5',.5],['D5',3]];
var playing=false;
function carol(){var a=ctx();if(!a||playing)return;if(a.state==='suspended')a.resume();playing=true;var t=a.currentTime+.1,q=.42;
 JOY.forEach(function(n){bell(NT[n[0]],t,Math.max(.5,n[1]*q*1.6),.16);t+=n[1]*q});
 cb.classList.add('on');setTimeout(function(){playing=false;cb.classList.remove('on')},(t-a.currentTime)*1000);toast('Joy to the world, the Lord is come!')}
/* Christmas music: an original instrumental made with Suno for GFA LAW. On by default (Ryan 12/19/2026).
   Browsers allow sound only after the visitor's first tap, click or key press, so it starts then; it resumes where it
   left off on the next page; the button turns it off for the rest of the visit. */
var ss=function(k,v){try{if(v===undefined)return sessionStorage.getItem(k);sessionStorage.setItem(k,v)}catch(e){return null}};
var aud=new Audio('/assets/xmas/music/christmas-1.mp3'),cb=d.createElement('button');aud.loop=true;aud.volume=.5;aud.preload='auto';
cb.type='button';cb.className='xcarol';
function setLab(){var p=!aud.paused;cb.classList.toggle('on',p);cb.innerHTML='<span class="xn">\u266A</span><span class="xt2">'+(p?' Music on':' Christmas music')+'</span>';cb.setAttribute('aria-label',p?'Music on, tap to turn off':'Play Christmas music')}
try{var t0=parseFloat(ss('gfa_xmus_t')||'0');if(t0)aud.addEventListener('loadedmetadata',function(){try{aud.currentTime=t0%(aud.duration||9999)}catch(e){}},{once:true})}catch(e){}
function tryPlay(){if(ss('gfa_xmus')==='off')return Promise.resolve();return aud.play().then(setLab).catch(function(){})}
var kick=function(e){if(e&&e.target&&cb.contains(e.target))return;tryPlay();['pointerdown','keydown','touchstart'].forEach(function(ev){removeEventListener(ev,kick,true)})};
tryPlay().then(function(){if(aud.paused&&ss('gfa_xmus')!=='off')['pointerdown','keydown','touchstart'].forEach(function(ev){addEventListener(ev,kick,true)})});
cb.addEventListener('click',function(e){e.stopPropagation();if(aud.paused){ss('gfa_xmus','on');aud.play().then(setLab).catch(function(){})}else{ss('gfa_xmus','off');aud.pause();setLab()}});
addEventListener('pagehide',function(){ss('gfa_xmus_t',String(aud.currentTime||0))});
setInterval(function(){if(!aud.paused)ss('gfa_xmus_t',String(aud.currentTime))},2000);
aud.addEventListener('play',setLab);aud.addEventListener('pause',setLab);setLab();
d.body.appendChild(cb);

/* ---- sparkle trail ---- */
var lastT=0;if(!small)addEventListener('pointermove',function(e){var n2=performance.now();if(n2-lastT<70||!on)return;lastT=n2;
 if(c)S.push({k:Math.random()<.7?'star':'snow',x:e.clientX*dpr,y:e.clientY*dpr,vx:(Math.random()-.5)*dpr,vy:-.5*dpr,r:(2+Math.random()*2.5)*dpr,a:0,va:.1,life:.7,c:GOLD})},{passive:true});

/* ---- start ---- */
H.classList.toggle('xmas-still',!on);
if(on){start();setTimeout(fly,3500);setInterval(fly,90000)}
})();
