/* GFA LAW, PLLC: Christmas theme (Dec 19 to Dec 31). Lights under the header, gentle snow,
   and a snow on/off switch. Loaded on every page except the filing-exempt homepage. */
(function(){
var d=document,W=window,H=d.documentElement;
function ct(){try{var p=new Intl.DateTimeFormat('en-CA',{timeZone:'America/Chicago',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());return p}catch(e){return new Date().toISOString().slice(0,10)}}
var t=ct(),m=+t.slice(5,7),day=+t.slice(8,10);
if(!(m===12&&day>=19&&day<=31))return;
H.classList.add('xmas');
var ls=function(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}};
/* lights */
var hd=d.querySelector('.hdr');
if(hd){var s=d.createElement('div');s.className='xl';s.setAttribute('aria-hidden','true');
 var n=Math.max(14,Math.min(60,Math.round(innerWidth/34))),h='';
 for(var i=0;i<n;i++)h+='<i class="b'+(i%4)+'" style="animation-delay:'+(((i*37)%23)/10)+'s"></i>';
 s.innerHTML=h;hd.appendChild(s)}
/* snow */
var reduce=W.matchMedia&&W.matchMedia('(prefers-reduced-motion: reduce)').matches;
if(reduce||H.classList.contains('xmas-quiet'))return;
var btn=d.createElement('button');btn.type='button';btn.className='xsw';
var on=ls('gfa_xsnow')!=='0',c,x,P=[],raf=0,w,hh,dpr=Math.min(2,W.devicePixelRatio||1);
function lab(){btn.textContent=on?'\u2744 Snow off':'\u2744 Snow on';btn.setAttribute('aria-pressed',on?'true':'false')}
function rs(){if(!c)return;w=c.width=innerWidth*dpr;hh=c.height=innerHeight*dpr}
function mk(top){return{x:Math.random()*w,y:top?Math.random()*hh:-10,r:(1+Math.random()*2.6)*dpr,v:(.35+Math.random()*.9)*dpr,s:Math.random()*6.3}}
function start(){if(c)return;c=d.createElement('canvas');c.className='xsnow';c.setAttribute('aria-hidden','true');d.body.appendChild(c);x=c.getContext('2d');rs();
 var N=innerWidth<700?40:75;P=[];for(var i=0;i<N;i++)P.push(mk(true));loop()}
function stop(){cancelAnimationFrame(raf);raf=0;if(c){c.remove();c=null}}
function loop(){x.clearRect(0,0,w,hh);x.fillStyle='rgba(255,255,255,.85)';var tt=performance.now()/1000;
 for(var i=0;i<P.length;i++){var p=P[i];p.y+=p.v;p.x+=Math.sin(tt+p.s)*.35*dpr;if(p.y>hh+5){P[i]=mk(false)}x.beginPath();x.arc(p.x,p.y,p.r,0,7);x.fill()}
 raf=requestAnimationFrame(loop)}
addEventListener('resize',rs);
d.addEventListener('visibilitychange',function(){if(d.hidden){cancelAnimationFrame(raf);raf=0}else if(on&&c&&!raf)loop()});
btn.addEventListener('click',function(){on=!on;ls('gfa_xsnow',on?'1':'0');lab();on?start():stop()});
lab();d.body.appendChild(btn);if(on)start();
})();
