const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)], repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const icons={arrow:'<path d="M5 19 19 5M5 5H19V19"/>',down:'<path d="M12 2v20M4 14l8 8 8-8"/>',up:'<path d="M12 22V2M4 10l8-8 8 8"/>',pin:'<circle cx="12" cy="10" r="3"/><path d="M12 22S4 15 4 10a8 8 0 1116 0c0 5-8 12-8 12Z"/>',sun:'<circle cx="12" cy="12" r="5"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2"/>',moon:'<path d="M20 15A9 9 0 019 4a9 9 0 1011 11Z"/>',swap:'<path d="M2 8h19l-5-5m6 13H3l5 5"/>'}
function icon(t){return '<svg aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round">'+icons[t]+'</svg>'}
all('i[data-icon]').forEach(el=>el.outerHTML=icon(el.dataset.icon))
all('a[href^=http]').forEach(el=>{el.target='_blank';el.rel='noopener noreferrer';el.insertAdjacentHTML('beforeend',icon('arrow'))})
function filterWorks(n){all('.tabs button').forEach((b,i)=>b.setAttribute('aria-pressed',i===n));all('.paper').forEach(p=>p.hidden=!!n&&+p.dataset.type!==n)}
function menu(){let open=$('nav').classList.toggle('open');$('.menu').setAttribute('aria-expanded',open)}
$('nav').onclick=()=>{if($('nav').classList.contains('open'))menu()}
const dlg=$('dialog')
// Cached homepages still have CV buttons and a download link in the pet dialog.
const legacyCV = dlg.querySelector('a.download')
if (legacyCV) {
 const url = legacyCV.getAttribute('href')
 for (const button of all('button[onclick="cv()"]')) {
  const link = document.createElement('a')
  link.className = button.className
  link.href = url + '?v=21c1bd77'
  link.target = '_blank'
  link.rel = 'noopener noreferrer'
  link.append(...button.childNodes)
  button.replaceWith(link)
 }
 legacyCV.remove()
}
function toggleDial(choose){let portrait=typeof choose==='boolean'?choose:!$('.disk').classList.contains('portrait');$('.disk').classList.toggle('portrait',portrait);$('#dialtext').textContent=portrait?'Show moon':'Show portrait';$('.dial').setAttribute('aria-label',$('#dialtext').textContent)}
function theme(day){document.body.classList.toggle('day',day);all('.switch button').forEach((b,i)=>b.setAttribute('aria-pressed',i===+(!day)));toggleDial(day)}
// The local clock comes from the visitor's device. Recheck after sleep or time zone changes.
let scheduledPeriod
function localPeriod(date) {
 const hour=date.getHours()
 return hour>=7 && hour<19
}
function followClock(now=new Date()){
 const daytime=localPeriod(now)
 if(daytime!==scheduledPeriod){scheduledPeriod=daytime;theme(daytime)}
}
followClock()
setInterval(()=>followClock(),15000)
document.addEventListener('visibilitychange',()=>{if(!document.hidden)followClock()})
window.addEventListener('pageshow',()=>followClock())
window.addEventListener('focus',()=>followClock())
function show(type,title,content){dlg.className=type;$('#dialogtitle').textContent=title;$('.viewer').innerHTML=content;if(!dlg.open)dlg.showModal();dlg.scrollTop=0;document.body.style.overflow='hidden'}
dlg.onclose=()=>{if(!dlg.open)document.body.style.overflow=''}
dlg.onclick=e=>{if(e.target===dlg)dlg.close()}
const pets=[['Everest','/assets/everest.webp','Everest, my golden retriever, has been with me since high school. He loves swimming and showers, but his absolute favorite thing in the world is people. If he likes you (and he will), he’ll turn around and wiggle his fluffy butt against your legs until you give him a good scratch.'],['Taobao','/assets/taobao.webp','Taobao is the smartest border collie you’ll ever meet. He plays with everyone and steals the cat’s food when no one is watching.'],['Baka','/assets/baka.webp','Baka is a giant Siberian cat. He’s gentle with people and absolutely ruthless with socks and stuffed animals.']]
let current=0
function pet(n){current=(n+3)%3;let [name,src,desc]=pets[current];show('pet','My Pets  /  '+(current+1)+' of 3',`<img alt="${name}" src="${src}"><article><div class="next"><span class="petname">${name}</span><button aria-label="Previous pet" onclick="pet(current-1)">←</button><button aria-label="Next pet" onclick="pet(current+1)">→</button></div><p>${desc}</p></article>`)}
document.addEventListener('keydown',e=>{if(dlg.open&&dlg.className==='pet'&&['ArrowRight','ArrowLeft'].includes(e.key))pet(current+(e.key==='ArrowRight'?1:-1));if(e.key==='Escape'&&$('nav').classList.contains('open'))menu()})
let seed=3771
function rand(){seed=(seed*16807)%2147483647;return seed/2147483647}
$('.sky').innerHTML=repeat(210,i=>{let x=rand()*1400,y=rand()*760;return '<circle fill="#ffe9c7" cx="'+x+'" cy="'+y+'" r="'+(.3+rand()**3*1.1)+'" opacity="'+(x<665?.22:.3+.65*rand())+'"/>'})
const sparkle=(x,y,r)=>`<path class="glint" transform="translate(${x} ${y}) scale(${r})" fill="currentColor" d="M0-1Q.03-.05.8 0Q.03.05 0 1Q-.03.05-.8 0Q-.03-.05 0-1"/>`
$('.clock').innerHTML='<g fill="none" stroke="currentColor"><circle cx="250" cy="250" r="202" opacity=".52" stroke-width=".85"/><circle cx="250" cy="250" r="224" opacity=".38" stroke-dasharray="1 6"/>'+repeat(144,i=>`<path transform="rotate(${2.5*i} 250 250)" opacity="${i%6?.43:.98}" d="M250 48v${i%6?5:13}"/>`)+'</g><g text-anchor="middle" fill="currentColor"><text x="250" y="14">00</text><text x="490" y="255">06</text><text x="250" y="496">12</text><text x="10" y="255">18</text></g><g class="spin"><circle cx="149" cy="75.06" r="5" fill="currentColor"/><circle cx="149" cy="75.06" r="10" fill="none" stroke="currentColor" opacity=".55"/><circle cx="351" cy="424.94" r="3.5" fill="currentColor"/></g>'+sparkle(417,68,10)+sparkle(441,89,4)+sparkle(39,365,6)
$('.lines').innerHTML=repeat(37,i=>{let q=i/36,d='';for(let x=0;x<=1440;x+=6){let t=x/1440,y=145+42*Math.sin(2*Math.PI*(t*1.53-.12)+q*2.6)+17*Math.cos(t*12+q*4.6)+q*30-45*Math.exp(-((t-.08)**2)/.032)-94*Math.exp(-((t-.99)**2)/.026)*Math.cos(q*2.1)-32*Math.cos(t*7+1.4)*q;d+=(x?' L':'M')+x+' '+y.toFixed(1)}return '<path d="'+d+'" fill="none" stroke="'+(i%9===0?'var(--accent)':'currentColor')+'" opacity="'+(i%9===0?.8:.46)+'" stroke-width=".83"/>'})
// Procedural lunar relief for the decorative dial.
function moon(){
 const ctx=$('canvas').getContext('2d'),N=640,img=ctx.createImageData(N,N),buf=img.data
 const a=Float32Array.from({length:65536},()=>rand()-.5)
 const fade=x=>x*x*(3-2*x)
 function noise(x,y){x+=1000;y+=1000;let u=x|0,v=y|0,s=fade(x-u),t=fade(y-v),k=(u+v*256)&65535;return (1-t)*(a[k]*(1-s)+a[(k+1)&65535]*s)+t*(a[(k+256)&65535]*(1-s)+a[(k+257)&65535]*s)}
 function terrain(x,y,z){let v=0;for(let f=3,w=1;f<640;f*=2,w*=.67)v+=noise(f*(x+z*.21),f*(y-z*.3))*w;return v}
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){
  let u=x/320-1,v=y/320-1,z=Math.sqrt(Math.max(0,1-u*u-v*v)),p=(y*N+x)*4
  let h=terrain(u,v,z),m=terrain(1.2*u+4,1.2*v+5,z),maria=fade(Math.min(1,Math.max(0,(m+.13+h*.11-v*.23)*3)))
  let lit=Math.min(1,Math.max(0,(.49*u-.23*v+.81*z+h*.035)*2.3)),angle=Math.max(.05,.55*u-.2*v+.8*z)
  let lum=(218+35*h+18*(rand()-.5)-66*maria)*(.6+.53*Math.sqrt(angle))
  buf[p]=24+(lum*1.06-24)*lit;buf[p+1]=41+(lum*1.01-41)*lit;buf[p+2]=64+(lum*.92-64)*lit;buf[p+3]=255
 }
 ctx.putImageData(img,0,0)
 for(let i=0;i<6500;i++){let x=rand()*640,y=rand()*640,r=.33+Math.pow(rand(),11)*5.6,u=x/320-1,v=y/320-1,z=Math.sqrt(1-u*u-v*v);if(!(z>0&&u*.49-v*.23+z*.81>.3))continue
 ctx.save();ctx.translate(x,y);ctx.rotate(Math.atan2(v,u));ctx.scale(z,1);ctx.lineWidth=Math.max(.45,r*.26)
 ctx.beginPath();ctx.arc(0,0,r,0,Math.PI*2);ctx.fillStyle='#3b3f4525';ctx.fill()
 ctx.rotate(-Math.atan2(v,u)-.4);ctx.beginPath();ctx.arc(0,0,r,1.7,4.6);ctx.strokeStyle='#fffae76e';ctx.stroke();ctx.beginPath();ctx.arc(0,0,r,4.75,7.6);ctx.strokeStyle='#202c4048';ctx.stroke();ctx.restore()}
}
moon()
