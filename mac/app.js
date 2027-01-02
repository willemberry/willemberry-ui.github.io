const github='https://github.com/willemberry',site='https://willemberry.github.io/willemberry-ui.github.io/',atlas='https://willemberry.github.io/Atlas/',email='willemb@engineering.upenn.edu',linkedin='https://www.linkedin.com/in/willemberry/',wsj='https://www.wsj.com/opinion/what-will-2027-bring-students-make-their-predictions-0d952b81',thesis=site+'character-and-access.pdf'
const icons={
Work:['636b7d','151821','<g stroke="white" stroke-width="4" fill="none"><rect x="10" y="21" width="44" height="30" rx="6"/><path d="M23 20V16Q23 13 27 13H37Q41 13 41 16V20M10 33Q32 42 54 33M32 32V42"/></g>'],
Projects:['65dcff','0955f8','<path d="M20 21L9 32 20 43M44 21L55 32 44 43M37 15L27 49" stroke="white" fill="none" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>'],
Writing:['ffab54','ff5021','<path d="M15 11Q25 10 32 16Q41 10 53 11V49Q42 47 32 53Q23 47 11 49V11Z"/><path stroke="#ff773b" stroke-width="2" d="M32 15V54"/>'],
Travel:['f8f4db','e6e9ee','<path fill="#6fd278" d="M0 0H34L0 38Z"/><path fill="#5fcfff" d="M42 0H64V64H54L47 26Z"/><path stroke="white" stroke-width="10" fill="none" d="M0 40L41 0M6 0L64 51M0 52L64 28"/><path stroke="#ffbc4e" stroke-width="6" d="M6 0L64 51"/><circle cx="30" cy="39" r="20"/><circle cx="30" cy="39" r="17" fill="#1685ff"/><path d="M30 25L40 50 30 45 20 50Z"/>'],
Notes:['ffffff','f5f4f0','<path fill="#ffd041" d="M0 0H64V18H0Z"/><path stroke="#d1d0cc" stroke-width="1.25" d="M0 30H64M0 41H64M0 52H64"/><path stroke="#bbb" stroke-dasharray="2 2" d="M0 21H64"/>'],
GitHub:['34343b','09090a','<path d="M32 8C5 8 -1 46 24 55V49Q14 51 13 42Q16 41 18 45Q20 47 24 46L26 42Q12 41 14 27L17 22Q16 18 17 14Q21 14 26 17Q32 15 38 17Q44 14 47 14Q48 18 47 22Q52 27 50 34Q48 41 38 42Q41 45 40 55C65 46 59 8 32 8"/>',github],
LinkedIn:['209de5','0060ac','<circle cx="15" cy="16" r="5"/><path d="M11 24H20V53H11ZM26 24H35V28Q39 21 47 24Q54 26 54 36V53H45V36Q45 31 41 31Q35 31 35 38V53H26Z"/>',linkedin],
Messages:messagesIcon,
Mail:['0565eb','59cbff','<rect x="7" y="15" width="50" height="35" rx="5"/><path d="M6 18L29 36Q32 38 35 36L58 18M7 48L24 32M57 48L40 32" stroke="#328fea" stroke-width="2" fill="none"/>'],
Safari:['ffffff','f4f4f4','<circle cx="32" cy="32" r="27" fill="#139eff"/><circle cx="32" cy="32" r="23" stroke="white" stroke-width="5" stroke-dasharray="1 2" fill="none"/><path d="M11 53L28 28 36 36Z"/><path fill="#ff322d" d="M53 11L28 28 36 36Z"/>',site]}
function time(zone){return new Date().toLocaleTimeString('en-US',{hour:'numeric',minute:'2-digit',timeZone:zone})}
const link=(title,url)=>'<a href="'+url+'" target="_blank" rel="noopener">'+title+'</a>',row=(page,title=page)=>'<button class="row" data-page="'+page+'">'+title+'</button>',card=(meta,title,copy='',buttons='')=>'<aside><small>'+meta+'</small><h2>'+title+'</h2>'+(copy?'<p>'+copy+'</p>':'')+buttons+'</aside>'
const about=card('About me','Willem Berry','I graduated from UC Berkeley in two and a half years with two degrees. I build software for private markets and write about the people who work in them.','<p>I spent two summers in investment banking, first in London and then in New York. In January 2027, I’m starting a master’s in computer science at Penn.</p>')+'<aside>'+row('Mail',email)+link('LinkedIn',linkedin)+link('GitHub',github)+link('Personal website',site)+'</aside>'
const demo=(title,url)=>'<a class="demo" href="'+url+'" target="_blank" rel="noopener">'+title+'</a>'
const edgar='<p>Search 11 sample filings from 10 companies by ticker, name, year or phrase. Figures are in millions of US dollars.</p><input type="search" id="query" aria-label="Search sample filings" placeholder="Search sample filings"><div class="examples"><button data-example>AAPL</button><button data-example>supply chain</button><button data-example>tariffs</button></div><div id="results"></div>'
const projects=card('Python · SQLite','EdgarDB','I wanted to check a financial figure against the filing it came from. EdgarDB indexes SEC filings locally and lets me go from a search result to the original passage.','<button class="demo" data-page="EdgarDB">Demo · Search filings</button>'+link('Source code',github+'/EdgarDB')+link('Apple benchmark',github+'/EdgarDB/blob/9388c863c237f18f056a7628e3ccf87686a825f6/docs/validation.md'))+
card('Python · JavaScript · Pyodide','Atlas','How much can I fit into three months with a backpack? I built a route planner that weighs travel time, cost and the places I most want to see.',demo('Demo · Plan a trip',atlas+'planner/')+link('Compare algorithms',atlas+'demo/')+link('Source code',github+'/Atlas'))+
card('React · JavaScript · Supabase','MandateOS','I built a tool for fund managers to rank potential investors by strategy, sector, check size and geography. Each score comes with a breakdown.',demo('Demo · Rank investors',site+'ranking.html#work')+link('Source code',github+'/MandateOS'))
const work=card('Summer 2027 · New York','Jefferies','Incoming investment banking summer analyst in the Private Funds Group, focused on GP-led secondaries.')+card('Spring 2027 · YC S26','Tash','Incoming software engineering intern on the Trading & Market Data team.')+card('Contract','AfterQuery','Contract software engineer.')+card('Summer 2026 · New York','ING','Investment banking summer analyst in the Financial Sponsors Group.')+card('Summer 2025 · London','Peel Hunt','Technology investment banking summer analyst.')+card('2025','Mangusta Capital','Venture capital experience.')
const writing=card('The Wall Street Journal · Future View','What Will 2027 Bring? Students Make Their Predictions','My contribution to this collection is about sitting down with friends and a deck of playing cards.',link('Read in The Wall Street Journal',wsj))+
card('UC Berkeley · History thesis','Character and Access','Reputation and Financial Opportunity in American Investment Banking, 1912–1953.',link('Read the thesis (PDF)',thesis))
const education=card('Starting January 2027','University of Pennsylvania','Master’s studies in computer science.')+card('December 2026','University of California, Berkeley','Completed two degrees in two and a half years.',link('Senior thesis',thesis))
const notes=card('Project notebook · Search','A hundred Apple filings','On the first Apple benchmark, EdgarDB indexed 57,987 passages in 97 seconds. Across three test queries, the 95th percentile search time ranged from 2.4 to 10.5 milliseconds.',link('Reproduce the test',github+'/EdgarDB/blob/9388c863c237f18f056a7628e3ccf87686a825f6/docs/validation.md'))+
card('Project notebook · Travel','A one-way problem','A trip from one city to another can take longer on the way back. In Atlas, those journeys are separate edges in a directed graph. That also lets me model a connection that only runs one way.',link('Read the algorithm notes',github+'/Atlas/blob/main/docs/algorithms.md'))
const notebook={
 About:['About Me','<p>Hi, I’m Willem. Berkeley is home base these days.</p><p>I was born in Manhattan and grew up between the Jersey Shore and Silicon Valley. I’ve also spent a summer living in London and stayed with a host family in São Paulo, Brazil.</p><p>I graduated from UC Berkeley in two and a half years with two degrees. I’m starting a master’s in computer science at Penn this January.</p><p>Last summer I lived in New York and worked in investment banking. I’ll be back there this summer. Between now and then, I’m backpacking with a friend.</p><aside>'+row('Mail',email)+link('LinkedIn',linkedin)+link('GitHub',github)+'</aside>'],
 Building:['What I Work On','<p>I build software for private markets. The question behind MandateOS is pretty simple. If you’re raising a fund, who should you call first?</p><p>EdgarDB came out of a different frustration. I wanted to go from a number in a spreadsheet to the exact passage in a company’s filing where it came from.</p><p>Then I started planning a backpacking trip and somehow ended up writing a route planner, too.</p>'+row('Projects','Try the demos')+row('Work','Work experience')],
 Fun:['Things I Do for Fun','<p>I run. Once, in Pamplona, I ran with the bulls.</p><p>My dad did it in 2002. I was nineteen when I ran in July 2025, twenty-three years after he did. I’d been living in London that summer, which made a weekend in Spain sound a lot simpler than it turned out to be.</p><p>I also read. A few books on my shelf:</p><ul><li><em>The Sun Also Rises</em> and <em>The Snows of Kilimanjaro</em> by Ernest Hemingway</li><li><em>Liar’s Poker</em> and <em>Moneyball</em> by Michael Lewis</li><li><em>The Great Gatsby</em> by F. Scott Fitzgerald</li></ul><p>Next up, I’m taking a backpack and a laptop on the road with a friend.</p>'+row('Backpacking','Backpacking with a friend')],
 Backpacking:['Backpacking with a Friend','<p>My friend and I are starting classes at Penn together. We’re also about to spend a semester living out of backpacks.</p><p>The plan takes us through Europe, East Africa, Southeast Asia and Central Asia. Somewhere in there we’ll try to climb Kilimanjaro.</p><p>I’ve spent a lot of time figuring out how to get from one place to the next. The one thing I still can’t quite work out is what two people are going to talk about for three months straight.</p><p>I’m looking forward to finding out.</p>'+row('Travel','Where I’ve been')],
 Research:['Project Notebook',notes]
}
const noteList=Object.entries(notebook).map(([key,[title,html]])=>{
 const first=html.match(/<p>(.*?)<\/p>/)[1]
 return '<button class="noteItem" data-page="'+key+'"><b>'+title+'</b><span><span>'+first+'</span></span></button>'
}).join('')
const pages={Messages:'Willem Berry iPhone '+contactNumber,Mail:'Email Willem',Photos:'',Work:work,Projects:projects,Writing:writing,Travel:maps,Notes:noteList,...Object.fromEntries(Object.entries(notebook).map(([k,v])=>[k,v[1]])),EdgarDB:edgar,Search:'<input type="search" placeholder="Search Willem’s Mac" aria-label="Search"><aside id="matches"></aside>'}
function safeHash(){try{return decodeURI(location.hash.slice(1))}catch{return ''}}
const $=s=>document.querySelector(s),screenEl=document.body,desk=$('main'),dock=$('nav'),menu=$('#menu'),spot=$('#search')
const apps=['Projects','Work','Writing','Travel','Notes']
icons.Finder=['f9ffff','a7d4fa','<path d="M0 0H37Q27 20 25 35H36Q35 49 40 64H0Z" fill="#168bf4"/><path stroke-width="3" stroke="#142036" stroke-linecap="round" fill="none" d="M15 17v7M49 17v7M10 42Q32 57 54 42"/><path d="M15 17v7" stroke="white" stroke-width="3" stroke-linecap="round"/>']
const folder=`<svg viewBox="0 0 100 82" aria-hidden="true">
<defs>
<linearGradient id="tabBlue" x2="0" y2="1"><stop stop-color="#53c6ff"/><stop offset=".18" stop-color="#1b8ada"/><stop offset="1" stop-color="#03539b"/></linearGradient>
<linearGradient id="iceBlue" x2="0" y2="1"><stop stop-color="#93e4ff"/><stop offset=".14" stop-color="#7cd8ff"/><stop offset=".95" stop-color="#34a7f4"/><stop offset="1" stop-color="#2594ea"/></linearGradient>
<linearGradient id="tabShine" x2="0" y2="1"><stop stop-color="#e4faff"/><stop offset="1" stop-color="#9bdaff" stop-opacity=".48"/></linearGradient>
</defs>
<path fill="url(#tabBlue)" stroke="#0f69ac" stroke-width=".6" d="M3 14Q3 6 10 6H32Q36 6 40 9L44 12Q46 14 51 14H90Q97 14 97 21V69H3Z"/>
<path d="M4 13Q4 7 10 7H33Q36 7 39 10L44 13Q46 15 51 15H91" stroke="#acf3ff" opacity=".63" fill="none"/>
<rect x="6" y="17" width="88" height="34" rx="4" fill="#a9c9e7"/><rect x="6" y="19" width="88" height="31" rx="4" fill="#fff"/>
<rect x="2" y="22" width="96" height="55" rx="6" fill="url(#iceBlue)" stroke="#0b79c9" stroke-width="1"/>
<rect x="2.6" y="22.7" width="94.8" height="53.7" rx="5" fill="none" stroke="url(#tabShine)" stroke-width="1.4"/>
</svg>`
icons.Finder=['f4fdff','cceafb',`<defs><linearGradient id="blueFace" x2="0" y2="1"><stop stop-color="#42d7ff"/><stop offset="1" stop-color="#0065e6"/></linearGradient></defs><path d="M0 0H39Q29 14 27 33Q27 35 29 35L37 35Q37 51 42 64H0Z" fill="url(#blueFace)"/><path d="M16 15v8" stroke="white" stroke-width="3.4" stroke-linecap="round"/><path d="M48 15v8M10 42Q31 60 54 42" stroke="#112133" stroke-width="3" fill="none" stroke-linecap="round"/>`]
icons.Projects=['3084aa','113452',`<rect x="3" y="3" width="58" height="58" rx="12" fill="#152033"/><path d="M14 19L29 32 14 45" stroke="white" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" fill="none"/><path stroke-width="4" stroke="#a2f6c4" d="M32 45H50"/>`]
icons.Writing=['ffb95a','ff5b17',`<path fill="#ffc277" d="M7 17Q21 15 32 22Q43 15 57 17V50Q42 47 32 53Q22 47 7 50Z"/><path d="M10 13Q22 10 31 17V50Q22 43 10 46ZM54 13Q42 10 33 17V50Q42 43 54 46Z"/>`]
icons.Photos=['ffffff','f5f5f7',photoFlower]
icons.Launchpad=['f1f5fa','b6bfcb',['#23ba6f','#ff733f','#077aff','#086ffa','#ffffff','#e74969','#ffd348','#12aeff','#8278ed'].map((c,i)=>'<rect x="'+(9+i%3*16)+'" y="'+(9+Math.floor(i/3)*16)+'" width="14" height="14" rx="4" fill="'+c+'"/>').join('')]
icons.Safari[2]=`<defs><linearGradient id="sea" x2="0" y2="1"><stop stop-color="#57e3ff"/><stop offset="1" stop-color="#0054f8"/></linearGradient></defs><circle cx="32" cy="32" r="28" fill="url(#sea)"/>`+Array.from({length:60},(_,i)=>'<path d="M32 5v'+(i%5?3:6)+'" stroke="white" stroke-width=".85" transform="rotate('+i*6+' 32 32)"/>').join('')+'<path d="M11 53L28 28 36 36Z"/><path fill="#ff3e3e" d="M53 11L28 28 36 36Z"/><path fill="#0002" d="M11 53L53 11 36 36Z"/>'
function tile(name){
 const [a,b,art,url]=icons[name],el=document.createElement(url?'a':'button')
 el.setAttribute('aria-label',name);el.dataset.label=name
 if(url){el.href=url;if(name!=='Mail'){el.target='_blank';el.rel='noopener'}}else el.dataset.page=name
 el.innerHTML='<svg viewBox="0 0 64 64" fill="white"><defs><linearGradient id="g'+name+'" x2="0" y2="1"><stop stop-color="#'+a+'"/><stop offset="1" stop-color="#'+b+'"/></linearGradient></defs><rect width="64" height="64" fill="url(#g'+name+')"/>'+art+'</svg>'
 el.append(document.createElement('em'));dock.append(el)
}
for(const name of ['Finder','Launchpad',...apps,'Photos','Safari','Messages','Mail','GitHub','LinkedIn']){if(name==='Safari')dock.append(document.createElement('i'));tile(name)}
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const ease='cubic-bezier(.22,.78,.20,1)'
function motion(el,frames,duration=240,curve=ease){
 if(reduced.matches)return
 return el.animate(frames,{duration,easing:curve})
}
function dockTarget(w){
 const n=w.dataset.app
 return dock.querySelector('[data-label="'+(n==='EdgarDB'?'Projects':icons[n]?n:'Finder')+'"]')
}
function fly(w,minimize){
 const src=w.getBoundingClientRect(),to=dockTarget(w).getBoundingClientRect()
 const dx=to.left+to.width/2-src.left-src.width/2,dy=to.top+to.height/2-src.top-src.height/2
 let frames=[{transform:'none',opacity:1},{transform:'translate('+dx*.38+'px,'+dy*.31+'px) scale(.49,.68)',opacity:.98,offset:.48},{transform:'translate('+dx+'px,'+dy+'px) scale(.055,.08)',opacity:0}]
 if(!minimize)frames=frames.reverse().map(({transform,opacity})=>({transform,opacity}))
 return motion(w,frames,330,minimize?'cubic-bezier(.55,.02,.75,.45)':ease)
}
function zoomWindow(w){
 if(!w)return
 const old=w.getBoundingClientRect()
 w.classList.toggle('full')
 if(!w.classList.contains('full'))clampWindow(w)
 const now=w.getBoundingClientRect()
 motion(w,[{transformOrigin:'top left',transform:'translate('+(old.left-now.left)+'px,'+(old.top-now.top)+'px) scale('+old.width/now.width+','+old.height/now.height+')'},{transformOrigin:'top left',transform:'none'}],275)
}
const tiles=[...dock.querySelectorAll('[data-label]')]
let pointer=null,dockFrame=0,centers=[],width=0,scales=tiles.map(()=>1)
function measureDock(){
 centers=tiles.map(el=>el.offsetLeft+el.offsetWidth/2)
 width=tiles[0].offsetWidth
}
let lastFrame=0
function magnify(now){
 const dt=lastFrame?Math.min(40,now-lastFrame):16
 lastFrame=now
 const ease=1-Math.exp(-dt/(pointer===null?110:94))
 dockFrame=0
 let pending=false,extra=0
 for(let i=0;i<tiles.length;i++){
  const d=pointer===null?1:Math.min(1,Math.abs(pointer-centers[i])/(width*2.85))
  const target=1+.40*Math.cos(d*Math.PI/2)**2
  const gap=target-scales[i]
  scales[i]=Math.abs(gap)<.001?target:scales[i]+gap*ease
  pending||=scales[i]!==target
  extra+=(scales[i]-1)*width
 }
 let offset=-extra/2
 for(let i=0;i<tiles.length;i++){
  const growth=width*(scales[i]-1)
  tiles[i].style.transform='translate3d('+(offset+growth/2)+'px,0,0) scale('+scales[i]+')'
  offset+=growth
 }
  const divider=dock.querySelector('i')
 divider.style.transform='translateX('+(width*scales.slice(0,8).reduce((a,b)=>a+b-1,0)-extra/2)+'px)'
 dock.style.setProperty('--expand',extra/2+'px')
 if(pending)dockFrame=requestAnimationFrame(magnify);else lastFrame=0
}
dock.onpointermove=e=>{
 if(reduced.matches||e.pointerType==='touch'||innerWidth<965)return
 pointer=e.clientX-dock.getBoundingClientRect().left
 if(!dockFrame)dockFrame=requestAnimationFrame(magnify)
}
dock.onpointerleave=()=>{pointer=null;if(!dockFrame)dockFrame=requestAnimationFrame(magnify)}
measureDock();window.addEventListener('resize',measureDock)
function attachResize(w){
 for(const edge of ['n','s','e','w','ne','nw','se','sw']){
  const grip=document.createElement('div');grip.className='grip '+edge;w.append(grip)
  grip.onpointerdown=e=>{
   e.preventDefault();grip.setPointerCapture(e.pointerId)
   const l=w.offsetLeft,t=w.offsetTop,r=l+w.offsetWidth,b=t+w.offsetHeight,H=desk.clientHeight,W=desk.clientWidth
   let frame
   grip.onpointermove=ev=>{
    const dx=ev.clientX-e.clientX,dy=ev.clientY-e.clientY
    let x=edge.includes('w')?Math.max(0,Math.min(r-445,l+dx)):l
    let y=edge.includes('n')?Math.max(0,Math.min(b-285,t+dy)):t
    let right=edge.includes('e')?Math.min(W,Math.max(l+445,r+dx)):r
    let bottom=edge.includes('s')?Math.min(H,Math.max(t+285,b+dy)):b
    cancelAnimationFrame(frame);frame=requestAnimationFrame(()=>Object.assign(w.style,{left:x+'px',top:y+'px',width:right-x+'px',height:bottom-y+'px'}))
   }
   grip.onlostpointercapture=()=>grip.onpointermove=null
  }
 }
}

