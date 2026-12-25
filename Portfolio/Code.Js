// Mobile menu
const m=document.getElementById('menu'),n=document.querySelector('nav');
if(m)m.onclick=()=>{n.classList.toggle('open');m.setAttribute('aria-expanded',n.classList.contains('open'))};
// Typing effect in hero
const t=document.querySelector('.typed');
if(t){const w=['IT Support','Network Administration','Troubleshooting','Digital Solutions'];let i=0,j=0,del=false;
(function tick(){const s=w[i];t.textContent=s.slice(0,j);
if(!del&&j++===s.length){del=true;return setTimeout(tick,1400)}
if(del&&j--===0){del=false;i=(i+1)%w.length}
setTimeout(tick,del?40:90)})()}
// Skill bars animate when visible
const io=new IntersectionObserver(e=>e.forEach(x=>{if(x.isIntersecting){x.target.style.width=x.target.dataset.w+'%'}}));
document.querySelectorAll('.bar i').forEach(b=>io.observe(b));
// Project filter
document.querySelectorAll('.filters button').forEach(b=>b.onclick=()=>{
document.querySelectorAll('.filters button').forEach(x=>x.classList.remove('on'));b.classList.add('on');
document.querySelectorAll('.proj').forEach(p=>p.classList.toggle('hide',b.dataset.f!=='all'&&p.dataset.c!==b.dataset.f))});
// Contact form: validate, then send to contact.php without reloading
const f=document.getElementById('cf');
if(f)f.onsubmit=async e=>{e.preventDefault();const o=document.getElementById('out');
if(!f.email.value.includes('@')){o.textContent='Enter a valid email address.';return}
o.textContent='Sending...';
try{const r=await fetch('contact.php',{method:'POST',body:new FormData(f)});const d=await r.json();
o.textContent=d.message;if(d.ok)f.reset()}catch{o.textContent='Could not send. Email me directly instead.'}};
