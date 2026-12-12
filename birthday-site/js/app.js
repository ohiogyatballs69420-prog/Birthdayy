(async()=>{const S=await loadPublic();
document.documentElement.style.setProperty('--a',S.theme.a);document.documentElement.style.setProperty('--b',S.theme.b);
const nm=esc(S.nickname||S.name);
$('#pop').innerHTML=`(っ◔◡◔)っ🎉Happy Birthday, ${esc(S.name).toUpperCase()}! 🎂`;$('#popSub').textContent=S.sub;
$('#h1').innerHTML=`Happy Birthday,<br>${esc(S.name)}!`;$('#heroMsg').textContent=S.hero;$('#heroImg').src=img(S.heroPhoto,'Hero photo');
$('#abImg').src=img(S.about.photo,'Our photo');const A=S.about;
$('#abTxt').innerHTML=`<p class="hand">${esc(S.fullName)} · “${nm}”</p><p>${esc(A.intro)}</p><p><b>What makes you special a.k.a Autistic:</b> ${esc(A.special)}</p><p><b>What I admire:</b> ${esc(A.admire)}</p><p><b>What you mean to me:</b> ${esc(A.important)}</p><p><i>${esc(A.bond)}</i></p>`;
$('#tl').innerHTML=S.timeline.map(e=>`<div class="ev glass reveal"><span class="ic">${esc(e.icon||'✨')}</span><small>${esc(e.date)}</small><h3>${esc(e.title)}</h3><p>${esc(e.text)}</p>${e.photo?`<img loading="lazy" src="${esc(e.photo)}" alt="">`:''}</div>`).join('');
$('#wg').innerHTML=S.wishes.map(w=>`<div class="glass reveal"><b>${esc(w.t)}</b><p>${esc(w.x)}</p></div>`).join('');
$('#fm').textContent=S.finalMsg;$('#fImg').src=img(S.finalPhoto,'Us together');
document.querySelectorAll('section h2,.hero,.paper,.slider').forEach(e=>e.classList.add('reveal'));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');if(e.target.id==='final')confetti()}}),{threshold:.2});
document.querySelectorAll('.reveal,#final').forEach(e=>io.observe(e));

// Slider
let i=0,play=true,tm;const P=S.photos,T=$('#track');
T.innerHTML=P.map((p,k)=>`<figure><img loading="${k<2?'eager':'lazy'}" src="${img(p.url,'Photo '+(k+1))}" alt="${esc(p.caption)}"></figure>`).join('');
const go=n=>{i=(n+20)%20;T.style.transform=`translateX(-${i*100}%)`;$('#cnt').textContent=String(i+1).padStart(2,'0')+'/20';$('#cap').textContent=P[i].caption};
const auto=()=>{clearInterval(tm);if(play)tm=setInterval(()=>go(i+1),4500)};
$('#next').onclick=()=>{go(i+1);auto()};$('#prev').onclick=()=>{go(i-1);auto()};
$('#pp').onclick=()=>{play=!play;$('#pp').textContent=play?'⏸':'▶';auto()};go(0);auto();
let sx=0;T.addEventListener('touchstart',e=>sx=e.touches[0].clientX,{passive:true});
T.addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-sx;if(Math.abs(d)>40){go(i+(d<0?1:-1));auto()}});
T.onclick=e=>{if(e.target.tagName==='IMG'){$('#lb img').src=e.target.src;$('#lb').hidden=false}};$('#lb').onclick=()=>$('#lb').hidden=true;

// Letter typing
$('#reveal').onclick=()=>{$('#reveal').hidden=true;let n=0;const L=S.letter;(function t(){$('#lt').textContent=L.slice(0,n+=2);if(n<L.length)setTimeout(t,35)})()};

// Opening + music
const aud=$('#aud');if(S.music)aud.src=S.music;
$('#openBtn').onclick=()=>{$('#o1').hidden=true;$('#o2').hidden=false;confetti(220)};
$('#enter').onclick=()=>{$('#open').classList.add('gone');setTimeout(()=>$('#open').remove(),1000);if(S.music){aud.play().then(()=>$('#mute').textContent='🔊').catch(()=>{})}};
$('#mute').onclick=()=>{if(!S.music)return;if(aud.paused){aud.play();$('#mute').textContent='🔊'}else{aud.pause();$('#mute').textContent='🔇'}};

// Confetti
window.confetti=(n=160)=>{const c=$('#cf'),x=c.getContext('2d');c.width=innerWidth;c.height=innerHeight;
const P=Array.from({length:n},()=>({x:Math.random()*c.width,y:-Math.random()*c.height/2,v:2+Math.random()*4,s:6+Math.random()*7,r:Math.random()*6,h:Math.random()*360}));let f=0;
(function t(){x.clearRect(0,0,c.width,c.height);P.forEach(p=>{p.y+=p.v;p.x+=Math.sin(p.y/30);p.r+=.1;x.save();x.translate(p.x,p.y);x.rotate(p.r);x.fillStyle=`hsl(${p.h},90%,65%)`;x.fillRect(0,0,p.s,p.s*.6);x.restore()});
f++<400?requestAnimationFrame(t):x.clearRect(0,0,c.width,c.height)})()};

// Floating stars & hearts
const b=$('#bg'),g=b.getContext('2d');const rs=()=>{b.width=innerWidth;b.height=innerHeight};rs();addEventListener('resize',rs);
const F=Array.from({length:70},()=>({x:Math.random(),y:Math.random(),s:Math.random()*2+.5,v:Math.random()*.0004+.0001,h:Math.random()<.15}));
(function d(){g.clearRect(0,0,b.width,b.height);F.forEach(p=>{p.y-=p.v;if(p.y<-.05)p.y=1.05;g.globalAlpha=.4+.5*Math.sin(Date.now()/600+p.x*20);g.fillStyle=p.h?S.theme.a:'#fff';
if(p.h){g.font=`${p.s*8}px serif`;g.fillText('♥',p.x*b.width,p.y*b.height)}else{g.beginPath();g.arc(p.x*b.width,p.y*b.height,p.s,0,7);g.fill()}});requestAnimationFrame(d)})();
})();
