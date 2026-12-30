import { drawings } from './drawings';

const strip=document.querySelector<HTMLOListElement>('#contents ol')!;
const items=Array.from(strip.querySelectorAll('li'));
const transport=document.querySelector<HTMLElement>('#contents .transport')!;
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const frames=items.map(item=>{
  const plate=item.querySelector<HTMLElement>('[data-art]')!;
  const art=plate.dataset.art as keyof typeof drawings;
  const svg=plate.querySelector('svg')!;
  svg.setAttribute('viewBox',art==='leaves'||art==='parasol'?'23 -8 194 160':'27 -6 186 156');
  return drawings[art](svg);
});

let paused=reduced.matches, visible=false;
let index=0, offset=0, elapsed=0, last=0, request=0, painted=-1;
let width=1, pad=0, stagger=0, viewport=1;
let count=1, margin=0;
let drag: { id:number; x:number; y:number; start:number; active:boolean } | null=null;
let suppressClick=false;

function size(){
  width=items[0].getBoundingClientRect().width;
  viewport=strip.clientWidth;
  count=Math.max(1,Math.floor(viewport/width+.02));
  margin=(viewport/width-count)/2;
  pad=parseFloat(getComputedStyle(strip).paddingTop);
  stagger=items[1].offsetTop-items[0].offsetTop;
}
size();
strip.classList.add('moving');
transport.hidden=false;
function render(force=false){
  // One DOM entry per destination. Only wrap a sheet when entirely off the edge.
  const redraw=force || elapsed-painted>=1/60-.001;
  items.forEach((item,i)=>{
    const position=offset-margin;
    const cycle=Math.floor((i-position+1)/items.length);
    const slot=i-cycle*items.length;
    const x=(slot-position)*width;
    const inactive=slot<index || slot>=index+count;
    if(item.inert!==inactive) item.inert=inactive;
    const y=pad+(Math.abs(i-cycle*items.length)%2)*stagger;
    item.style.transform=`translate3d(${x}px,${y}px,0)`;
    if(redraw && (force || (x+width>0 && x<viewport))) frames[i]((paused ? 0 : elapsed)+i*.49);
  });
  if(redraw) painted=elapsed;
}
new ResizeObserver(()=>{
  strip.classList.remove('moving');
  size();
  strip.classList.add('moving');
  render(true);
}).observe(strip);
function tick(now:number){
  request=0;
  const dt=last ? Math.min(.05,(now-last)/1000) : 0;
  last=now;
  if(!drag?.active && offset!==index){
    offset+=(index-offset)*(1-Math.exp(-dt*9));
    if(Math.abs(index-offset)<.001) offset=index;
  }
  if(!paused) elapsed+=dt;
  render();
  schedule();
}
function schedule(){
  if(visible && !document.hidden && !document.querySelector('dialog[open]') && (!paused || offset!==index)){
    if(!request) request=requestAnimationFrame(tick);
  }else{
    cancelAnimationFrame(request); request=last=0;
  }
}
render(true);
reduced.onchange=()=>{
  paused=reduced.matches;
  offset=index;
  render(true);
  schedule();
};
document.addEventListener('visibilitychange',schedule);
document.querySelectorAll('dialog').forEach(d=>new MutationObserver(schedule).observe(d,{attributes:true,attributeFilter:['open']}));
new IntersectionObserver(([entry])=>{ visible=entry.isIntersecting; schedule(); }).observe(strip);

function settle(destination:number){
  index=destination;
  if(paused) offset=index;
  render();
  schedule();
}

transport.querySelectorAll<HTMLButtonElement>('[data-step]').forEach(button=>{
  button.onclick=()=>settle(index+Number(button.dataset.step));
});

// Leave taps and vertical scrolling to the browser until a horizontal drag is clear.
strip.addEventListener('dragstart',event=>event.preventDefault());
strip.addEventListener('pointerdown',event=>{
  if(!event.isPrimary || event.button!==0 || drag) return;
  suppressClick=false;
  drag={id:event.pointerId,x:event.clientX,y:event.clientY,start:offset,active:false};
});
window.addEventListener('pointermove',event=>{
  if(!drag || drag.id!==event.pointerId) return;
  const dx=event.clientX-drag.x;
  if(!drag.active){
    const dy=event.clientY-drag.y;
    if(Math.max(Math.abs(dx),Math.abs(dy))<7) return;
    if(Math.abs(dy)>=Math.abs(dx)){
      drag=null;
      return;
    }
    drag.active=true;
    drag.start=offset;
    suppressClick=true;
    strip.setPointerCapture(event.pointerId);
    strip.classList.add('dragging');
  }
  offset=drag.start-dx/width;
  if(paused) render();
});
function endDrag(event:PointerEvent){
  if(!drag || drag.id!==event.pointerId) return;
  const {active,start}=drag;
  drag=null;
  if(!active) return;
  strip.classList.remove('dragging');
  const delta=offset-start;
  // A short deliberate swipe advances one panel. Longer drags can skip several.
  const distance=Math.abs(delta);
  const target=Math.round(offset);
  const step=target===Math.round(start) && distance>=.2 ? Math.sign(delta) : 0;
  settle(target+step);
}
window.addEventListener('pointerup',endDrag);
window.addEventListener('pointercancel',endDrag);
strip.addEventListener('lostpointercapture',event=>{
  if(event.target===strip) endDrag(event);
});
strip.addEventListener('click',event=>{
  if(!suppressClick || event.detail===0) return;
  event.preventDefault();
  event.stopPropagation();
},true);
