(()=>{
 const box=document.querySelector('.bubbles')
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 const items=[...box.children].map(el=>{
  const label=el.firstChild
  if(label.nodeType===3){
   const span=document.createElement('span')
   label.replaceWith(span);span.append(label)
  }
  return {el}
 })
 let w,h,r,frame,remaining=0,visible=false,last=0,drag=null,g
 const clamp=(v,n)=>Math.max(-n,Math.min(n,v))
 function draw(){
  for(const b of items){
   const angle=b.l?Math.atan(Math.tan(b.angle)):b.angle
   b.el.style.transform='translate('+ (b.x-b.width/2)+'px,'+(b.y-r)+'px) rotate('+angle+'rad)'
  }
 }
 function resize(){
  w=box.clientWidth;h=box.clientHeight
  r=parseFloat(getComputedStyle(items[0].el).height)/2
  if(!w||!r)return
  g=h*.00024
  let x=0,y=0,row=[]
  function distribute(){
   const gap=(w-x)/(row.length+1)
   row.forEach((b,i)=>b.x+=gap*(i+1))
   row=[];x=0;y+=3.15*r
  }
  for(const b of items){
   const label=b.el.querySelector('span')
   if(label){
    label.style.marginInline='0'
    const ratio=Math.min(1,6.15*r/label.offsetWidth*(label.textContent.length/16))
    label.style.transform='scaleX('+ratio+')'
    label.style.marginInline=(ratio-1)*label.offsetWidth/2+'px'
   }
   b.width=b.el.offsetWidth
   if(x+b.width>w)distribute()
   b.l=Math.max(0,b.width/2-r)
   b.angle=+b.el.dataset.angle*Math.PI/180
   b.x=x+b.width/2;b.y=y+r+Math.abs(Math.sin(b.angle))*b.l
   b.vx=b.angle*r*.14;b.vy=b.spin=0
   b.mass=r/(r+b.l*.55)
   b.inertia=b.mass/(r*r*.6+b.l*b.l*.45)
   row.push(b);x+=b.width
  }
  distribute()
  if(reduced.matches)for(let i=0;i<600;i++)step()
  box.classList.add('ready')
  draw();wake()
 }
 // Contact impulses at the rounded ends also turn the longer pills.
 function contact(a,b,x,y,nx,ny,depth){
  const ma=drag?.b===a?0:a.mass,mb=b&&drag?.b!==b?b.mass:0
  if(!ma&&!mb)return
  const ax=x-a.x,ay=y-a.y,bx=b?x-b.x:0,by=b?y-b.y:0
  const ia=ma?a.inertia:0,ib=mb?b.inertia:0
  const shift=depth*.76/(ma+mb)
  a.x+=nx*shift*ma;a.y+=ny*shift*ma
  if(b){b.x-=nx*shift*mb;b.y-=ny*shift*mb}
  function push(u,v,limit){
   const ta=ax*v-ay*u,tb=bx*v-by*u
   const speed=(a.vx-(b?.vx||0))*u+(a.vy-(b?.vy||0))*v+a.spin*ta-(b?.spin||0)*tb
   let j=-speed/(ma+mb+ta*ta*ia+tb*tb*ib)
   if(limit==null)j=Math.max(0,j)*(speed<-g*6?(b?1.64:1.69):1)
   else j=clamp(j,limit)
   a.vx+=u*j*ma;a.vy+=v*j*ma;a.spin+=ta*j*ia
   if(b){b.vx-=u*j*mb;b.vy-=v*j*mb;b.spin-=tb*j*ib}
   return j
  }
  const impulse=push(nx,ny)
  if(impulse)push(-ny,nx,impulse*.28)
 }
 function ends(a,b){
  for(const sign of [-1,1]){
   const x=a.x+sign*a.l*a.c,y=a.y+sign*a.l*a.s
   const t=clamp((x-b.x)*b.c+(y-b.y)*b.s,b.l)
   const dx=x-b.x-t*b.c,dy=y-b.y-t*b.s,d=Math.hypot(dx,dy)
   if(d<2*r+1&&d>0)contact(a,b,x-dx/2,y-dy/2,dx/d,dy/d,2*r+1-d)
   if(!a.l)break
  }
 }
 function walls(a){
  for(const sign of [-1,1]){
   const x=a.x+sign*a.l*a.c,y=a.y+sign*a.l*a.s
   if(x<r)contact(a,null,0,y,1,0,r-x)
   if(x>w-r)contact(a,null,w,y,-1,0,x+r-w)
   if(y<r)contact(a,null,x,0,0,1,r-y)
   if(y>h-r)contact(a,null,x,h,0,-1,y+r-h)
  }
 }
 function step(){
  for(const a of items){
   if(a!==drag?.b){
    a.vx*=.997;a.vy=a.vy*.998+g
    a.x+=a.vx;a.y+=a.vy
    a.spin=clamp(a.spin*.985,.09);a.angle+=a.spin
    if(a.y+r+Math.abs(Math.sin(a.angle))*a.l>h-1){a.vx*=.97;a.spin*=.94}
   }
   a.c=Math.cos(a.angle);a.s=Math.sin(a.angle)
  }
  for(let k=0;k<8;k++){
   for(let i=0;i<items.length;i++)for(let j=i+1;j<items.length;j++){
    const a=items[i],b=items[j]
    if(Math.abs(a.x-b.x)>a.l+b.l+2*r+1||Math.abs(a.y-b.y)>Math.abs(a.s)*a.l+Math.abs(b.s)*b.l+2*r+1)continue
    ends(a,b);ends(b,a)
   }
   items.forEach(walls)
  }
 }
 function animate(now){
  frame=0
  if(!visible)return
  const ticks=Math.min(8,Math.floor((now-last)*.12))
  if(ticks>0){
   last=ticks===8?now:last+ticks/.12
   for(let i=0;i<ticks;i++)step()
   draw();remaining-=ticks
  }
  if(remaining>0||drag)frame=requestAnimationFrame(animate)
 }
 function wake(){
  remaining=650
  if(!frame&&visible){last=performance.now();frame=requestAnimationFrame(animate)}
 }
 for(const b of items){
  const el=b.el
  el.onpointerdown=e=>{
   if(drag||e.button!==0)return
   el.setPointerCapture(e.pointerId)
   drag={b,id:e.pointerId,x:e.clientX-b.x,y:e.clientY-b.y,t:e.timeStamp,moved:false}
   b.vx=b.vy=b.spin=0;wake()
  }
  el.onpointermove=e=>{
   if(e.pointerId!==drag?.id)return
   const dx=e.clientX-drag.x-b.x,dy=e.clientY-drag.y-b.y
   const scale=8.33/Math.max(7,e.timeStamp-drag.t)
   b.vx=clamp(.32*b.vx+.68*dx*scale,r*.88)
   b.vy=clamp(.32*b.vy+.68*dy*scale,r*.88)
   const rx=r+Math.abs(Math.cos(b.angle))*b.l,ry=r+Math.abs(Math.sin(b.angle))*b.l
   b.x=Math.max(rx,Math.min(w-rx,b.x+dx));b.y=Math.max(ry,Math.min(h-ry,b.y+dy))
   drag.t=e.timeStamp;drag.moved ||= Math.hypot(dx,dy)>1
  }
  function launch(){
   b.vy=-Math.sqrt(g*h*1.35);b.vx=(b.x<w/2?1:-1)*w*.0028;b.spin=b.vx*.004;wake()
  }
  el.onlostpointercapture=e=>{
   if(e.pointerId!==drag?.id)return
   if(e.timeStamp-drag.t>85)b.vx=b.vy=0
   if(!drag.moved)launch()
   else b.spin=clamp((drag.x*b.vy-drag.y*b.vx)*b.inertia*.22,.05)
   drag=null;wake()
  }
  el.onclick=e=>{if(!e.detail)launch()}
 }
 new ResizeObserver(resize).observe(box)
 new IntersectionObserver(([entry])=>{
  visible=entry.isIntersecting&&entry.intersectionRatio>=.15
  if(visible)resize()
 },{threshold:.15}).observe(box)
})()