function folders(){
 const f=$('#folders')
 f.innerHTML=apps.map(n=>'<button data-page="'+n+'">'+folder.replaceAll('id="','id="'+n+'-').replaceAll('url(#','url(#'+n+'-')+'<span>'+n+'</span></button>').join('')
}
folders()
pages.Finder='<div class="finder"><h2>Willem Berry</h2><div class="files">'+$('#folders').innerHTML+'</div><h3>Favorites</h3>'+row('About','About Me')+row('List','Portfolio · List view')+link('GitHub',github)+link('LinkedIn',linkedin)+row('Mail','Email')+'</div>'
pages.List=['About','Projects','Writing','Work','Education'].map(n=>'<h2>'+(n==='About'?'Willem Berry':n)+'</h2>'+(n==='Education'?education:n==='About'?about:pages[n])).join('')
pages.Help='<aside><h2>Explore Willem’s Mac</h2><p>Open a folder or choose an app from the Dock. Drag the top of a window to move it. Drag an edge to resize. Use the red, yellow and green buttons to close, minimize or fill the desktop.</p><p>Right-click the desktop to change the wallpaper or tidy the folders. Press / to search, and use the arrow keys to choose a result. Press Escape to dismiss a menu or close the front window.</p>'+row('List','Open list view')+row('About','About Willem')+'</aside>'
const wins=new Map(),names={List:'Portfolio',Help:'Desktop Help',Finder:'Finder'}
let current='',topZ=10
const label=n=>notebook[n]?.[0]||names[n]||n
const key=n=>Object.hasOwn(notebook,n)?'Notes':n
function tick(){
 $('time').textContent=new Date().toLocaleDateString('en-US',{weekday:'short',month:'short',day:'numeric'})+'  '+time()
}
tick();setInterval(tick,10000)
function setHash(n){history.replaceState(null,'',location.pathname+location.search+(n?'#'+n:''))}
function launchpad(){
 const pad=$('#launch')
 if(!pad.hidden){pad.hidden=true;return}
 dismiss();pad.hidden=false
 pad.innerHTML='<input aria-label="Find an app" placeholder="Search"><div></div>'
 const grid=pad.querySelector('div'),input=pad.querySelector('input')
 for(const icon of tiles){
  if(icon.dataset.label==='Launchpad')continue
  const b=icon.cloneNode(true);b.removeAttribute('style');b.className='';b.querySelector('em').remove()
  // Keep SVG paint servers independent when Launchpad is hidden.
  b.innerHTML=b.innerHTML.replaceAll('id="','id="launch-').replaceAll('url(#','url(#launch-')
  const label=document.createElement('span');label.textContent=b.dataset.label;b.append(label);grid.append(b)
 }
 input.oninput=()=>{for(const b of grid.children)b.hidden=!b.textContent.toLowerCase().includes(input.value.toLowerCase())}
 input.onkeydown=e=>{if(e.key==='Enter')grid.querySelector(':scope > :not([hidden])')?.click()}
 pad.onclick=e=>{if(!e.target.closest('input'))pad.hidden=true}
 motion(grid,[{opacity:0,scale:1.12},{opacity:1,scale:1}],220)
 if(innerWidth>700)input.focus()
}
function richContent(w,n){
 const a=w.querySelector('article')
 if(!a)return
 const all=[...a.querySelectorAll('aside')]
 if(n==='Projects'){
  const designs=['<rect x="18" y="14" width="40" height="51" rx="5" fill="#fff"/><path d="M25 25h24m-24 8h17m-17 8h10" stroke="#4179c4" stroke-width="3"/><circle cx="49" cy="48" r="12" fill="#203b79" stroke="#a7e2ff" stroke-width="4"/><path d="M58 58L68 68" stroke="#fff" stroke-width="5" stroke-linecap="round"/>','<circle cx="40" cy="40" r="30" stroke="#c5ffff" stroke-width="2" fill="none"/><path d="M12 40h56M40 10v60 M40 10C15 25 15 55 40 70C65 55 65 25 40 10Z" stroke="#d3fff9" opacity=".7" stroke-width="2" fill="none"/><path d="M60 15L47 47 15 60 31 31Z" fill="white"/><path d="M60 15L47 47 31 31Z" fill="#ffb654"/>','<path d="M14 58V22L40 46 66 22V58" stroke="white" stroke-width="7" stroke-linejoin="round" fill="none"/><path d="M26 15L40 28 54 15" stroke="#b4a6ff" stroke-width="5" fill="none"/>']
  all.forEach((el,i)=>{
   const info=document.createElement('div');info.className='projectHead'
   info.innerHTML='<svg viewBox="0 0 80 80">'+designs[i]+'</svg><div></div>'
   const title=info.querySelector('div')
   title.append(el.querySelector('h2'),el.querySelector('small'))
   const demo=el.querySelector('.demo');demo.textContent='Try Demo';demo.setAttribute('aria-label','Try '+title.querySelector('h2').textContent+' demo')
   info.append(demo);el.prepend(info)
  })
 }
 if(n==='Work'){
  all.forEach(el=>{
   const content=document.createElement('div')
   content.append(el.querySelector('h2'),el.querySelector('small'),el.querySelector('p'));el.replaceChildren(content)
  })
 }
 if(n==='Writing'){
  all.forEach((el,i)=>{
   const cover=document.createElement('div');cover.className='cover';cover.setAttribute('aria-hidden','true')
   cover.innerHTML=i?'<span>BERKELEY</span><b>Character<br>and Access</b><i>1912 – 1953</i><span>WILLEM BERRY</span>':'<span>FUTURE VIEW</span><b>2027</b><i>♠ &nbsp; ♥ &nbsp; ♣ &nbsp; ♦</i><span>THE WALL STREET JOURNAL</span>'
   const content=document.createElement('div');content.append(...el.childNodes)
   el.append(cover,content)
  })
 }
}
function controls(){
 const panel=$('#control')
 if(!panel.hidden){dismiss();return}
 dismiss()
 panel.hidden=false
 const toggle=(id,name,on)=>'<button data-setting="'+id+'" aria-pressed="'+on+'"><i></i>'+name+'</button>'
 panel.innerHTML='<div class="switches">'+toggle('signature','Signature',!document.body.classList.contains('unsigned'))+toggle('wallpaper','Illustration',document.body.classList.contains('illustrated'))+toggle('fullscreen','Full screen',!!document.fullscreenElement)+'</div><label>Display brightness<input type="range" min="35" max="100" value="'+(100-Math.round(Number($('#shade').style.opacity)*100))+'"></label><div class="switches"><button data-action="desktop">Show Desktop</button><button data-action="all">All Windows</button></div>'
 panel.querySelector('input').oninput=e=>$('#shade').style.opacity=1-e.target.value/100
 panel.onclick=async e=>{
  const b=e.target.closest('[data-setting]');if(!b)return
  const id=b.dataset.setting
  if(id==='fullscreen'){
   try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}
   catch{b.textContent='Unavailable here';return}
   b.setAttribute('aria-pressed',!!document.fullscreenElement);return
  }
  action(id);b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true')
 }
 motion(panel,[{opacity:0,translate:'0 -6px'},{opacity:1,translate:'0 0'}],145)
}

