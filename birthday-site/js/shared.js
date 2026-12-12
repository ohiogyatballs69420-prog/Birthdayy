const $=s=>document.querySelector(s),esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const ph=t=>'data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600"><defs><linearGradient id="g"><stop offset="0" stop-color="#ff6ab5"/><stop offset="1" stop-color="#7c5cff"/></linearGradient></defs><rect width="800" height="600" fill="url(#g)"/><text x="400" y="310" font-size="40" fill="#fff" text-anchor="middle" font-family="sans-serif">${t}</text></svg>`);
const img=(u,t='Add a photo')=>u||ph(t);
function merge(d){d=d||{};const D=DEFAULTS;return{...D,...d,about:{...D.about,...d.about},theme:{...D.theme,...d.theme},
photos:Array.from({length:20},(_,i)=>({...D.photos[i],...(d.photos||[])[i]})),timeline:d.timeline||D.timeline,wishes:d.wishes||D.wishes}}
async function loadPublic(){let d={};try{
if(location.search.includes('preview'))d=JSON.parse(localStorage.draft);
else if(CFG.SUPABASE_URL){const r=await fetch(`${CFG.SUPABASE_URL}/rest/v1/site_content?id=eq.1&select=data`,{headers:{apikey:CFG.SUPABASE_ANON_KEY}});d=(await r.json())[0]?.data}}catch(e){}
return merge(d)}

document.addEventListener('error',e=>{const t=e.target;if(t.tagName==='IMG'&&!t.dataset.f){t.dataset.f=1;t.src=ph('Add a photo')}},true);
