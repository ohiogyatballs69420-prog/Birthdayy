const W=window.WRAPPED,$=s=>document.querySelector(s),e=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const nm=k=>k==='you'?W.you:k==='friend'?W.friend:k,st=W.stats,S=[];let cur=0;
const d0=new Date(W.start),now=new Date(),days=Math.max(0,Math.floor((now-d0)/864e5)),
months=Math.max(0,(now.getFullYear()-d0.getFullYear())*12+now.getMonth()-d0.getMonth()-(now.getDate()<d0.getDate()?1:0));
const an=new Date(now.getFullYear(),d0.getMonth(),d0.getDate());if(an<now)an.setFullYear(an.getFullYear()+1);
const anS=an.toLocaleDateString(undefined,{day:'numeric',month:'long'});
const N=(v,l,c='big',est)=>`<div class="r"><span class="${c} n" data-v="${v.v??v}">0</span></div><p class="r lab">${l}${v.est||est?' <i>(estimate)</i>':''}</p>`;
const add=(c,h,go)=>S.push({c,h,go});
add('dark',`<h2 class="r">YOU TWO HAVE BEEN DOING THIS FOR...</h2>${N(days,'days of friendship','big')}${N(months,'months together','mid')}<p class="r lab">Next anniversary: ${anS} 🎉</p>`);
add('light',`<h2 class="r">THE YAPPING NEVER ENDS.</h2>${N(st.messages,'messages exchanged','big')}${N(st.hours,'hours spent talking','mid')}${N(st.lateNights,'late-night conversations','mid')}<p class="r lab">Most used word: <b>"${e(st.topWord)}"</b></p>`);
add('grad',`<h2 class="r">YOUR FRIENDSHIP SHOULD BE STUDIED.</h2><div class="grid">${[[st.arguments,'ridiculous arguments'],[st.decisions,'questionable decisions'],[st.jokes,'inside jokes'],[st.annoyed,'times we annoyed each other']].map(([v,l])=>`<div class="cell">${N(v,l,'mid')}</div>`).join('')}</div>`);
add('dark',`<h2 class="r">THE OFFICIAL DIVISION OF BRAINCELLS.</h2>${W.dynamic.map(d=>`<div class="r row"><p>${e(d.q)}</p><div class="bar"><b style="width:${+d.pct||60}%">${e(nm(d.winner))}</b></div><small>${e(d.note)}</small></div>`).join('')}`);
const P={...(W.presets[W.personality.pick]||{}),...W.personality};
add('grad',`<h2 class="r">YOUR FRIENDSHIP HAS A LISTENING PERSONALITY.</h2><div class="load r"><p>Analysing the chaos…</p><div class="t"><b></b></div></div><div class="card" hidden style="background:linear-gradient(135deg,${P.g1},${P.g2})"><div class="em">${P.emoji||'🔥'}</div><h2>${e(P.title)}</h2><p>${e(P.desc)}</p><button class="btn" id="sh">Share result</button></div>`,(el,i)=>{
 setTimeout(()=>{if(cur!==i)return;el.querySelector('.load').hidden=true;const c=el.querySelector('.card');c.hidden=false;c.classList.add('pop');confetti();
 el.querySelector('#sh').onclick=async b=>{const t=`${W.you} & ${W.friend}: ${P.title}. ${P.desc}`;try{if(navigator.share)await navigator.share({title:'Friendship Wrapped',text:t});else{await navigator.clipboard.writeText(t);b.target.textContent='Copied!'}}catch(x){}}},2300)});
