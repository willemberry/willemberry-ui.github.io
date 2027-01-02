const $=s=>document.querySelector(s),body=document.body,screenEl=$('#screen'),panel=$('section')
const github='https://github.com/willemberry',site='https://willemberry.github.io/willemberry-ui.github.io/',atlas='https://willemberry.github.io/Atlas/',email='willemb@engineering.upenn.edu',linkedin='https://www.linkedin.com/in/willemberry/',wsj='https://www.wsj.com/opinion/what-will-2027-bring-students-make-their-predictions-0d952b81',thesis=site+'character-and-access.pdf'
const icons={
Work:['636b7d','151821','<g stroke="white" stroke-width="4" fill="none"><rect x="10" y="21" width="44" height="30" rx="6"/><path d="M23 20V16Q23 13 27 13H37Q41 13 41 16V20M10 33Q32 42 54 33M32 32V42"/></g>'],
Projects:['65dcff','0955f8','<path d="M20 21L9 32 20 43M44 21L55 32 44 43M37 15L27 49" stroke="white" fill="none" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>'],
Writing:['ffab54','ff5021','<path d="M15 11Q25 10 32 16Q41 10 53 11V49Q42 47 32 53Q23 47 11 49V11Z"/><path stroke="#ff773b" stroke-width="2" d="M32 15V54"/>'],
Travel:['f8f4db','e6e9ee','<path fill="#6fd278" d="M0 0H34L0 38Z"/><path fill="#5fcfff" d="M42 0H64V64H54L47 26Z"/><path stroke="white" stroke-width="10" fill="none" d="M0 40L41 0M6 0L64 51M0 52L64 28"/><path stroke="#ffbc4e" stroke-width="6" d="M6 0L64 51"/><circle cx="30" cy="39" r="20"/><circle cx="30" cy="39" r="17" fill="#1685ff"/><path d="M30 25L40 50 30 45 20 50Z"/>'],
Notes:['ffffff','f5f4f0','<path fill="#ffd041" d="M0 0H64V18H0Z"/><path stroke="#d1d0cc" stroke-width="1.25" d="M0 30H64M0 41H64M0 52H64"/><path stroke="#bbb" stroke-dasharray="2 2" d="M0 21H64"/>'],
Photos:['ffffff','f7f7fa',photoFlower],
GitHub:['34343b','09090a','<path d="M32 8C5 8 -1 46 24 55V49Q14 51 13 42Q16 41 18 45Q20 47 24 46L26 42Q12 41 14 27L17 22Q16 18 17 14Q21 14 26 17Q32 15 38 17Q44 14 47 14Q48 18 47 22Q52 27 50 34Q48 41 38 42Q41 45 40 55C65 46 59 8 32 8"/>',github],
LinkedIn:['209de5','0060ac','<circle cx="15" cy="16" r="5"/><path d="M11 24H20V53H11ZM26 24H35V28Q39 21 47 24Q54 26 54 36V53H45V36Q45 31 41 31Q35 31 35 38V53H26Z"/>',linkedin],
Messages:messagesIcon,
Mail:['0565eb','59cbff','<rect x="7" y="15" width="50" height="35" rx="5"/><path d="M6 18L29 36Q32 38 35 36L58 18M7 48L24 32M57 48L40 32" stroke="#328fea" stroke-width="2" fill="none"/>','mailto:'+email],
Safari:['ffffff','f4f4f4','<circle cx="32" cy="32" r="27" fill="#139eff"/><circle cx="32" cy="32" r="23" stroke="white" stroke-width="5" stroke-dasharray="1 2" fill="none"/><path d="M11 53L28 28 36 36Z"/><path fill="#ff322d" d="M53 11L28 28 36 36Z"/>',site]}
Object.entries(icons).forEach(([name,[a,b,art,url]],i)=>{
const el=document.createElement(url?'a':'button')
el.className='tile';el.title=name;el.setAttribute('aria-label',name)
if(url){el.href=url;if(name!='Mail'){el.target='_blank';el.rel='noopener'}}else el.dataset.page=name
el.innerHTML='<svg aria-hidden="true" viewBox="0 0 64 64" fill="white"><defs><linearGradient id="g'+i+'" x2="0" y2="1"><stop stop-color="#'+a+'"/><stop offset="1" stop-color="#'+b+'"/></linearGradient></defs><rect width="64" height="64" fill="url(#g'+i+')"/>'+art+'</svg>'+(url?'':name)
$(url?'nav':'#grid').append(el)
})
function time(zone){return new Date().toLocaleTimeString('en-US',{hour:'numeric',minute:'2-digit',timeZone:zone})}
function tick(){$('time').textContent=time().split(' ')[0];document.querySelectorAll('[data-zone]').forEach(el=>el.textContent=time(el.dataset.zone))}
tick();setInterval(tick,10000)
const link=(title,url)=>'<a href="'+url+'" target="_blank" rel="noopener">'+title+'</a>',row=(page,title=page)=>'<button class="row" data-page="'+page+'">'+title+'</button>',card=(meta,title,copy='',buttons='')=>'<aside><small>'+meta+'</small><h2>'+title+'</h2>'+(copy?'<p>'+copy+'</p>':'')+buttons+'</aside>'
const about=card('About me','Willem Berry','I graduated from UC Berkeley in two and a half years with two degrees. I build software for private markets and write about the people who work in them.','<p>I spent two summers in investment banking, first in London and then in New York. In January 2027, I’m starting a master’s in computer science at Penn.</p>')+'<aside>'+link(email,'mailto:'+email)+link('LinkedIn',linkedin)+link('GitHub',github)+link('Personal website',site)+'</aside>'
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
 About:['About Me','<p>Hi, I’m Willem. Berkeley is home base these days.</p><p>I was born in Manhattan and grew up between the Jersey Shore and Silicon Valley. I’ve also spent a summer living in London and stayed with a host family in São Paulo, Brazil.</p><p>I graduated from UC Berkeley in two and a half years with two degrees. I’m starting a master’s in computer science at Penn this January.</p><p>Last summer I lived in New York and worked in investment banking. I’ll be back there this summer. Between now and then, I’m backpacking with a friend.</p><aside>'+link(email,'mailto:'+email)+link('LinkedIn',linkedin)+link('GitHub',github)+'</aside>'],
 Building:['What I Work On','<p>I build software for private markets. The question behind MandateOS is pretty simple. If you’re raising a fund, who should you call first?</p><p>EdgarDB came out of a different frustration. I wanted to go from a number in a spreadsheet to the exact passage in a company’s filing where it came from.</p><p>Then I started planning a backpacking trip and somehow ended up writing a route planner, too.</p>'+row('Projects','Try the demos')+row('Work','Work experience')],
 Fun:['Things I Do for Fun','<p>I run. Once, in Pamplona, I ran with the bulls.</p><p>My dad did it in 2002. I was nineteen when I ran in July 2025, twenty-three years after he did. I’d been living in London that summer, which made a weekend in Spain sound a lot simpler than it turned out to be.</p><p>I also read. A few books on my shelf:</p><ul><li><em>The Sun Also Rises</em> and <em>The Snows of Kilimanjaro</em> by Ernest Hemingway</li><li><em>Liar’s Poker</em> and <em>Moneyball</em> by Michael Lewis</li><li><em>The Great Gatsby</em> by F. Scott Fitzgerald</li></ul><p>Next up, I’m taking a backpack and a laptop on the road with a friend.</p>'+row('Backpacking','Backpacking with a friend')],
 Backpacking:['Backpacking with a Friend','<p>My friend and I are starting classes at Penn together. We’re also about to spend a semester living out of backpacks.</p><p>The plan takes us through Europe, East Africa, Southeast Asia and Central Asia. Somewhere in there we’ll try to climb Kilimanjaro.</p><p>I’ve spent a lot of time figuring out how to get from one place to the next. The one thing I still can’t quite work out is what two people are going to talk about for three months straight.</p><p>I’m looking forward to finding out.</p>'+row('Travel','Where I’ve been')],
 Research:['Project Notebook',notes]
}
const noteList=Object.entries(notebook).map(([key,[title,html]])=>{
 const first=html.match(/<p>(.*?)<\/p>/)[1]
 return '<button class="noteItem" data-page="'+key+'"><b>'+title+'</b><span><span>'+first+'</span></span></button>'
}).join('')
const pages={Messages:'Willem Berry iPhone '+contactNumber,Photos:'Library Friends Travel Childhood',Work:work,Projects:projects,Writing:writing,Travel:maps,Notes:noteList,...Object.fromEntries(Object.entries(notebook).map(([k,v])=>[k,v[1]])),EdgarDB:edgar,Clocks:'<aside>'+[['Berkeley','America/Los_Angeles'],['New York','America/New_York'],['London','Europe/London'],['Paris','Europe/Paris'],['Moshi','Africa/Dar_es_Salaam']].map(([n,z])=>'<p>'+n+'<strong data-zone="'+z+'"></strong></p>').join('')+'</aside>',Search:'<input type="search" placeholder="Search Willem’s phone" aria-label="Search"><aside id="matches"></aside>'}
function search(q=''){let names=Object.keys(pages).filter(n=>n!=='Search'&&(n+' '+(notebook[n]?.[0]||'')+' '+(n==='Travel'?places.flat().join(' '):String(pages[n]).replace(/<[^>]+>/g,' '))).toLowerCase().includes(q.toLowerCase().trim()));$('#matches').innerHTML=['List',...names].filter(n=>n!=='List'||'list view'.includes(q.toLowerCase())).map(n=>row(n,n==='List'?'List view':notebook[n]?.[0]||n)).join('')||'No matches'}
let current,previous,demoParent="Projects"
function safeHash(){try{return decodeURI(location.hash.slice(1))}catch{return ''}}
let photoKey=null
function render(){
 photoKey=null
 panel.classList.remove('gallery','viewPhoto')
 screenEl.classList.remove('darkPhoto')
let name=(safeHash()==='Maps'?'Travel':safeHash()),list=name==='List',open=list||Object.hasOwn(pages,name)
current=open?name:'';body.classList.toggle('open',open);body.classList.toggle('list',list);$('#mode span').textContent=list?'Phone view':'List view';panel.hidden=!open;$('#home').inert=open;$('#island').inert=open
const reading=Object.hasOwn(notebook,name)
const title=reading?notebook[name][0]:name==='Clocks'?'World clocks':name
panel.classList.toggle('noteIndex',name==='Notes')
panel.classList.toggle('noteDetail',reading)
screenEl.classList.toggle('inNotes',reading||name==='Notes')
document.title='Willem Berry · '+(title||'Home')
if(!open){panel.innerHTML='';previous?.focus({preventScroll:true});return}
const content=list?['About','Projects','Writing','Work','Education'].map(n=>'<h1>'+(n==='About'?'Willem Berry':n)+'</h1>'+(n==='Education'?education:n==='About'?about.replace('<h2>Willem Berry</h2>',''):pages[n])).join(''):'<h1>'+title+'</h1>'+(typeof pages[name]==='function'?pages[name]():pages[name])
panel.innerHTML='<div class="top">'+(reading?'<button data-page="Notes">Notes</button>':name==="EdgarDB"?'<button data-page="'+demoParent+'">'+demoParent+'</button>':'<button data-page="">Home</button>')+rowTop()+'</div><article tabindex="-1">'+content+'</article>'
function rowTop(){return name==='Search'||name==='Notes'||reading?'':'<button data-page="Search">Search</button>'}
if(name==='Messages')mountMessages(panel.querySelector('article'))
if(name==='Photos')phonePhotos()
if(name==='Search'){search();$('input').oninput=e=>search(e.target.value);$('input').focus()}else if(list){window.scrollTo(0,0);$('#mode').focus()}else $(name==='Notes'||reading?'article':'.top button').focus({preventScroll:true})
if(name==="EdgarDB")initEdgar()
if(name==="Travel")initMap()
tick()
}
function go(n){if(n===current)return;location.hash=n||'home'}
$('#mode').onclick=()=>go(current==='List'?'':'List')
$('#bar').onclick=()=>go('');$('#find').dataset.page='Search';$('#island').dataset.page='Clocks'
document.addEventListener('click',e=>{
let el=e.target.closest('[data-page]')
if(el){if(el.dataset.page==='EdgarDB')demoParent=current==='List'?'List':'Projects';if(!current){previous=el;panel.style.setProperty('--origin',(el.offsetLeft+el.offsetWidth/2)+'px '+(el.offsetTop+el.offsetHeight/2+el.parentElement.offsetTop)+'px')}go(el.dataset.page)}
})
document.onkeydown=e=>{if(photoKey?.(e))return;if(e.key==='Escape')go(Object.hasOwn(notebook,current)?'Notes':current==='EdgarDB'?demoParent:'');if(e.key==='/'&&!e.target.matches('input,textarea')&&current!=='Search'&&current!=='List'){e.preventDefault();go('Search')}}
let touch
screenEl.addEventListener('touchstart',e=>{touch=e.touches[0].clientY},{passive:true})
screenEl.addEventListener('touchend',e=>{let dy=e.changedTouches[0].clientY-touch;if(current==='List'||current==='Photos')return;if(!current&&dy>70)go('Search');if(current&&dy< -45&&touch>screenEl.getBoundingClientRect().bottom-52)go('')})
window.onhashchange=render;render()
function hello(){
if(current==='List'||$('#hello'))return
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

function phonePhotos(){
 panel.classList.add('gallery')
 panel.innerHTML=`<div class="top"><button data-page="">Home</button><button id="lookup">Search</button></div>
 <div class="collection"><h1>Photos</h1><input type="search" placeholder="Search photos" aria-label="Search photos" hidden>
 <div class="filters">${['Library','Friends','Travel','Childhood'].map((name,i)=>'<button data-filter="'+i+'">'+name+'</button>').join('')}</div>
 <div class="mosaic"></div><div class="total" aria-live="polite"></div></div>
 <div class="viewer" hidden></div>`
 const library=$('.collection'),grid=$('.mosaic'),viewer=$('.viewer'),input=library.querySelector('input'),lookup=$('#lookup')
 const data=portfolioPhotos,filters=[...panel.querySelectorAll('[data-filter]')]
 let active=0,items=[],pos=-1
 const src=(i,small=false)=>'photos/'+(small?'t':'')+data[i][0]+'.webp'
 const tile=i=>'<button data-pic="'+i+'"><img draggable="false" src="'+src(i,true)+'" alt="'+data[i][2]+'" style="object-position:'+({9305:'50% 85%',1935:'5% 50%',7675:'50% 10%',2053:'50% 85%',7141:'50% 80%'}[data[i][0]]||'center')+'"></button>'
 function filter(){
  const query=input.value.toLowerCase().trim()
  items=data.map((_,i)=>i).filter(i=>(!active||data[i][3].includes(filters[active].textContent))&&data[i].slice(1).join(' ').toLowerCase().includes(query))
  filters.forEach((b,i)=>b.setAttribute('aria-pressed',i===active))
  grid.classList.toggle('hero',items.length===data.length)
  grid.innerHTML=items.map(tile).join('')
  $('.total').textContent=items.length?items.length+' Photo'+(items.length===1?'':'s'):'No photos found'
  library.scrollTop=0
 }
 function show(n){
  if(n<0||n>=items.length)return
  input.blur();pos=n
  const i=items[n]
  panel.classList.add('viewPhoto');screenEl.classList.add('darkPhoto');viewer.hidden=false
  viewer.innerHTML=`<div class="viewerTop"><button aria-label="Back to photos" data-back>‹</button><div>${data[i][1]}<small>${n+1} of ${items.length}</small></div></div>
  <div class="imageFrame"><img alt="${data[i][2]}" src="${src(i)}"></div>
  <div class="reel"><button data-move="-1" aria-label="Previous photo" ${n===0?'disabled':''}>‹</button><div>${items.map(tile).join('')}</div><button data-move="1" aria-label="Next photo" ${n===items.length-1?'disabled':''}>›</button></div>`
  const film=$('.reel div'),chosen=film.children[n];chosen.setAttribute('aria-current','true')
  film.scrollLeft=chosen.offsetLeft-(film.clientWidth-chosen.offsetWidth)/2
  for(const k of [n-1,n+1])if(items[k]!=null)new Image().src=src(items[k])
 }
 function back(){
  const button=grid.children[pos]
  pos=-1;viewer.hidden=true;viewer.replaceChildren()
  screenEl.classList.remove('darkPhoto');panel.classList.remove('viewPhoto')
  button?.focus({preventScroll:true})
 }
 lookup.onclick=()=>{input.hidden=!input.hidden;lookup.textContent=input.hidden?'Search':'Done';input.value='';filter();if(!input.hidden)input.focus()}
 input.oninput=filter
 const select=e=>{
  const d=e.target.closest('button')?.dataset;if(!d)return
  if('filter' in d){active=+d.filter;filter()}
  if('pic' in d)show(items.indexOf(+d.pic))
  if('move' in d)show(pos+Number(d.move))
  if('back' in d)back()
 }
 library.onclick=viewer.onclick=select
 let start
 viewer.ontouchstart=e=>{start=e.touches.length===1&&e.target.closest('.imageFrame')?e.touches[0]:null}
 viewer.ontouchend=e=>{
  if(!start)return
  const dx=e.changedTouches[0].clientX-start.clientX,dy=e.changedTouches[0].clientY-start.clientY
  start=null
  if(Math.abs(dx)>38&&Math.abs(dx)>Math.abs(dy))show(pos+(dx<0?1:-1))
  else if(dy>70)back()
 }
 photoKey=e=>{
  if(pos<0)return false
  if(e.key==='Escape')back()
  else if(e.key==='ArrowLeft'||e.key==='ArrowRight')show(pos+(e.key==='ArrowLeft'?-1:1))
  else return false
  return true
 }
 filter()
}
