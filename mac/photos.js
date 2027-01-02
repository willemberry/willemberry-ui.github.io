const photoFlower=['ffab00','ffd200','79cd26','00b7aa','0086fa','8754da','fc2464','ff6016'].map((c,i)=>
 '<rect x="24" y="4" width="16" height="27" rx="8" fill="#'+c+'" opacity=".82" transform="rotate('+45*i+' 32 32)"/>').join('')
const portfolioPhotos=[
 [6263,'UC Berkeley · Class of 2026','Graduation with friends at Berkeley','Friends'],
 [9305,'San Francisco Bay','Friends at sunset by the Golden Gate Bridge','Friends'],
 [2881,'On the water','Two friends on the bow of a boat','Friends'],
 [4953,'Dinner above the city','Dinner overlooking the skyline','Friends'],
 [1533,'New Year’s Eve','Fireworks over the harbor bridge','Travel'],
 [7141,'After dark','A DJ making a heart under pink lights','Travel'],
 [6874,'Amsterdam','Bicycles beside a tree-lined canal','Travel'],
 [8111,'Rome','At the Colosseum with friends','Travel Friends'],
 [7675,'Pamplona · San Fermín','Friends after the running of the bulls','Travel Friends'],
 [7639,'Pamplona','The crowd in the bullring','Travel'],
 [8550,'Paris','The Eiffel Tower lit up at night','Travel'],
 [7716,'On the hill','A statue above stone walls','Travel'],
 [1622,'Along the river','Trees reflected in the river','Travel'],
 [2019,'By the sea','Palm trees by the pool','Travel'],
 [3673,'Corner store','A storefront and a crosswalk on a hill','Travel'],
 ['0023','Raider Nation','Game day with Raiders fans','Childhood'],
 [1935,'Cooperstown','Baseball at Cooperstown Dreams Park','Childhood'],
 [2053,'Niagara Falls','A red poncho under the rainbow','Childhood Travel'],
 [7257,'At the kitchen table','At a laptop with a bowl of oranges','Childhood']]
function mountPhotos(w){
 if(innerWidth>700){w.style.left=Math.max(0,(desk.clientWidth-w.offsetWidth)/2)+"px";w.style.top=Math.max(0,(desk.clientHeight-w.offsetHeight)/2)+"px"}
 const data=portfolioPhotos
 const root=w.querySelector('.inside'),bar=w.querySelector('.title'),title=bar.querySelector('b'),searchBtn=bar.lastElementChild
 delete searchBtn.dataset.action
 const albums=['Library','Friends','Travel','Childhood']
 const icon=d=>'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="'+d+'"/></svg>'
 const url=(i,t='')=>'photos/'+t+data[i][0]+'.webp'
 let album=0,index=-1,list=[],scroll=0
 root.innerHTML='<div class="photoRail">'+albums.map((a,i)=>(i===1?'<small>My Albums</small>':'')+'<button data-album="'+i+'">'+(i===0?icon('M3 3h18v18H3zM3 16l6-6 5 5 3-3 4 4M16 7h.1'):'<img src="'+url(data.findIndex(item=>item[3].includes(a)),'t')+'" alt="">')+a+'</button>').join('')+'</div><div class="photoPage"><div class="photoHead"><strong></strong><input hidden type="search" aria-label="Search photos" placeholder="Search photos"></div><div class="photoGrid"></div></div><div class="photoView" hidden></div>'
 const q=s=>root.querySelector(s),page=q('.photoPage'),grid=q('.photoGrid'),view=q('.photoView'),input=q('input')
 const thumb=i=>'<button data-photo="'+i+'"><img draggable="false" src="'+url(i,'t')+'" alt="'+data[i][2]+'" style="object-position:'+({9305:'50% 82%',1935:'10% 50%',7675:'50% 10%',2053:'50% 70%'}[data[i][0]]||'center')+'">'+'</button>'
 function library(){
  index=-1;view.hidden=true;view.replaceChildren();root.classList.remove('viewing');title.textContent='Photos'
  root.querySelectorAll('[data-album]').forEach((el,i)=>el.setAttribute('aria-pressed',album===i))
  list=data.map((_,i)=>i).filter(i=>(!album||data[i][3].includes(albums[album]))&&data[i].slice(1).join(' ').toLowerCase().includes(input.value.trim().toLowerCase()))
  q('strong').textContent=albums[album]
  grid.classList.toggle('complete',list.length===data.length)
  grid.innerHTML=list.map(thumb).join('')+'<div class="photoCount">'+(list.length?list.length+' Photo'+(list.length===1?'':'s'):'No photos found')+'</div>'
  page.scrollTop=scroll
 }
 function show(i){
  if(i===undefined)return
  if(index===-1)scroll=page.scrollTop
  index=i;const pos=list.indexOf(i)
  root.classList.add('viewing');view.hidden=false
  title.textContent=data[i][1]
  view.innerHTML='<div class="photoStage"><img src="'+url(i)+'" alt="'+data[i][2]+'"><button aria-label="Previous photo" data-step="-1" '+(!pos?'disabled':'')+'>'+icon('M15 4l-8 8 8 8')+'</button><button aria-label="Next photo" data-step="1" '+(pos===list.length-1?'disabled':'')+'>'+icon('M9 4l8 8-8 8')+'</button></div><div class="photoStrip"><button aria-label="Back to library" data-back>'+icon('M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z')+'</button><div>'+list.map(thumb).join('')+'</div><span class="position">'+(pos+1)+' of '+list.length+'</span></div>'
  const current=view.querySelector('[data-photo="'+i+'"]')
  current.setAttribute('aria-current','true')
  current.parentNode.scrollLeft=current.offsetLeft-current.parentNode.clientWidth/2+20
 }
 const step=d=>show(list[list.indexOf(index)+d])
 root.onclick=e=>{
  const b=e.target.closest('button');if(!b)return
  const d=b.dataset
  if('album'in d){album=+d.album;input.value='';scroll=0;library()}
  if('photo'in d)show(+d.photo)
  if('back'in d)library()
  if('step'in d)step(+d.step)

 }
 input.oninput=()=>{scroll=0;library()}
 searchBtn.onclick=()=>{if(index!==-1){library();input.hidden=true}input.hidden=!input.hidden;if(input.hidden){input.value='';library()}else input.focus()}
 w.photosKey=e=>{
  if(index===-1){if(e.key==='Escape'&&!input.hidden){searchBtn.click();return true}return false}
  if(e.key==='Escape')library()
  else if(e.key==='ArrowLeft'||e.key==='ArrowRight')step(e.key==='ArrowLeft'?-1:1)
  else return false
  e.preventDefault();return true
 }
 let start
 view.ontouchstart=e=>{start=e.target.closest('.photoStage')?e.touches[0].clientX:null}
 view.ontouchend=e=>{if(start!=null&&Math.abs(start-e.changedTouches[0].clientX)>45)step(start>e.changedTouches[0].clientX?1:-1)}
 library()
}
