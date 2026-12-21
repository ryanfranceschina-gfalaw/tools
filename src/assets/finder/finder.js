/* GFA LAW, PLLC: Request a Case Review module (Ryan 12/19/2026).
   The one place a visitor gets an intake form: a few quick questions, then the one MyCase form
   built for their matter (so we need no gap fillers). Every "Request a Case Review" link on the
   site opens it full screen; /contact/contact-gfa-law shows it on the page itself. */
(function(){
var d=document;
function mount(root){

var F='https://gfa-law-pllc.mycase.com/contact_us/';
var CRIM=F+'5z5x4nuEAqH9Rj9QrGyBdDBy', PB=F+'tV99Frbor6aVhkfXGLK2Abhc';
var W={
 traffic:['Traffic Stop or Detention','8hyvwqY2APZNGq6tRRFTGFEv'],
 arrest:['Arrest Without Probable Cause','wk8yVYGCyjEjiZvwMs5mDDF8'],
 force:['Excessive Force or Injury by Police','z2kVE5HDdBjmQKaq83mTFF9E'],
 jail:['Jail, Prison or Custody Conditions','Bxajjro29kN1PY8TJM78BnSY'],
 search:['Home Entry, Search or Seized Property','BeySrRiWZBsWtPVNGST4E47r'],
 police:['Police Encounters','Qu3JnbDKRwQMpuzUigWp6xX9'],
 speech:['Free Speech, Recording and Retaliation','BQQZ1Aepwj5ZLMVPenqhdDK4'],
 guns:['Firearms and Second Amendment','XK1FxthgrneJwHHtDYgPorwt'],
 records:['Public Records Request Denied or Ignored','BjgeeK33EJretrQjMup4g7jF'],
 school:['School or University Discipline','vMR7u5P4tetsmZaEmYnqNgik'],
 code:['Code Enforcement, Permits or Property','fqQ41ziPGs2yU9ZfiVqQ2NYU'],
 license:['Professional License Action','dJ4ca7Y3MLVZKvKHfy3gvpLA'],
 gov:['Government Agencies','aYLyubUTk79oMPoZH77hPBdS'],
 work:['Employment and Workplace','k4fEWk2DABDzDAo7C2CuBDGE'],
 po:['Protective Order','XoAnp5tk4eDa2u3CQ6Nf2Jao'],
 contract:['Contract or Agreement Review','vYAz2LjmujyD642teeA7ksn3'],
 dispute:['Dispute or Demand Letter','GLs91HxCMAN8pKoUKgZtFYQy'],
 clear:['Record Clearing (Expunction or Nondisclosure)','kfJxTGJaCD2k1u7WxYQ9m1h6'],
 other:['General Civil Matter','cWTQ8ouhC61zdqTNAq3vUXuo']};
var hist=[], body=root.querySelector('.rf-body'), stepEl=root.querySelector('.rf-step');
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
function show(fn){hist.push(fn);fn();}
function back(){hist.pop();var f=hist[hist.length-1];if(f)f();}
function backBtns(){return hist.length>1?'<button type="button" class="rf-back" data-b="1">Back</button><button type="button" class="rf-back" data-r="1">Start over</button>':'';}
function wire(){var b=body.querySelector('[data-b]');if(b)b.onclick=back;var r=body.querySelector('[data-r]');if(r)r.onclick=function(){hist=[];show(q1);};}
function ask(n,q,opts){
 stepEl.textContent='Question '+n;
 var h='<p class="rf-q" id="rf-q">'+esc(q)+'</p><div class="rf-opts" role="group" aria-labelledby="rf-q">';
 opts.forEach(function(o,i){h+='<button type="button" class="rf-o'+(o[2]?' pb':'')+'" data-i="'+i+'">'+esc(o[0])+'</button>';});
 body.innerHTML=h+'</div>'+backBtns(); wire();
 body.querySelectorAll('.rf-o').forEach(function(b){b.onclick=function(){show(opts[+b.dataset.i][1]);};});
 if(hist.length>1){var f=body.querySelector('.rf-o');if(f)f.focus();}
}
var URG='<p class="rf-warn"><b>Court date, deadline, or someone in jail in the next 7 days?</b> Call the office now at <a href="tel:+12544051726">254-405-1726</a>, then send the form. Deadlines keep running until you sign an agreement with GFA LAW.</p>';
var PBALT='<p class="rf-alt">Cannot pay? <a href="#" data-pb="1">Send a pro bono request instead</a>.</p>';
function result(title,price,text,label,url,ext,pbalt){
 stepEl.textContent='Your form';
 body.innerHTML='<div class="rf-res"><h2 tabindex="-1">'+esc(title)+'</h2><span class="rf-price">'+esc(price)+'</span>'+text+URG+
 '<a class="btn rf-go" href="'+url+'"'+(ext?' target="_blank" rel="noopener"':'')+'>'+esc(label)+'</a>'+(pbalt?PBALT:'')+'</div>'+backBtns();
 wire(); var p=body.querySelector('[data-pb]'); if(p)p.onclick=function(e){e.preventDefault();show(probono);};
 body.querySelector('h2').focus();
}
function wlr(k){return function(){var c=W[k];result(c[0],'$350 Written Legal Review',
 '<p>Fill out this form about what happened, then pay the $350 fee. A licensed attorney studies it and sends you a written analysis, with no meeting required. Texas and Maryland matters.</p>',
 'Open the '+c[0]+' form',F+c[1],true,true);};}
function crim(){result('Criminal Defense Consultation','$350 consultation',
 '<p>Fill out the criminal intake, pay the $350 consultation fee, and meet with an attorney in our Temple office or by video. Starting fees for representation are on our <a href="/criminal">criminal defense page</a>. Texas matters only.</p>',
 'Open the Criminal Defense form',CRIM,true,true);}
function ffrr(){result('Restore My Rights (federal firearm rights)','Free screening',
 '<p><b>The screening is free. There is no $350 fee and no consultation fee.</b> Answer four screening questions. If nothing rules you out, you continue to our secure application and we check your eligibility. There is no consultation fee.</p><p>If we take your matter, our $5,000 fee is paid in advance into our client trust account. The Department limits how many applications it accepts, and no one can guarantee a place. If your application does not get a place in the window, we refund $4,000; the firm keeps $1,000 for preparing your application, credited toward your next application with us.</p>',
 'Start Restore My Rights','/tools/restore-my-rights',false,false);}
function probono(){result('Pro Bono Request','No fee',
 '<p><b>Please read this first. A pro bono request is not a case review, and nothing about it is guaranteed.</b> We keep pro bono requests on file for the times our attorneys may be able to take one on. We may never get to yours. We cannot promise that an attorney will read it, when that might happen, or that we will contact you.</p>'+
 '<p>You are welcome to send us everything. Fill out the form as completely as you can and attach your documents, photos and video. We keep all of it on file for future review.</p>'+
 '<p>Sending a request does not make GFA LAW your lawyer and does not stop any deadline. GFA LAW attorneys are not court-appointed counsel; if you are charged with a crime and cannot afford a lawyer, ask the court or the magistrate for one. For free legal help now, try <a href="https://texaslawhelp.org" target="_blank" rel="noopener">TexasLawHelp.org</a> or the State Bar Lawyer Referral line at 1-800-252-9690.</p>',
 'Open the Pro Bono Request form',PB,true,false);}
function police(){ask(3,'What happened?',[
 ['I was pulled over, stopped or held',wlr('traffic')],
 ['I was arrested without a good reason',wlr('arrest')],
 ['Force was used or I was hurt',wlr('force')],
 ['Jail or prison conditions or medical care',wlr('jail')],
 ['My home was searched or property was taken',wlr('search')],
 ['Something else with the police',wlr('police')]]);}
function gov(){ask(3,'What happened?',[
 ['I was punished for speaking, filming, posting or protesting',wlr('speech')],
 ['A public records request was denied or ignored',wlr('records')],
 ['A school or university',wlr('school')],
 ['Code enforcement, a permit or my property',wlr('code')],
 ['A professional license',wlr('license')],
 ['Something else with a government office',wlr('gov')]]);}
function guns(){ask(3,'Which is it?',[
 ['Federal law bars me from having guns and I want my rights back',ffrr],
 ['Carrying, owning, or getting a seized gun back',wlr('guns')]]);}
function other(){ask(3,'Which is closest?',[
 ['Clearing an old arrest or charge from my record',wlr('clear')],
 ['I was fired or punished at work',wlr('work')],
 ['A protective order',wlr('po')],
 ['A contract, a demand letter or a dispute',biz],
 ['Something else',wlr('other')]]);}
function biz(){ask(4,'Which fits best?',[
 ['I want a contract or agreement reviewed',wlr('contract')],['A demand letter or a dispute with a person or business',wlr('dispute')]]);}
function what(){ask(2,'What is this about?',[
 ['A criminal charge, a warrant or an investigation',crim],
 ['The police or a jail',police],
 ['A city, county, agency or school',gov],
 ['Guns and gun rights',guns],
 ['Something else',other]]);}
function q1(){ask(1,'Can you pay a fee to get started? Most matters start at $350. Federal gun rights screening is free.',[
 ['I want my federal gun rights restored (free screening)',ffrr],
 ['Yes',what],
 ['No, I need free (pro bono) help',probono,1]]);}
show(q1);
 return {reset:function(){hist=[];show(q1);}};
}
var shell='<div class="rf-top"><p class="rf-step">Question 1</p></div><div class="rf-body"></div>'+
 '<p class="rf-foot">General information, not legal advice. Sending a form does not make GFA LAW your lawyer.</p>';
/* inline on the contact page */
var inl=d.getElementById('finder');
if(inl){inl.innerHTML=shell;mount(inl);}
/* full screen everywhere else */
var ov=null,inst=null,last=null;
function open(){
 if(!ov){ov=d.createElement('div');ov.className='rfo';ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');ov.setAttribute('aria-label','Request a Case Review');
  ov.innerHTML='<div class="rfo-card"><div class="rfo-head"><div><p class="rfo-eye">GFA LAW, PLLC</p><h2 class="rfo-t">Request a Case Review</h2></div>'+
   '<button type="button" class="rfo-x" aria-label="Close">&times;</button></div><div class="rf rfo-rf">'+shell+'</div></div>';
  d.body.appendChild(ov);inst=mount(ov.querySelector('.rf'));
  ov.querySelector('.rfo-x').onclick=close;
  ov.addEventListener('click',function(e){if(e.target===ov)close();});
 } else inst.reset();
 last=d.activeElement;ov.classList.add('on');d.documentElement.classList.add('rfo-lock');
 try{history.pushState({rfo:1},'','#case-review')}catch(e){}
 setTimeout(function(){var b=ov.querySelector('.rf-o');if(b)b.focus();},60);
}
function close(fromPop){if(!ov||!ov.classList.contains('on'))return;ov.classList.remove('on');d.documentElement.classList.remove('rfo-lock');
 if(fromPop!==true&&location.hash==='#case-review'){try{history.back()}catch(e){}}
 if(last&&last.focus)last.focus();}
addEventListener('popstate',function(){close(true)});
d.addEventListener('keydown',function(e){if(e.key==='Escape')close();});
var HREF=/^\/(contact\/contact-gfa-law|tools\/case-review-finder)\/?(#.*)?$/;
d.addEventListener('click',function(e){
 var a=e.target.closest&&e.target.closest('a[href]');if(!a||e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey||e.button)return;
 var u;try{u=new URL(a.getAttribute('href'),location.href)}catch(x){return}
 if(u.origin!==location.origin||!HREF.test(u.pathname+u.hash))return;
 if(inl){e.preventDefault();inl.scrollIntoView({behavior:'smooth',block:'start'});return}
 e.preventDefault();d.body.classList.remove('nav-open');var mb=d.querySelector('.menu-btn');if(mb)mb.setAttribute('aria-expanded','false');open();
});
if(!inl&&location.hash==='#case-review')open();
window.GFAFinder={open:open,close:close};
})();
