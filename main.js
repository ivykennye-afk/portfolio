const compact=matchMedia('(max-width: 900px)')
const $=s=>document.querySelector(s)
for(const el of document.querySelectorAll('[data-fit]')){
 const widths=el.dataset.fit.split(',')
 const lines=el.innerHTML.split('<br>')
 el.innerHTML=lines.map((text,i)=>`<span style="display:inline-block;width:${widths[i]/20.48}vw;vertical-align:top;text-align:left"><span class="line" style="transform-origin:left">${text}</span></span>`).join("<br> ")
}
function fit(){if(compact.matches)return;for(const line of document.querySelectorAll('.line'))line.style.transform='scaleX('+line.parentNode.getBoundingClientRect().width/line.offsetWidth+')'}
fit();addEventListener('resize',fit)
const projects=[
['Подвески',[249,250,251,252,255],`<b>ИДЕЯ</b>о поясных подвесках я впервые узнала на лекции этнографа
Алёны Халухаевой. меня поразило, сколько смыслов заключалось
в одной детали костюма — от мастерства девушки и достатка
её семьи до пожелания многодетности в свадебном обряде.

<b>РАБОТА НАД МАТЕРИАЛОМ</b>основой публикации стала статья Алёны Халухаевой. на архивном
портрете показала, как носили подвески, а на двух сохранившихся
образцах — особенности орнамента и вышивки.

позже предложила редакции развить тему в формате интервью.
идею поддержали, и мы с Алёной договорились о съёмках.

<b>РЕЗУЛЬТАТ</b>23,6 тыс. просмотров
13,3 тыс. охват
1,1 тыс. лайков

<b>ОТКЛИК</b><b>Алёна Халухаева - этнограф</b>«Хочу выразить невероятный восторг страницей, которую вы
делаете. Это просто супер. Страницы с таким наполнением,
которая бы мягко направляла на просвещение населения,
действительно не хватало. Удачи вам в работе!»`],
['Кувшин',[308,'jug.webp'],`<b>ИДЕЯ</b>однажды наткнулась на публикацию историка Танзилы Дзауровой
о водоносных кувшинах. с удивлением узнала, что для их переноски
использовали специальную ленту и войлочную подушечку, а сам
кувшин был обязательной частью приданого ингушской невесты.

так родилась идея рассказать о тонкостях традиционного быта.

<b>РАБОТА НАД МАТЕРИАЛОМ</b>в поисках иллюстраций нашла архивную фотографию, на которой
хорошо видно, как подвязывали кувшин. красным контуром
выделила ленту, чтобы обратить внимание на способ крепления.

на обложке соединила книжную иллюстрацию кувшина
с этническими мотивами и печатными текстурами.

<b>РЕЗУЛЬТАТ</b>6,2 тыс. просмотров
3,6 тыс. охват
322 лайка`],
['Орнамент',[298,299,302,300,301],`<b>ИДЕЯ</b>в последнее время всё чаще замечаю ингушский орнамент
в повседневной жизни — от интерьеров заведений до подарочной
упаковки. захотелось разобраться, какие смыслы скрываются
за знакомыми узорами, и поделиться этим с читателями.

<b>РАБОТА НАД МАТЕРИАЛОМ</b>изучила книги, статьи и научные работы. сложнее всего было
отобрать самое интересное и уместить в пять карточек,
сохранив цельность повествования.

чтобы научить читателя «читать» орнамент, разобрала один
из истингов на отдельные образы. а сам узор вплела в оформление
карусели — на обложке он словно растворяется в бумаге.

<b>РЕЗУЛЬТАТ</b>8,8 тыс. просмотров
4,6 тыс. охват
679 лайков

<b>ОТКЛИК</b><b>Танзила Дзаурова — историк</b>«Очень красиво оформили, получаю эстетическое удовольствие
от просмотра вашей странички».`],
['Визит Джоли',['1.mp4',274,275,'4.mp4',277],`<b>ИДЕЯ</b>в соцсетях то и дело всплывают архивные кадры встречи
Анджелины Джоли с Муратом Зязиковым, давно ставшие
своеобразным мемом.

за шутками о встрече терялась сама причина визита актрисы.
мне захотелось разобраться, что привело её в Ингушетию,
и рассказать об этом через уже знакомые аудитории кадры.

<b>РАБОТА НАД МАТЕРИАЛОМ</b>изучила обстоятельства гуманитарной миссии Джоли
и положение вынужденных переселенцев из Чечни, которые
на тот момент жили в палаточных лагерях Ингушетии.

нашла полную запись встречи актрисы с главой республики
и архивные кадры её поездки в лагеря. смонтировала два
видеофрагмента и встроила их в карусель, объединив
документальную хронику, фотографии и инфографику.

<b>РЕЗУЛЬТАТ</b>94,9 тыс. просмотров
54,9 тыс. охват
779 лайков
2 тыс. пересылок`],
['Школа 21',['162.webp','163.webp','164.webp','165.webp'],'<b>ШКОЛА 21</b>в оформлении соединила компьютерную ретроэстетику с отсылками к Chrome Dino и сериалу «Офис».'],
['Цифровая трансформация образования',['2313.webp','2316.webp','2314.webp'],'<b>ЦИФРОВАЯ ТРАНСФОРМАЦИЯ ОБРАЗОВАНИЯ</b>в оформлении анонса обыграла элементы цифрового интерфейса.'],
['ИИ-ролик о вреде майнинга',['mining.mp4'],'<b>ИИ-РОЛИК О ВРЕДЕ МАЙНИНГА</b>генерация видео — Runway, озвучка — ElevenLabs, монтаж и субтитры — CapCut.']
]
const dialog=$('dialog'), pic=$('#picture'),dots=$('#dots')
let current=0,index=0
const src=id=>typeof id==='number'?id+'.png.webp':id
const tip=document.createElement('span')
tip.className='tip'
tip.hidden=true
tip.setAttribute('aria-hidden','true')
document.body.append(tip)
function hideTip(){tip.hidden=true}
function bindTip(target,label='открыть'){
 target.onpointerenter=target.onpointermove=e=>follow(e,label)
 target.onpointerleave=target.onpointercancel=target.onblur=hideTip
 target.onfocus=()=>{
  if(!target.matches(':focus-visible'))return
  const rect=target.getBoundingClientRect()
  follow({clientX:rect.left+rect.width/2,clientY:rect.top+rect.height/2},label)
 }
}
function follow(e,label){
 if(e.pointerType==='touch'||dialog.open)return
 if(tip.textContent!==label)tip.textContent=label
 tip.hidden=false
 const w=tip.offsetWidth,h=tip.offsetHeight
 const x=e.clientX+w+24>innerWidth?e.clientX-w-15:e.clientX+16
 const y=e.clientY+h+28>innerHeight?e.clientY-h-12:e.clientY+18
 tip.style.transform='translate('+x+'px,'+y+'px)'
}
window.addEventListener('blur',hideTip)
window.addEventListener('scroll',hideTip,{passive:true})
document.querySelectorAll('#contacts .links a').forEach(link=>bindTip(link,link.getAttribute('aria-label')))
projects.forEach(([name,slides],i)=>{
 const btn=document.createElement('button')
 btn.innerHTML='<img loading="lazy" src="'+(i===3?src(273):i===6?'post1376.png':src(slides[0]))+'" alt="'+name+'">'
 if(i===6){
  btn.innerHTML+='<svg class="play-icon" aria-hidden="true" viewBox="0 0 587 587"><path d="M225 206L364 294L225 382Z" fill="#d9d9d9" stroke="#d9d9d9" stroke-linejoin="round" stroke-width="52"/></svg>'
 }
 bindTip(btn)
 btn.onclick=()=>openProject(i)
 $(i<4?'#posts .grid':'#gov .grid').append(btn)
})
const movie=$('#movie')
function stopMovie(){
 if(!movie.hasAttribute('src'))return
 movie.pause()
 movie.removeAttribute('src')
 movie.load()
}
dialog.addEventListener('close',stopMovie)
function show(n){
 const [name,slides]=projects[current]
 index=Math.max(0,Math.min(n,slides.length-1))
 $('.frame .prev').hidden=index===0
 $('.frame .next').hidden=index===slides.length-1
 const file=src(slides[index])
 const video=file.endsWith('.mp4')
 const label=name+' · '+(index+1)+' из '+slides.length
 stopMovie()
 pic.hidden=video
 movie.hidden=!video
 if(video){
  movie.src=file
  movie.setAttribute('aria-label',label)
  movie.play().catch(()=>{})
 }else{
  pic.src=file
  pic.alt=label
 }
 Array.from(dots.children).forEach((btn,i)=>btn.setAttribute('aria-current',i===index))
}
// Line lengths measured in the 2048px Figma exports, in reading order.
const lengths=[
 [831, 912, 847, 825, 915, 910, 659, 878, 808],
 [904, 937, 889, 889, 868, 902, 811, 893, 752, 688],
 [810, 906, 845, 779, 844, 762, 492, 831, 934, 793],
 [789, 786, 306, 847, 806, 820, 729, 829, 742, 818, 795, 746, 750]
]
function fitStory(){
 if(!dialog.open||current>=4||compact.matches)return
 const unit=dialog.clientWidth/(2048*.8)
 const lines=dialog.querySelectorAll('.story-line')
 const scales=Array.from(lines,(line,j)=>unit*lengths[current][j]/line.offsetWidth)
 lines.forEach((line,j)=>line.style.transform='scaleX('+scales[j]+')')
}
addEventListener('resize',fitStory)
function openProject(i){
 hideTip()
 current=i
 const [name,slides,body]=projects[i]
 dialog.classList.toggle('lightbox',i>=4)
 dialog.classList.toggle('vertical',i===6)
 dialog.setAttribute('aria-label',name)
 $('article').classList.toggle('square',i>=4)
 $('#title').textContent=name
 if(i>=4){
  for(const [id,direction] of [['work-before',-1],['work-after',1]]){
   const label=projects[neighbor(direction)][0]
   $('#'+id).setAttribute('aria-label',(direction<0?'Предыдущая работа — ':'Следующая работа — ')+label)
  }
 }
 const [story,extra]=body.split('<b>РЕЗУЛЬТАТ</b>')
 let html=story.trim().split('\n\n').map(paragraph=>{
  if(!extra)return '<p>'+paragraph+'</p>'
  const heading=paragraph.match(/^<b>.*?<\/b>/)?.[0]||''
  const lines=paragraph.slice(heading.length).split('\n')
  return '<p>'+heading+lines.map(line=>'<span class="story-line">'+line+'</span>').join(' ')+'</p>'
 }).join('')
 if(extra){
  const [results,review]=extra.split('<b>ОТКЛИК</b>')
  const values=results.trim().split('\n').map(row=>row.slice(0,row.lastIndexOf(' ')))
  const labels=['просмотры','охват','лайки','пересылки']
  html+='<table><caption>РЕЗУЛЬТАТ</caption><thead><tr>'+values.map((_,j)=>'<th scope="col">'+labels[j]+'</th>').join('')+'</tr></thead><tbody><tr>'+values.map(v=>'<td>'+v+'</td>').join('')+'</tr></tbody></table>'
  if(review){
   const [author,quote]=review.slice(3).split('</b>')
   html+='<div class="review"><b>ОТКЛИК</b><cite>'+author+'</cite><blockquote>'+quote+'</blockquote></div>'
  }
 }
 $('#copy').innerHTML=html
 dots.replaceChildren()
 if(slides.length>1)slides.forEach((s,j)=>{
 const b=document.createElement('button');b.ariaLabel='Слайд '+(j+1);b.onclick=()=>show(j);dots.append(b)
 })
 if(!dialog.open)dialog.showModal()
 show(0)
 fitStory()
 dialog.scrollTop=0
}
function neighbor(n){
 const start=current<4?0:4,len=start?projects.length-4:4
 return start+(current-start+n+len)%len
}
function step(n){openProject(neighbor(n))}
$('#work-before').onclick=()=>step(-1)
$('#work-after').onclick=()=>step(1)
for(const btn of document.querySelectorAll('.arrow')){
 const n=btn.classList.contains('next')?1:-1
 btn.onclick=()=>btn.closest('.frame')?show(index+n):step(n)
}
$('#close').onclick=()=>dialog.close()
dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
dialog.onkeydown=e=>{
 if(e.target===movie&&!e.shiftKey)return
 if(!['ArrowLeft','ArrowRight'].includes(e.key))return
 e.preventDefault()
 const n=e.key==='ArrowRight'?1:-1
 if(e.shiftKey)step(n);else if(index+n>=0&&index+n<projects[current][1].length)show(index+n)
}

// Horizontal swipes change slides. Keep vertical scrolling and video controls native.
const frameBox=$('.frame')
let swipe
frameBox.addEventListener('touchstart',e=>{
 swipe=e.touches.length===1&&!e.target.closest('button')?e.touches[0]:null
},{passive:true})
frameBox.addEventListener('touchcancel',()=>swipe=null)
frameBox.addEventListener('touchend',e=>{
 if(!swipe)return
 const end=e.changedTouches[0],dx=end.clientX-swipe.clientX,dy=end.clientY-swipe.clientY
 swipe=null
 if(Math.abs(dx)<45||Math.abs(dx)<1.6*Math.abs(dy))return
 const target=index+(dx<0?1:-1)
 if(target>=0&&target<projects[current][1].length)show(target)
},{passive:true})