function focusWin(w){
 for(const item of wins.values())item.classList.toggle('front',item===w)
 current=w?.dataset.route||''
 if(w){const restore=w.hidden;w.hidden=false;w.style.zIndex=++topZ;if(restore){clampWindow(w);fly(w,false)}}
 $('#active').textContent=w?label(w.dataset.app):'Finder'
 document.title='Willem Berry · '+(current?label(current):'Desktop')
 setHash(current)
 for(const icon of dock.querySelectorAll('[data-page]'))icon.classList.toggle('running',wins.has(icon.dataset.page))
}
function closeWin(w,min=false){
 if(!w)return
 const ghost=reduced.matches?null:w.cloneNode(true)
 if(min)w.hidden=true
 else {wins.delete(w.dataset.app);w.remove()}
 if(!reduced.matches){
  ghost.classList.remove('front');ghost.inert=true;ghost.setAttribute('aria-hidden','true')
  for(const el of ghost.querySelectorAll('[id]'))el.removeAttribute('id')
  if(w.dataset.app==='Travel'){const canvas=ghost.querySelector('canvas');canvas.getContext('2d').drawImage(w.querySelector('canvas'),0,0)}
  ghost.style.pointerEvents='none'
  $('#windows').append(ghost)
  const fx=min?fly(ghost,true):motion(ghost,[{opacity:1},{opacity:0,transform:'scale(.96)'}],140)
  fx.onfinish=()=>ghost.remove()
 }
 focusWin([...wins.values()].filter(v=>!v.hidden).sort((a,b)=>b.style.zIndex-a.style.zIndex)[0])
}
function clampWindow(w){
 const box=desk.getBoundingClientRect()
 w.style.left=Math.max(0,Math.min(box.width-w.offsetWidth,w.offsetLeft))+'px'
 w.style.top=Math.max(0,Math.min(box.height-w.offsetHeight,w.offsetTop))+'px'
}
function createWindow(n){
 const w=document.createElement('section');w.dataset.app=n
 w.innerHTML='<div class="title"><div class="traffic"><button aria-label="Close" data-action="close"></button><button aria-label="Minimize" data-action="min"></button><button aria-label="Toggle full size" data-action="max"></button></div><b></b><button aria-label="Search" data-action="search">'+$('#spot').innerHTML+'</button></div><div class="inside"></div>'
 if(n==='Finder'){
  w.querySelector('.title b').insertAdjacentHTML('afterend','<button class="layout" data-action="layout" aria-label="Toggle list and icon view"><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M1 4H4M6 4H19M1 10H4M6 10H19M1 16H4M6 16H19"/></svg></button>')
 }
 $('#windows').append(w)
 const offset=(wins.size%5)*22
 w.style.left=(desk.clientWidth-w.offsetWidth)/2+offset+'px';w.style.top=(desk.clientHeight-w.offsetHeight)/2+offset+'px'
 wins.set(n,w);clampWindow(w)
 w.onpointerdown=()=>{if(!w.classList.contains('front'))focusWin(w)}
 const handle=w.querySelector('.title')
 handle.ondblclick=e=>{if(!e.target.closest('button'))zoomWindow(w)}
 handle.onpointerdown=e=>{
  if(e.button!==0||e.target.closest('button')||w.classList.contains('full')||innerWidth<=700)return
  const left=w.offsetLeft,top=w.offsetTop,xMax=desk.clientWidth-w.offsetWidth,yMax=desk.clientHeight-w.offsetHeight
  let x=left,y=top
  handle.setPointerCapture(e.pointerId)
  w.style.willChange='transform'
  handle.onpointermove=t=>{
   x=Math.max(0,Math.min(xMax,left+t.clientX-e.clientX))
   y=Math.max(0,Math.min(yMax,top+t.clientY-e.clientY))
   w.style.transform='translate3d('+(x-left)+'px,'+(y-top)+'px,0)'
  }
  handle.onlostpointercapture=()=>{
   handle.onpointermove=null
   Object.assign(w.style,{left:x+'px',top:y+'px',transform:'',willChange:''})
  }
 }
 attachResize(w)
 motion(w,[{opacity:0,transform:'translateY(12px) scale(.93)'},{opacity:1,transform:'none'}],215)
 motion(dockTarget(w).querySelector('svg'),[{translate:'0 0'},{translate:'0 -16px',offset:.4},{translate:'0 0'}],375)
 return w
}
function openApp(n){
 if(n==='Launchpad')return launchpad()
 if(n==='Maps')n='Travel'
 if(n==='Search')return search()
 if(!Object.hasOwn(pages,n))return
 const app=key(n),w=wins.get(app)||createWindow(app)
 if(n==='Notes'&&w.dataset.route&&innerWidth>700)n=w.dataset.route
 if(w.dataset.route===n){focusWin(w);if(!w.classList.contains('full'))clampWindow(w);return}
 w.dataset.route=n;focusWin(w);clampWindow(w)
 w.querySelector('.title b').textContent=label(app)
 let content=typeof pages[n]==='function'?pages[n]():pages[n]
 if(app==='Notes'){
  const entry=n==='Notes'?'About':n
  content='<div class="notesList"><h2>Notes</h2>'+noteList+'</div><article class="letter"><button class="backNotes" data-page="Notes">‹ Notes</button><h1>'+label(entry)+'</h1>'+pages[entry]+'</article>'
  w.querySelector('.inside').innerHTML=content
  w.querySelector('[data-page="'+entry+'"]').classList.add('selected')
 }else{
  w.querySelector('.inside').innerHTML='<article>'+(n==='Finder'?'':'<h1>'+label(n)+'</h1>')+content+'</article>'
 }
 if(n==='Finder'){
  const f=w.querySelector('.finder')
  f.innerHTML='<div class="side"><small>Favorites</small>'+row('About','About Me')+row('List','Portfolio')+row('Photos','Photos')+'<small>Links</small>'+link('GitHub',github)+link('LinkedIn',linkedin)+row('Mail','Email')+'</div><div class="library"><div class="files">'+$('#folders').innerHTML+'</div><footer>5 items</footer></div>'
  sidebarIcons(w);w.querySelector('.title b').textContent='Willem Berry'
 }
 if(n==='Photos')mountPhotos(w)
 if(n==='Messages')mountMessages(w.querySelector('.inside'))
 if(n==='Mail')composeMail(w)
 richContent(w,n)
 if(n==='Travel')initMap()
 if(n==='EdgarDB')initEdgar()
 tick()
}
function sidebarIcons(w){
 const paths=[
 'M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0M4 21a8 7 0 0 1 16 0Z',
 'M3 7h18v13H3zM8 7V4h8v3M3 12q9 3 18 0M12 12v3',
 'M3 3h18v18H3zM3 16l6-6 5 5 3-3 4 4M16 7h.1',
 'M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16',
 'M3 4h18v16H3zM7 10v6M7 7v.3M11 10v6M11 13c0-4 6-4 6 0v3',
 'M2 5H22V19H2zM2 5l10 8L22 5'
 ]
 w.querySelectorAll('.side button,.side a').forEach((b,i)=>b.insertAdjacentHTML('afterbegin','<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="'+paths[i]+'"/></svg>'))
}
function tidy(){for(const b of $('#folders').children)b.style.translate=''}
window.addEventListener('resize',tidy)
for(const b of $('#folders').children){
 b.onpointerdown=e=>{
  if(e.button||innerWidth<=700)return
  const old=b.getBoundingClientRect(),area=desk.getBoundingClientRect()
  const [x=0,y=0]=b.style.translate.split(' ').map(v=>parseFloat(v)||0)
  let moved=false
  b.setPointerCapture(e.pointerId)
  b.onpointermove=ev=>{
   if(!moved&&Math.hypot(ev.clientX-e.clientX,ev.clientY-e.clientY)<5)return
   moved=true;b.classList.add('moving')
   const dx=Math.max(-old.left,Math.min(innerWidth-old.right,ev.clientX-e.clientX))
   const dy=Math.max(area.top-old.top,Math.min(area.bottom-old.bottom,ev.clientY-e.clientY))
   b.style.translate=(x+dx)+'px '+(y+dy)+'px'
  }
  b.onlostpointercapture=()=>{
   b.onpointermove=null;b.classList.remove('moving')
   if(moved){b.onclick=ev=>ev.stopPropagation();setTimeout(()=>b.onclick=null,80)}
  }
 }
}

