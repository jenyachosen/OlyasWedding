(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
// theme
const root=document.documentElement;
$('.theme').onclick=()=>{const t=root.dataset.theme==='dark'?'light':'dark';root.dataset.theme=t;try{localStorage.setItem('theme',t)}catch(e){}};
// reveal on scroll
const io=new IntersectionObserver(e=>e.forEach(x=>{if(x.isIntersecting){x.target.classList.add('v');io.unobserve(x.target)}}),{threshold:.2});
$$('.reveal').forEach(el=>io.observe(el));
// replay timeline & colour dots each time they enter the screen
const io2=new IntersectionObserver(e=>e.forEach(x=>x.target.classList.toggle('v',x.isIntersecting)),{threshold:.45});
$$('.tl,.cols').forEach(el=>io2.observe(el));
// moving highlight along the timeline
const rows=$$('.tl .row');let r=0;
setInterval(()=>{if(!$('.tl').classList.contains('v'))return;rows.forEach((x,i)=>x.classList.toggle('hl',i===r));r=(r+1)%rows.length},2200);
// fan carousel: 5 fixed slots, images rotate through them
const cf=$('.cf'),sl=$$('.s',cf),N=sl.length;let a=0,timer,prev=sl.map(()=>null);
const SLOT={0:{x:0,sc:1,br:1,z:5},1:{x:.483,sc:.913,br:.5,z:4},2:{x:1.005,sc:.783,br:.4,z:3}};
function render(){const half=Math.floor(N/2);sl.forEach((s,i)=>{let d=((i-a+half)%N+N)%N-half;const ad=Math.abs(d),p=SLOT[Math.min(ad,2)],sg=d<0?-1:1;
 if(prev[i]!==null&&Math.abs(d-prev[i])>2){s.style.transition='none';requestAnimationFrame(()=>requestAnimationFrame(()=>s.style.transition=''))}
 prev[i]=d;s.style.setProperty('--x',sg*p.x);s.style.setProperty('--sc',p.sc);s.style.setProperty('--br',p.br);s.style.setProperty('--z',ad>2?1:p.z);s.style.opacity=ad>2?0:1;s.style.pointerEvents=ad>2?'none':'';s.classList.toggle('on',d===0)})}
const go=n=>{a=(n+N)%N;render()};
sl.forEach((s,i)=>s.addEventListener('click',()=>{if(!moved)go(i)}));
const auto=()=>{clearInterval(timer);timer=setInterval(()=>go(a+1),3200)};
let sx=null,moved=false;cf.addEventListener('pointerdown',e=>{sx=e.clientX;moved=false;clearInterval(timer)});
addEventListener('pointerup',e=>{if(sx!==null){const dx=e.clientX-sx;if(Math.abs(dx)>40){moved=true;go(a+(dx<0?1:-1))}sx=null;auto()}});
addEventListener('keydown',e=>{if(e.key==='ArrowRight')go(a+1);if(e.key==='ArrowLeft')go(a-1)});
render();auto();
// simple sliders
$$('.sl').forEach(el=>{const tr=$('.tr',el),n=tr.children.length;let i=0,sx=null;
const set=k=>{i=(k+n)%n;tr.style.transform=`translateX(${-i*100}%)`};
$('.p',el).onclick=()=>set(i-1);$('.n',el).onclick=()=>set(i+1);
el.addEventListener('pointerdown',e=>sx=e.clientX);
el.addEventListener('pointerup',e=>{if(sx!==null&&Math.abs(e.clientX-sx)>30)set(i+(e.clientX<sx?1:-1));sx=null});
setInterval(()=>set(i+1),5000)});
// faq
$$('.q').forEach(q=>$('button',q).onclick=()=>{const d=$('div',q),o=q.classList.toggle('open');d.style.maxHeight=o?d.scrollHeight+'px':0});
})();
