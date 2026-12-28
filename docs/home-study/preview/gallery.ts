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
  if(offset!==index){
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

// Only the two controls change the destination. The drawings keep their own clock.
transport.querySelectorAll<HTMLButtonElement>('[data-step]').forEach(button=>{
  button.onclick=()=>{
    index+=Number(button.dataset.step);
    if(paused){
      offset=index;
      render(true);
    }
    schedule();
  };
});
