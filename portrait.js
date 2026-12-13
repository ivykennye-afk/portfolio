(()=>{
const root=document.querySelector('.face'), photo=root.querySelector('img'),canvas=root.querySelector('canvas')
// Small two-eye texture patch. Use the actual upper lashes, moving over
// the iris instead of compressing or repainting the pupil.
function makeBlink(photo){
 const patch=document.createElement('canvas')
 patch.width=160;patch.height=44
 const c=patch.getContext('2d',{willReadFrequently:true})
 c.drawImage(photo,-140,-225)
 const source=c.getImageData(0,0,160,44).data
 const frame=c.createImageData(160,44)
 const clamp=v=>Math.min(1,Math.max(0,v))
 const mix=(a,b,f)=>a+(b-a)*clamp(f)
 function sample(x,y){
  const k=(Math.floor(y)*160+x)*4
  return mix(source[k],source[k+640],y-Math.floor(y))
 }
 // The sclera is stationary. Remove the entire old iris, including its
 // antialiased edge, before placing the isolated ink on the clean area.
 const radii=[10,10,10,10,9.8,9.5,9.1,8.5,7.8,7.1,6.1,4.7,2.7]
 function pupil(x,y,left,gaze,ink){
  const row=y-17
  if(row<0||row>=radii.length)return ink
  const dx=x-(left?33:126)
  const d=Math.abs(dx)
  const outer=left?dx<0:dx>0
  const limit=(outer?[8,10,10,11,12,12,13,13,13,12,11,10,8]:
                     [9,11,12,13,14,14,14,14,13,13,12,10,8])[row]
  if(d>limit)return ink
  const r=radii[row]
  const clean=mix(251,ink,d-r-1.6)
  const offset=dx-3.35*gaze
  const alpha=clamp(r+.5-Math.abs(offset))
  if(!alpha)return clean
  const sx=(left?33:126)+Math.max(-r+1,Math.min(r-1,offset))
  const i=Math.floor(sx),k=(y*160+i)*4
  const texture=mix(source[k],source[k+4],sx-i)
  return mix(clean,texture,alpha)
 }
 return (amount,gx=0)=>{
  frame.data.set(source)
  for(let x=6;x<156;x++){
   const left=x<80
   const u=(x-(left?33:126))/(left?25:26)
   if(Math.abs(u)>=1)continue
   const a=1-u*u
   const top=23.8-10.1*a+(left?1:-1)*u
   const bottom=24.3+10*a
   const line=top+amount*a*17.35
   const low=bottom-amount*a*3.2
   for(let y=8;y<40;y++){
    const k=(160*y+x)*4
    let ink=pupil(x,y,left,gx,source[k])
    if(amount>0&&y<line+1.6){
     const dist=line-y
     const lash=sample(x,Math.max(0,top-dist))
     const grain=Math.sin(x*63.1+y*17.3)*43758.54
     const noise=grain-Math.floor(grain)
     const skin=249-32*u*u-21*clamp((top+5-y)/6)-(noise>.92?98:noise*10)
     const lid=mix(skin,lash,(3.4-dist)/2)
     ink=mix(ink,lid,Math.min((y-top+3.4)/2,(line+1.6-y)*2,amount*10*a))
    }else if(amount>0&&y>=low-1){
     ink=sample(x,y+(bottom-low)*clamp((40-y)/6))
    }
    frame.data[k]=frame.data[k+1]=frame.data[k+2]=ink
   }
  }
  c.putImageData(frame,0,0)
  return patch
 }
}
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
let visible=false,render,blinkPatch,frame=0,last=0,start=null,timer=0
let gx=0,tx=0
const enabled=()=>visible&&render&&!document.hidden&&!reduced.matches
function wake(){
 if(enabled()&&!frame)frame=requestAnimationFrame(animate)
}
function schedule(delay=7200+Math.random()*4800){
 clearTimeout(timer)
 timer=setTimeout(()=>{start=performance.now();wake()},delay)
}
function animate(now){
 frame=0
 if(!enabled())return
 const dt=Math.max(0,Math.min(40,now-last))
 const g=1-Math.exp(-dt/95)
 gx+=(tx-gx)*g
 if(Math.abs(gx-tx)<.002)gx=tx
 let blink=0
 if(start!==null){
  const t=Math.max(0,now-start)
  if(t>=370){start=null;schedule()}
  else blink=.5-.5*Math.cos(Math.PI*Math.min(1,t/135,(370-t)/205))
 }
 render(blink,gx)
 canvas.hidden=false
 if(gx!==tx||start!==null)wake()
}
function sync(){
 clearTimeout(timer);cancelAnimationFrame(frame);frame=0
 canvas.hidden=true;start=null;gx=tx=0
 if(enabled()){schedule(3500);wake()}
}
function reset(){tx=0;wake()}
window.addEventListener('pointermove',e=>{
 if(!enabled()||e.pointerType==='touch')return
 const r=root.getBoundingClientRect()
 const dx=e.clientX-r.left-r.width*.507
 tx=dx/Math.hypot(dx,r.width*.65)
 wake()
},{passive:true,capture:true})
document.documentElement.addEventListener('pointerleave',reset)
window.addEventListener('blur',reset)
window.addEventListener('scroll',reset,{passive:true})
document.addEventListener('visibilitychange',sync)
reduced.addEventListener('change',sync)
new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()}).observe(root)
photo.decode().then(()=>{
 canvas.width=433;canvas.height=557
 const c=canvas.getContext('2d')
 blinkPatch=makeBlink(photo)
 c.drawImage(photo,0,0)
 render=(blink,gaze)=>c.drawImage(blinkPatch(blink,gaze),140,225)
 sync()
}).catch(()=>{canvas.hidden=true})
})()