add('light',`<h2 class="r">AND THE AWARD FOR ABSOLUTE NONSENSE GOES TO...</h2><p class="r lab">Eight categories. Zero appeals. 🏆</p>`);
W.awards.forEach((a,k)=>add(k%2?'light':'dark',`<div class="trophy">${e(a.icon||'🏆')}</div><p class="drum">AWARD ${k+1}/${W.awards.length}</p><h2 class="r" style="text-align:center">${e(a.title)}</h2><div class="win"><p>And the winner is…</p><span class="mid">${e(nm(a.winner))}</span><p>${e(a.why)}</p></div>`,()=>setTimeout(()=>{if(S[cur].aw)confetti(90)},1500)));
S.filter(s=>s.go&&s.h.includes('trophy')).forEach(s=>s.aw=1);
add('grad',`<h2 class="r">THE OFFICIAL SOUNDTRACK OF OUR NONSENSE.</h2>${W.songs.map(s=>`<div class="song r"><${s.art?`img class="art" src="${e(s.art)}" alt="${e(s.name)} album art" onerror="this.outerHTML='<div class=art>🎵</div>'"`:'div class="art">🎵</div'}><div><small>${e(s.label)}</small><b>${e(s.name)} · ${e(s.artist)}</b><p>${e(s.why)}</p>${s.link?`<a href="${e(s.link)}" target="_blank" rel="noopener">▶ Listen</a>`:''}</div></div>`).join('')}`);
add('warm',`<h2 class="r">${e(W.endingTitle)}</h2><p class="msg r">${e(W.message)}</p>`);
add('warm',`<h2 class="r" style="text-align:center">${e(W.closing)}</h2><div style="text-align:center" class="r"><button class="btn" id="rp" style="background:#3b2230;color:#fff">${e(W.replay)}</button></div>`,el=>{confetti(60);el.querySelector('#rp').onclick=()=>{$('#story').hidden=true;$('#intro').classList.remove('gone')}});

function count(el){if(matchMedia('(prefers-reduced-motion:reduce)').matches){el.textContent=(+el.dataset.v).toLocaleString();return}const v=+el.dataset.v,t=performance.now();(function f(n){const p=Math.min(1,(n-t)/1300);el.textContent=Math.round(v*(1-Math.pow(1-p,3))).toLocaleString();if(p<1)requestAnimationFrame(f)})(t)}
function show(i,dir=1){i=Math.max(0,Math.min(S.length-1,i));cur=i;const s=S[i],el=document.createElement('section');el.className=`s ${s.c} ${dir<0?'bw':''}`;el.innerHTML=s.h;$('#stage').replaceChildren(el);
 el.querySelectorAll('.r').forEach((x,k)=>{if(!x.style.animationDelay)x.style.animationDelay=k*.12+'s'});el.querySelectorAll('.n').forEach(count);s.go&&s.go(el,i);
 $('#bars').innerHTML=S.map((_,k)=>`<i class="${k<i?'d':''}"><b style="${k===i?'width:100%':''}"></b></i>`).join('');$('#cnt').textContent=String(i+1).padStart(2,'0')+'/'+S.length;$('#pv').disabled=!i;$('#nx').disabled=i===S.length-1}
const nxt=()=>show(cur+1),prv=()=>show(cur-1,-1);
$('#stage').onclick=ev=>{if(ev.target.closest('a,button'))return;ev.clientX<innerWidth*0+$('#stage').getBoundingClientRect().left+$('#stage').offsetWidth*.3?prv():nxt()};
$('#nx').onclick=nxt;$('#pv').onclick=prv;addEventListener('keydown',k=>{if($('#story').hidden)return;if(k.key==='ArrowRight')nxt();if(k.key==='ArrowLeft')prv()});
$('#yr').textContent=W.year;$('#sub').textContent=W.tagline;document.title=`${W.you} & ${W.friend} · Wrapped`;
$('#go').onclick=()=>{$('#intro').classList.add('gone');$('#story').hidden=false;show(0)};
function confetti(n=140){const c=$('#cf'),x=c.getContext('2d');c.width=c.offsetWidth;c.height=c.offsetHeight;const cols=['#7a2cff','#ff2d95','#ff8a1f','#b6ff2e','#fff'];
 const Q=Array.from({length:n},()=>({x:Math.random()*c.width,y:-Math.random()*c.height/2,v:2+Math.random()*4,s:6+Math.random()*6,r:Math.random()*6,c:cols[Math.random()*5|0]}));let f=0;
 (function t(){x.clearRect(0,0,c.width,c.height);Q.forEach(p=>{p.y+=p.v;p.x+=Math.sin(p.y/25);p.r+=.12;x.save();x.translate(p.x,p.y);x.rotate(p.r);x.fillStyle=p.c;x.fillRect(0,0,p.s,p.s*.6);x.restore()});f++<260?requestAnimationFrame(t):x.clearRect(0,0,c.width,c.height)})()}
