const messagesIcon=['64f781','06ba36','<path d="M32 10C18 10 7 19 7 31c0 7 4 13 11 17-1 3-3 6-6 8 6 0 11-2 15-5 16 3 30-7 30-20C57 19 46 10 32 10Z"/>']
const contactNumber='(650) 544-3391'
function mountMessages(host){
 host.classList.add('textContact')
 host.innerHTML=`<div class="wbContact">
 <div class="wbInitials" aria-hidden="true">WB</div>
 <strong>Willem Berry</strong>
 <div class="wbNumber"><div><small>iPhone</small><a href="sms:+16505443391">${contactNumber}</a></div><button type="button" aria-live="polite">Copy</button></div>
 <textarea rows="3" maxlength="1000" aria-label="Text message" placeholder="Text message"></textarea>
 <a class="wbOpen" href="sms:+16505443391"><svg width="22" height="22" viewBox="0 0 64 64" fill="currentColor" aria-hidden="true">${messagesIcon[2]}</svg>Open Messages</a>
 </div>`
 const number=host.querySelector('.wbNumber a'),copy=host.querySelector('button'),draft=host.querySelector('textarea'),open=host.querySelector('.wbOpen')
 draft.oninput=()=>{
  const join=/iPhone|iPad|iPod/.test(navigator.userAgent)?'&':'?'
  open.href=number.href+(draft.value?join+'body='+encodeURIComponent(draft.value):'')
 }
 copy.onclick=async()=>{
  try{await navigator.clipboard.writeText(contactNumber);copy.textContent='Copied'}
  catch{const range=document.createRange();range.selectNodeContents(number);const selection=getSelection();selection.removeAllRanges();selection.addRange(range);copy.textContent='Selected'}
  setTimeout(()=>copy.textContent='Copy',2000)
 }
}
