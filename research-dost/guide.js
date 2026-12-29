const guideClip=document.getElementById('portrait')
const guideButton=document.getElementById('talk')
let speaking=false,guideRoute=0
function rest(){
 speaking=false
 guideButton.textContent=guideRoute?'▶  Guide me':'▶  Meet Research Dost'
 guideButton.setAttribute('aria-pressed','false')
 guideClip.muted=true
 guideClip.loop=true
 if(!guideClip.src.endsWith('/host/idle.mp4?v=7'))guideClip.src='host/idle.mp4?v=7'
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)guideClip.play().catch(()=>{})
 else guideClip.pause()
}
function guideFor(route){
 guideRoute=route
 guideClip.onended=rest
 rest()
 guideButton.onclick=()=>{
  if(speaking){rest();return}
  stopMedia()
  speaking=true
  guideButton.textContent='■  Stop guide'
  guideButton.setAttribute('aria-pressed','true')
  guideClip.loop=false
  guideClip.src='host/'+route+'.mp4?v=7'
  guideClip.muted=false
  guideClip.play().catch(()=>{if(speaking)rest()})
 }
}
const legal=document.getElementById('legal')
document.getElementById('disclaimerButton').onclick=()=>{
 stopMedia()
 if(speaking)rest()
 legal.showModal()
 legal.scrollTop=0
}
document.getElementById('closeLegal').onclick=()=>legal.close()
document.addEventListener('play',e=>{if(e.target!==guideClip&&speaking)rest()},true)