function dismiss(){$('#control').hidden=true;$('#launch').hidden=true;menu.hidden=true;spot.hidden=true;document.querySelectorAll('header .on').forEach(e=>e.classList.remove('on'))}
function search(){
 dismiss();spot.hidden=false
 motion(spot,[{opacity:0,scale:'.97'},{opacity:1,scale:'1'}],130);const input=spot.querySelector('input');input.value='';input.focus()
 input.oninput=()=>{
 const q=input.value.toLowerCase().trim()
 const items=['Finder','Launchpad','Photos','Messages','Mail',...apps,...Object.keys(notebook),'EdgarDB','List','Help'].filter(n=>(label(n)+' '+(n==='Travel'?places.flat().join(' '):String(pages[n]).replace(/<[^>]+>/g,' '))).toLowerCase().includes(q))
 const rank=n=>label(n).toLowerCase()===q?0:label(n).toLowerCase().startsWith(q)?1:2
 if(q)items.sort((a,b)=>rank(a)-rank(b))
 $('#resultsSearch').innerHTML=items.map(n=>row(n,label(n))).join('')||'<p>No matches</p>';$('#resultsSearch button')?.classList.add('chosen');$('#resultsSearch').scrollTop=0
 }
 input.oninput()
 input.onkeydown=e=>{
  const list=[...document.querySelectorAll('#resultsSearch button')],sel=$('#resultsSearch .chosen')
  if(e.key==='Enter')sel?.click()
  if(!list.length||!['ArrowDown','ArrowUp'].includes(e.key))return
  e.preventDefault();const next=list[(list.indexOf(sel)+(e.key==='ArrowDown'?1:-1)+list.length)%list.length]
  sel?.classList.remove('chosen');next.classList.add('chosen');next.scrollIntoView({block:'nearest'})
 }
}
function action(a){const w=wins.get(key(current))
 if(a==='close'||a==='min')closeWin(w,a==='min')
 if(a==='max')zoomWindow(w)
 if(a==='desktop'){for(const v of wins.values())v.hidden=true;focusWin(null)}
 if(a==='all'){for(const v of wins.values())focusWin(v)}
 if(a==='search')search()
 if(a==='hello')hello()
 if(a==='wallpaper'||a==='signature'){
  const cl=a==='wallpaper'?'illustrated':'unsigned'
  document.body.classList.toggle(cl)
  try{localStorage.setItem(cl,document.body.classList.contains(cl))}catch{}
 }
 if(a==='tidy')tidy()
 if(a==='layout')w?.classList.toggle('listFiles')
}
function dropdown(btn){
 const same=btn.classList.contains('on');dismiss();if(same)return
 const item=(a,t)=>'<button class="row" data-action="'+a+'">'+t+'</button>'
 const nav=apps.map(n=>row(n)).join(''),deskItem=item('desktop','Show Desktop')
 const menus={Mac:row('About','About Willem')+row('List','Portfolio in List View')+item('hello','Replay Hello'),App:row(key(current)||'Finder','Open '+label(key(current)||'Finder'))+row('About','About Willem')+deskItem,File:row('Finder','Open Finder')+nav,View:item('tidy','Clean Up Folders')+item('wallpaper',document.body.classList.contains('illustrated')?'Use Sierra Photograph':'Use Alpine Illustration')+item('signature',document.body.classList.contains('unsigned')?'Show Signature':'Hide Signature')+row('List','Portfolio in List View')+deskItem+item('all','Show All Windows'),Go:nav+row('Photos','Photos'),Window:(current?item('min','Minimize')+item('max','Zoom')+item('close','Close'):'')+item('all','Bring All to Front')+[...wins.keys()].map(n=>row(n,label(n))).join(''),Help:row('Help','Desktop Help')+item('search','Search Portfolio'),Controls:item('wallpaper','Switch Wallpaper')+item('signature','Toggle Signature')+row('List','List View')+deskItem+item('hello','Replay Hello')}
 menu.style.top='';menu.innerHTML=menus[btn.dataset.menu];menu.hidden=false;btn.classList.add('on');menu.style.left=Math.min(innerWidth-menu.offsetWidth-5,btn.getBoundingClientRect().left)+'px'
}
for(const cl of ['illustrated','unsigned']){try{document.body.classList.toggle(cl,localStorage.getItem(cl)==='true')}catch{}}
for(const el of document.querySelectorAll('header [data-menu]'))el.onpointerenter=e=>{
 if(el.dataset.menu!=='Controls'&&!menu.hidden&&e.pointerType==='mouse'&&!el.classList.contains('on'))dropdown(el)
}
desk.oncontextmenu=e=>{
 if(e.target.closest('section,a'))return
 e.preventDefault();dismiss()
 const folder=e.target.closest('[data-page]')
 menu.innerHTML=(folder?row(folder.dataset.page,'Open '+label(folder.dataset.page)):'')+row('Finder','Open Finder')+row('About','About Willem')+'<button class="row" data-action="wallpaper">Switch Wallpaper</button><button class="row" data-action="tidy">Clean Up Folders</button><button class="row" data-action="signature">Toggle Signature</button><button class="row" data-action="desktop">Show Desktop</button>'
 menu.hidden=false;menu.style.left=Math.min(e.clientX,innerWidth-menu.offsetWidth-5)+'px';menu.style.top=Math.min(e.clientY,innerHeight-menu.offsetHeight-5)+'px'
}
document.onclick=e=>{
 const t=e.target.closest('button,a')
 if(e.target.closest('#control')&&!t?.dataset.action)return
 if(t?.dataset.menu==='Controls')return controls()
 if(t?.dataset.page==='Launchpad'&&!$('#launch').hidden){dismiss();return}
 if(e.target.closest('#launch input'))return
 if(t?.dataset.menu)return dropdown(t)
 if(e.target.closest('#search')&&!t)return
 dismiss()
 if(t?.dataset.page)openApp(t.dataset.page)
 else if(t?.dataset.action)action(t.dataset.action)
 else if(t?.id==='spot')search()
}
$('#search').prepend($('#spot svg').cloneNode(true))
document.onkeydown=e=>{
 if(menu.hidden&&spot.hidden&&$('#control').hidden&&$('#launch').hidden&&document.querySelector('section.front')?.photosKey?.(e))return
 if(e.key==='F3'){e.preventDefault();action([...wins.values()].some(v=>!v.hidden)?'desktop':'all')}

 if(e.key==='Escape'&&e.target.matches('.compose input,.compose textarea')&&spot.hidden&&menu.hidden){e.target.blur();return}
 if(e.key==='Escape'){if(!menu.hidden||!spot.hidden||!$('#control').hidden||!$('#launch').hidden)dismiss();else action('close')}
 if((e.key==='/'||((e.metaKey||e.ctrlKey)&&e.key==='k'))&&!e.target.matches('input,textarea')){e.preventDefault();search()}
}
window.onresize=()=>{for(const v of wins.values())if(!v.hidden&&!v.classList.contains('full'))clampWindow(v)}
window.onhashchange=()=>{if(!safeHash())action('desktop');else openApp(safeHash())}
openApp(safeHash())
function hello(){
if($('#hello'))return
const box=document.createElement('div')
box.id='hello';box.setAttribute('aria-hidden','true')
box.innerHTML='<svg viewBox="0 0 208 108"><path pathLength="1" fill="none" stroke="white" stroke-width="4.3" stroke-linecap="round" stroke-linejoin="round" d="M9 78Q46 -35 31 32L15 83Q48 28 39 66C28 98 80 66 75 51C70 34 44 80 69 80C101 80 127 -9 106 19C90 38 76 104 112 73C134 54 151 -4 133 18C113 46 104 112 149 64C167 35 173 56 161 56C139 54 135 96 161 78C183 62 163 40 162 54Q162 78 197 56"/></svg>'
screenEl.append(box)
box.addEventListener('animationend',e=>{if(e.animationName==='welcome')box.remove()})
box.onclick=()=>box.remove()
setTimeout(()=>box.remove(),2200)
}
function welcomeOnLoad(){
 if(document.hidden){document.addEventListener('visibilitychange',welcomeOnLoad,{once:true});return}
 hello()
}
welcomeOnLoad()
window.addEventListener('pageshow',event=>{if(event.persisted)welcomeOnLoad()})

