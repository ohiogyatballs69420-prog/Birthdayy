const sb=supabase.createClient(CFG.SUPABASE_URL,CFG.SUPABASE_ANON_KEY);let S;const A=$('#app');
const get=p=>p.split('.').reduce((o,k)=>o?.[k],S);
const set=(p,v)=>{const k=p.split('.'),l=k.pop();k.reduce((o,x)=>o[x],S)[l]=v;localStorage.draft=JSON.stringify(S)};
const f=(p,l,t)=>{const v=esc(get(p));return `<label>${l}${t?`<textarea rows=4 data-p="${p}">${v}</textarea>`:`<input data-p="${p}" value="${v}">`}</label>`};
const up=(p,l)=>f(p,l)+`<button data-up="${p}">⬆ Upload file</button>${get(p)?`<button class=d data-clr="${p}">Clear</button>`:''}`;
const list=(k,fields,blank)=>`<section><h2>${k}</h2>${S[k].map((_,i)=>`<div class=row>${fields.map(([n,l,t])=>n=='photo'?up(`${k}.${i}.photo`,l):f(`${k}.${i}.${n}`,l,t)).join('')}
<button data-mv="${k}.${i}.-1">↑</button><button data-mv="${k}.${i}.1">↓</button><button class=d data-del="${k}.${i}">Delete</button></div>`).join('')}<button data-add="${k}">+ Add</button></section>`;
function render(){A.innerHTML=`<div id=bar><button data-pub>✅ Publish</button><button data-prev>👁 Preview draft</button><button data-out>Log out</button></div>
<section><h2>Basics</h2>${f('name',"Friend's name")}${f('nickname','Nickname')}${f('fullName','Full name')}${f('sub','Popup subtitle')}${f('hero','Hero message',1)}${up('heroPhoto','Hero photo URL')}${f('finalMsg','Final big message')}${up('finalPhoto','Final photo URL')}</section>
<section><h2>Theme & music</h2><label>Colour A<input type=color data-p="theme.a" value="${S.theme.a}"></label><label>Colour B<input type=color data-p="theme.b" value="${S.theme.b}"></label>${up('music','Music (mp3 URL)')}</section>
<section><h2>About</h2>${up('about.photo','Photo')}${['intro','special','admire','important','bond'].map(k=>f('about.'+k,k,1)).join('')}</section>
<section><h2>Letter</h2>${f('letter','Letter text',1)}</section>
<section><h2>20 Photos</h2>${S.photos.map((p,i)=>`<div class=row>${p.url?`<img src="${esc(p.url)}">`:''}${up(`photos.${i}.url`,'Photo '+(i+1))}${f(`photos.${i}.caption`,'Caption')}</div>`).join('')}</section>
${list('timeline',[['date','Date / year'],['icon','Icon (emoji)'],['title','Title'],['text','Description',1],['photo','Photo (optional)']])}
${list('wishes',[['t','Label'],['x','Wish',1]])}`}
async function login(){A.innerHTML=`<section><h2>Admin login</h2><label>Email<input id=e type=email></label><label>Password<input id=p type=password></label><button id=go>Log in</button></section>`;
$('#go').onclick=async()=>{const{error}=await sb.auth.signInWithPassword({email:$('#e').value,password:$('#p').value});error?alert(error.message):start()}}
async function start(){const{data:{session}}=await sb.auth.getSession();if(!session)return login();
const{data}=await sb.from('site_content').select('data').eq('id',1).maybeSingle();S=merge(localStorage.draft?JSON.parse(localStorage.draft):data?.data);render()}
A.addEventListener('input',e=>{if(e.target.dataset.p)set(e.target.dataset.p,e.target.value)});
A.addEventListener('click',async e=>{const d=e.target.dataset;
if('pub'in d){const{error}=await sb.from('site_content').upsert({id:1,data:S});alert(error?error.message:'Published! 🎉')}
else if('prev'in d)window.open('index.html?preview=1');
else if('out'in d){await sb.auth.signOut();login()}
else if(d.up){const i=document.createElement('input');i.type='file';i.onchange=async()=>{const file=i.files[0],n=`${Date.now()}-${file.name.replace(/[^\w.]/g,'_')}`;
const{error}=await sb.storage.from('media').upload(n,file);if(error)return alert(error.message);set(d.up,sb.storage.from('media').getPublicUrl(n).data.publicUrl);render()};i.click()}
else if(d.clr){set(d.clr,'');render()}
else if(d.add){S[d.add].push(d.add=='wishes'?{t:'',x:''}:{date:'',icon:'✨',title:'',text:'',photo:''});render()}
else if(d.del&&confirm('Delete?')){const[k,i]=d.del.split('.');S[k].splice(i,1);set('name',S.name);render()}
else if(d.mv){const[k,i,s]=d.mv.split('.'),a=S[k],j=+i+ +s;if(j>=0&&j<a.length){[a[i],a[j]]=[a[j],a[i]];set('name',S.name);render()}}});
start();
