const regions={
Europe:[13,49,5,'040 AT Austria|056 BE Belgium|191 HR Croatia|203 CZ Czechia|250 FR France|276 DE Germany|300 GR Greece|372 IE Ireland|380 IT Italy|442 LU Luxembourg|470 MT Malta|492 MC Monaco|528 NL Netherlands|620 PT Portugal|724 ES Spain|752 SE Sweden|756 CH Switzerland|826 GB United_Kingdom|336 VA Vatican_City'],
'North America':[-96,44,1.85,'044 BS Bahamas|084 BZ Belize|124 CA Canada|188 CR Costa_Rica|214 DO Dominican_Republic|320 GT Guatemala|484 MX Mexico|591 PA Panama|630 PR Puerto_Rico|840 US United_States'],
Asia:[107,22,3.2,'392 JP Japan|458 MY Malaysia|462 MV Maldives|408 KP North_Korea|702 SG Singapore|410 KR South_Korea'],
Oceania:[162,-26,3.25,'036 AU Australia|242 FJ Fiji|258 PF French_Polynesia|554 NZ New_Zealand'],
'South America':[-61,-26,2.5,'032 AR Argentina|076 BR Brazil|152 CL Chile']
}
const places=Object.entries(regions).flatMap(([region,v])=>v[3].split('|').map(x=>{let [id,code,name]=x.split(' ');return [name.replaceAll('_',' '),id,code,region,id==='826'?'England Scotland UK':'']}))
const points={'040':[14,47.6],'056':[4.6,50.6],191:[16,45],203:[15.4,49.8],250:[2,46.6],276:[10.3,51],300:[22.2,39.3],372:[-8,53.3],380:[12,43],442:[6.1,49.8],470:[14.43,35.9],492:[7.42,43.74],528:[5.5,52.2],620:[-8,39.5],724:[-3.5,40.2],752:[15,61],756:[8,46.8],826:[-3,54],336:[12.453,41.903],'044':[-77.35,25.05],'084':[-88.7,17],124:[-105,58],188:[-84,9.9],214:[-70.6,19],320:[-90.3,15.4],484:[-102,23],591:[-80,8.6],630:[-66.45,18.2],840:[-98,39],392:[138,36],458:[102,4],462:[73.5,4.17],408:[126.5,40],702:[103.82,1.35],410:[127.7,36],'036':[134,-25],242:[178,-17.8],258:[-149.43,-17.65],554:[173,-41],'032':[-64,-36],'076':[-52,-12],152:[-71,-33]}
const territory=id=>['630','258'].includes(id)
const flag=code=>String.fromCodePoint(...[...code].map(c=>127397+c.charCodeAt(0)))
const visited=new Map(places.map(p=>[p[1],p]))
const smallIds='442 470 492 336 044 084 630 462 702 242 258'.split(' ')
function maps(){
return '<div class="stats">40 countries · 2 territories · 5 continents</div><div class="planet"><canvas id="orb" width="900" height="900" aria-label="Travel globe. Drag to rotate, or choose a destination below."></canvas><div class="tools"><button aria-label="Zoom in" data-zoom="1.6">+</button><button aria-label="Zoom out" data-zoom=".625">−</button></div><button id="reset">World</button></div><div id="caption" aria-live="polite"></div><div class="regions">'+['All',...Object.keys(regions)].map(r=>'<button data-region="'+r+'">'+r+'</button>').join('')+'</div><div id="countries"></div><small>Natural Earth · World Atlas</small>'
}
let datasets
function initMap(){
const svg=$('#orb'),cap=$('#caption'),list=$('#countries'),ctx=svg.getContext('2d')
const projection=Geo.geoOrthographic().translate([450,450]).clipExtent([[0,0],[900,900]]).precision(.55)
const path=Geo.geoPath(projection,ctx),grid=Geo.geoGraticule10()
datasets??=[geo110,geo50].map(a=>Geo.feature(a,a.objects.countries).features)
let region='All',chosen='',x=-36,y=31,z=1,cam=[x,y,z],frame=0
function draw([lon,lat,scale],moving=false){
 const radius=387*scale,mid=[lon,lat]
 projection.rotate([-lon,-lat]).scale(radius)
 ctx.clearRect(0,0,900,900)
 function disc(x,y,r,col){ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fillStyle=col;ctx.fill()}
 function gradient(a,b,c,d,e,f,...colors){let g=ctx.createRadialGradient(a,b,c,d,e,f);colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));return g}
 ctx.save()
 disc(450,450,radius,'#304c63')
 ctx.clip()
 ctx.beginPath();path(grid);ctx.strokeStyle='#ebf3f823';ctx.lineWidth=1;ctx.stroke()
 for(const f of datasets[moving?0:1]){
  ctx.beginPath();path(f)
  ctx.fillStyle=chosen&&chosen===f.id?'#d59a57':visited.has(f.id)?'#65b39d':'#e0e5e4'
  ctx.fill();ctx.strokeStyle='#24394680';ctx.lineWidth=1;ctx.stroke()
 }
 disc(450,450,radius,gradient(450-radius*.26,450-radius*.32,0,450,450,radius,'#ffffff10','#ffffff06','#1025380a','#0d233527','#071e314f'))
 for(const id of [...smallIds.filter(a=>a!==chosen),chosen]){
  if(!id||Geo.geoDistance(points[id],mid)>1.54)continue
  const [u,v]=projection(points[id])
  if(id===chosen){disc(u,v,16,'white');disc(u,v,11,'#aa582c')}
  else if(scale<8){disc(u,v,scale>1.5?7:4,'#edfaff');disc(u,v,scale>1.5?5:3,'#419c80')}
 }
 ctx.restore()
}
function view(){
 cancelAnimationFrame(frame)
 const start=performance.now(),[a,b,c]=cam,delta=((x-a)%360+540)%360-180
 function step(t){
  if(!svg.isConnected)return
  let p=matchMedia('(prefers-reduced-motion: reduce)').matches?1:Math.min(1,(t-start)/620)
  let k=p*p*(3-2*p)
  cam=[a+delta*k,b+(y-b)*k,c*Math.pow(z/c,k)]
  if(p===1)cam=[x,y,z]
  draw(cam,p<1)
  if(p<1)frame=requestAnimationFrame(step)
 }
 frame=requestAnimationFrame(step)
}
function show(){
 const p=visited.get(chosen)
 cap.textContent=p?flag(p[2])+' '+p[0]+(p[1]==='826'?' · England & Scotland':territory(p[1])?' · Territory':' · '+p[3]):region==='All'?'Drag to rotate · Tap a visited country':region+' · '+places.filter(a=>a[3]===region).length+' places'
 for(const b of document.querySelectorAll('[data-region]'))b.setAttribute('aria-pressed',b.dataset.region===region)
 list.innerHTML=Object.keys(regions).filter(r=>region==='All'||r===region).map(r=>'<h2>'+r+'</h2><aside>'+places.filter(p=>p[3]===r).map(([name,id,code])=>'<button data-country="'+id+'" aria-pressed="'+(id===chosen)+'"><span>'+flag(code)+'</span>'+name+(id==='826'?'<small>England & Scotland</small>':territory(id)?'<small>Territory</small>':'')+'</button>').join('')+'</aside>').join('')
 view()
}
function pick(id){
 chosen=id;region=visited.get(id)[3];[x,y]=points[id]
 z=({'124':1.85,'840':2.6,'036':3.8,'076':3.2,'032':3.3,'152':3.1,'484':6,'752':7,'392':7,'554':7,'458':9,'336':140,'492':115,'442':60,'470':70,'702':85,'462':24,'258':22,'242':25})[id]||15
 z=Math.max(1.4,Math.min(65,z*.65))
 show();svg.closest('article').scrollTop=0
}
function reset(r){chosen='';region=r;[x,y,z]=regions[r]||[-36,31,1];z=({Europe:2.45,Asia:1.42,Oceania:1.15,'North America':1.22,'South America':1.6})[r]||1;show()}
function zoom(k){z=Math.min(200,Math.max(1,z*k));view()}
svg.closest('article').onclick=e=>{
 const b=e.target.closest('button');if(!b)return
 const d=b.dataset
 if(d.country)pick(d.country)
 if(d.region){reset(d.region);svg.closest("article").scrollTop=0}
 if(d.zoom)zoom(+d.zoom)
 if(b.id==='reset')reset('All')
}
let start
svg.onpointerdown=e=>{
 cancelAnimationFrame(frame);[x,y,z]=cam
 start=[e.clientX,e.clientY,x,y];svg.setPointerCapture(e.pointerId)
}
svg.onpointermove=e=>{
 if(!start)return
 const k=145/z/svg.getBoundingClientRect().width
 x=(start[2]-(e.clientX-start[0])*k+540)%360-180
 y=Math.min(89,Math.max(-89,start[3]+(e.clientY-start[1])*k))
 cam=[x,y,z];cancelAnimationFrame(frame);frame=requestAnimationFrame(()=>draw(cam,true))
}
svg.onpointerup=e=>{
 if(!start)return
 const tap=Math.hypot(e.clientX-start[0],e.clientY-start[1])<6
 start=null;cancelAnimationFrame(frame);draw(cam)
 if(!tap)return
 const box=svg.getBoundingClientRect(),u=(e.clientX-box.left)*900/box.width,v=(e.clientY-box.top)*900/box.height
 if(Math.hypot(u-450,v-450)>387*z)return
 const pos=projection.invert([u,v])
 const f=datasets[1].find(f=>visited.has(f.id)&&Geo.geoContains(f,pos))
 if(f)return pick(f.id)
 const id=smallIds.filter(id=>Geo.geoDistance(points[id],[x,y])<1.54).map(id=>[id,projection(points[id])]).map(([id,[a,b]])=>[id,Math.hypot(a-u,b-v)]).sort((a,b)=>a[1]-b[1])[0]
 if(id&&id[1]<24)pick(id[0])
}
svg.onpointercancel=()=>{start=null;draw(cam)}
show()
}
