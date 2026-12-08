/* ===== Dr. Jahanvi Dave portfolio - behaviour ===== */
(function(){
var $=function(s,c){return(c||document).querySelector(s)},$$=function(s){return[].slice.call(document.querySelectorAll(s))};
/* theme (remembered when storage is allowed) */
var root=document.documentElement,t=null;try{t=localStorage.getItem('theme')}catch(e){}
if(!t&&matchMedia('(prefers-color-scheme:dark)').matches)t='dark';
function setT(v){root.dataset.theme=v;try{localStorage.setItem('theme',v)}catch(e){}}
if(t)setT(t);
$('#theme').onclick=function(){setT(root.dataset.theme==='dark'?'light':'dark')};
$('#menu').onclick=function(){$('.links').classList.toggle('open')};
$$('.links a').forEach(function(a){a.onclick=function(){$('.links').classList.remove('open')}});
/* loader */
addEventListener('load',function(){setTimeout(function(){$('#load').classList.add('off')},400)});
/* typing */
var roles=['Gynec Physiotherapist','Assistant Professor','Pelvic Health Specialist'],ri=0,ci=0,del=false,el=$('#type');
(function tick(){var w=roles[ri];ci+=del?-1:1;el.textContent=w.slice(0,ci);
var d=del?35:75;if(!del&&ci===w.length){del=true;d=1600}else if(del&&ci===0){del=false;ri=(ri+1)%roles.length;d=300}setTimeout(tick,d)})();
/* scroll: progress, back-to-top, active link */
var secs=$$('section[id]'),links=$$('.links a');
addEventListener('scroll',function(){var h=root.scrollHeight-innerHeight;$('#prog').style.width=(scrollY/h*100)+'%';
$('#top').classList.toggle('on',scrollY>600);var cur='';secs.forEach(function(s){if(scrollY>=s.offsetTop-120)cur=s.id});
links.forEach(function(a){a.classList.toggle('on',a.getAttribute('href')==='#'+cur)})},{passive:true});
$('#top').onclick=function(){scrollTo({top:0})};
/* reveal, counters, skill bars */
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;var n=e.target;n.classList.add('in');io.unobserve(n);
if(n.dataset.n){var to=+n.dataset.n,i=0,s=n.dataset.s||'';var iv=setInterval(function(){i+=Math.ceil(to/30);if(i>=to){i=to;clearInterval(iv)}n.textContent=i+s},40)}
if(n.dataset.w)n.style.width=n.dataset.w})},{threshold:.2});
$$('.rv,[data-n],[data-w]').forEach(function(n){io.observe(n)});
/* ripple */
$$('.btn').forEach(function(b){b.addEventListener('click',function(e){var r=b.getBoundingClientRect(),s=document.createElement('span'),z=Math.max(r.width,r.height);
s.className='rp';s.style.cssText='width:'+z+'px;height:'+z+'px;left:'+(e.clientX-r.left-z/2)+'px;top:'+(e.clientY-r.top-z/2)+'px';b.appendChild(s);setTimeout(function(){s.remove()},600)})});
/* contact form opens the visitor's email app */
$('form').onsubmit=function(e){e.preventDefault();var f=e.target;
location.href='mailto:jhnvdv90@gmail.com?subject='+encodeURIComponent('Message from '+f.name.value)+'&body='+encodeURIComponent(f.msg.value+'\n\nReply to: '+f.email.value)};
$('#yr').textContent=new Date().getFullYear();
})();
