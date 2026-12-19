/* GFA LAW, PLLC: full Christmas theme (Dec 19 to Dec 31, Central time), every page.
   Lights under the header, falling snow, trees, gifts, ornaments, stars and candy canes,
   decorated corner trees with gifts that open, a sleigh across the sky, sparkles on tap,
   and one switch to turn the moving parts off. Nothing here blocks a link, form or button. */
(function(){
var d=document,W=window,H=d.documentElement;
function ct(){try{return new Intl.DateTimeFormat('en-CA',{timeZone:'America/Chicago',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date())}catch(e){return new Date().toISOString().slice(0,10)}}
var t=ct(),m=+t.slice(5,7),day=+t.slice(8,10);
if(!(m===12&&day>=19&&day<=31)&&!/[?&]xmas=1/.test(location.search))return;
H.classList.add('xmas');
var ls=function(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}};
var reduce=W.matchMedia&&W.matchMedia('(prefers-reduced-motion: reduce)').matches;
var small=innerWidth<900;
var RED='#c3253a',GOLD='#E2C67C',GREEN='#2f9a52',DKG='#1f6b34',WHITE='#f6f2e6',WINE='#7b1f33';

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
var MSG=['Merry Christmas from GFA LAW!','Peace on earth, and your rights intact.','Glory to God in the highest!','Happy holidays from CJ and Ryan.','May your new year be free.','Know your rights, and have a merry Christmas.'];
function corner(side,id){
 var w=d.createElement('div');w.className='xtree '+side;
 w.innerHTML='<button type="button" class="xt" aria-label="Shake the Christmas tree">'+treeSVG(id)+'</button>'+
  '<div class="xgifts">'+
  '<button type="button" class="xgift" aria-label="Open a gift">'+giftSVG(RED,GOLD)+'</button>'+
  '<button type="button" class="xgift g2" aria-label="Open a gift">'+giftSVG(DKG,RED)+'</button>'+
  '<button type="button" class="xgift g3" aria-label="Open a gift">'+giftSVG(GOLD,WINE)+'</button></div>';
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
sl.innerHTML='<svg viewBox="0 0 260 60"><g fill="'+GOLD+'">'+
 [0,44,88].map(function(x){return '<g transform="translate('+x+',8)"><path d="M10 26q8-10 24-8l6-10 3 1-4 10q6 2 6 8l-2 10h-3l-1-8-14 1-3 8h-3l1-9q-8-1-10-3z"/><path d="M40 8l2-7M40 8l5-5M42 8l6-2" stroke="'+GOLD+'" stroke-width="1.5" fill="none"/></g>'}).join('')+
 '<path d="M150 22h50q14 0 18-12l4 2q-3 18-18 20h-44q-10 0-10-10z"/><path d="M146 40h74q8 0 10-6l3 1q-3 9-13 9h-74z"/><path d="M180 20q4-14 14-12 8 2 4 12" /><circle cx="186" cy="10" r="4" fill="'+RED+'"/></g>'+
 '<path d="M38 34Q90 44 150 30" stroke="'+GOLD+'" stroke-width="1" fill="none"/></svg>';
d.body.appendChild(sl);
function fly(){if(!on)return;sl.classList.remove('go');void sl.offsetWidth;sl.classList.add('go')}

/* ---- canvas: falling things and sparkles ---- */
var c,x,P=[],S=[],raf=0,w,hh,dpr=Math.min(2,W.devicePixelRatio||1),mx=-999,my=-999,mvx=0;
var on=ls('gfa_xsnow')!=='0'&&!reduce;
function rs(){if(!c)return;w=c.width=innerWidth*dpr;hh=c.height=innerHeight*dpr}
var KINDS=['snow','snow','snow','snow','snow','snow','tree','gift','orn','star','cane'];
function mk(top){var k=KINDS[Math.floor(Math.random()*KINDS.length)],big=k!=='snow';
 return{k:k,x:Math.random()*w,y:top?Math.random()*hh:-30*dpr,r:(big?7+Math.random()*7:1+Math.random()*2.6)*dpr,v:(big?.5+Math.random()*.7:.35+Math.random()*.9)*dpr,
  s:Math.random()*6.3,a:Math.random()*6.3,va:(Math.random()-.5)*.03,vx:0,c:[RED,GOLD,GREEN,WHITE][Math.floor(Math.random()*4)]}}
function star(r){x.beginPath();for(var i=0;i<10;i++){var q=i%2?r*.45:r,an=i*Math.PI/5-Math.PI/2;x.lineTo(Math.cos(an)*q,Math.sin(an)*q)}x.closePath();x.fill()}
function draw(p){x.save();x.translate(p.x,p.y);x.rotate(p.a);var r=p.r;
 if(p.k==='snow'){x.fillStyle='rgba(255,255,255,.88)';x.beginPath();x.arc(0,0,r,0,7);x.fill()}
 else if(p.k==='tree'){x.fillStyle='#2f8f4c';x.beginPath();x.moveTo(0,-r*1.3);x.lineTo(r,r*.3);x.lineTo(r*.45,r*.3);x.lineTo(r*1.2,r*1.2);x.lineTo(-r*1.2,r*1.2);x.lineTo(-r*.45,r*.3);x.lineTo(-r,r*.3);x.closePath();x.fill();
  x.fillStyle='#6b4423';x.fillRect(-r*.18,r*1.2,r*.36,r*.4);x.fillStyle=GOLD;x.translate(0,-r*1.3);star(r*.35)}
 else if(p.k==='gift'){x.fillStyle=p.c===GOLD?RED:p.c;x.fillRect(-r,-r*.7,r*2,r*1.6);x.fillStyle=p.c===GOLD?GREEN:GOLD;x.fillRect(-r*.18,-r*.7,r*.36,r*1.6);x.fillRect(-r,-r*.05,r*2,r*.32);
  x.beginPath();x.ellipse(-r*.35,-r*.85,r*.35,r*.2,-.4,0,7);x.ellipse(r*.35,-r*.85,r*.35,r*.2,.4,0,7);x.fill()}
 else if(p.k==='orn'){x.fillStyle=p.c===WHITE?RED:p.c;x.beginPath();x.arc(0,0,r*.8,0,7);x.fill();x.fillStyle='rgba(255,255,255,.45)';x.beginPath();x.arc(-r*.28,-r*.28,r*.22,0,7);x.fill();x.fillStyle='#b9a26a';x.fillRect(-r*.22,-r*1.05,r*.44,r*.3)}
 else if(p.k==='star'){x.fillStyle=GOLD;star(r)}
 else if(p.k==='cane'){x.lineWidth=r*.38;x.lineCap='round';x.strokeStyle=WHITE;x.beginPath();x.moveTo(0,r*1.2);x.lineTo(0,-r*.3);x.arc(-r*.45,-r*.3,r*.45,0,Math.PI,true);x.stroke();
  x.strokeStyle=RED;x.setLineDash([r*.3,r*.3]);x.stroke();x.setLineDash([])}
 x.restore()}
function burst(px,py,nn,kinds){if(!on||!c)return;for(var i=0;i<nn;i++){var an=Math.random()*6.3,sp=(2+Math.random()*5)*dpr,k=kinds[Math.floor(Math.random()*kinds.length)];
 S.push({k:k,x:px*dpr,y:py*dpr,vx:Math.cos(an)*sp,vy:Math.sin(an)*sp-3*dpr,r:(k==='snow'?2.5:5+Math.random()*4)*dpr,a:0,va:(Math.random()-.5)*.3,life:1,c:[RED,GOLD,GREEN,WHITE][i%4]})}if(!raf)loop()}
function start(){if(c)return;c=d.createElement('canvas');c.className='xsnow';c.setAttribute('aria-hidden','true');d.body.appendChild(c);x=c.getContext('2d');rs();
 var N=small?45:85;P=[];for(var i=0;i<N;i++)P.push(mk(true));loop()}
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

/* ---- switch ---- */
var btn=d.createElement('button');btn.type='button';btn.className='xsw';
function lab(){btn.textContent=on?'\u2744 Decorations off':'\u2744 Decorations on';btn.setAttribute('aria-pressed',on?'true':'false');H.classList.toggle('xmas-still',!on)}
btn.addEventListener('click',function(){on=!on;ls('gfa_xsnow',on?'1':'0');lab();if(on){start();fly()}else stop()});
lab();d.body.appendChild(btn);
if(on){start();setTimeout(fly,3500);setInterval(fly,45000)}
})();