function composeMail(w){
 const bar=w.querySelector('.title')
 bar.querySelector('b').textContent='New Message'
 bar.querySelector('[data-action=search]').remove()
 const area=w.querySelector('.inside')
 area.innerHTML=`<div class="compose">
  <div class="recipient"><span>To</span><span class="address">${email}</span><button aria-label="Copy email address">Copy</button></div>
  <label>Subject<input type="text" maxlength="180" autocomplete="off"></label>
  <textarea aria-label="Message" placeholder="Write a message…"></textarea>
  <div class="handoff"><span>Finish sending in</span><a target="_blank" rel="noopener noreferrer">Gmail</a><a>Mail app</a></div>
 </div>`
 const subject=area.querySelector('input'),body=area.querySelector('textarea')
 const [gmail,mail]=area.querySelectorAll('a')
 function update(){
  const sub=encodeURIComponent(subject.value),msg=encodeURIComponent(body.value.replace(/\n/g,'\r\n'))
  gmail.href='https://mail.google.com/mail/?view=cm&fs=1&to='+email+'&su='+sub+'&body='+msg
  mail.href='mailto:'+email+'?subject='+sub+'&body='+msg
 }
 area.oninput=update
 update()
 const copy=area.querySelector('button')
 copy.onclick=async()=>{
  try{await navigator.clipboard.writeText(email);copy.textContent='Copied'}
  catch{const selection=getSelection();selection.selectAllChildren(area.querySelector('.address'));copy.textContent='Selected'}
  setTimeout(()=>copy.textContent='Copy',1800)
 }
 if(innerWidth>700)subject.focus({preventScroll:true})
}
