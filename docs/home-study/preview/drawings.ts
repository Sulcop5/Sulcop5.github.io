// Geometry is in the original 240 × 144 print coordinates.
const ink = '#302e27', pine = '#214c3d', paper = '#f4f1e9';
const tau = 2 * Math.PI;
const ease = (t: number) => .5 - .5 * Math.cos(Math.PI * Math.max(0,Math.min(t,1)));
type Attrs = Record<string,string | number>;
function set(el: Element, attrs: Attrs) {
  for (const [k,v] of Object.entries(attrs)) el.setAttribute(k, String(v));
}
function draw(parent: Element, tag: string, attrs: Attrs) {
  const el = document.createElementNS('http://www.w3.org/2000/svg',tag);
  set(el,attrs);
  parent.appendChild(el);
  return el;
}
function path(parent: Element, d: string, fill='none', stroke=ink, width=1) {
  return draw(parent,'path',{d,fill,stroke,'stroke-width':width});
}

function leaves(svg: SVGSVGElement) {
  // Only the dark leaf turns. Keep the original washes, rules and bookmark.
  const page=svg.querySelector<SVGPathElement>('[data-leaf]')!;
  const rest=page.getAttribute('d')!;
  const opacity=Number(page.getAttribute('opacity'));
  const next=page.cloneNode() as SVGPathElement;
  next.removeAttribute('data-leaf');
  const sheet=(cx:number,cy:number,x:number,y:number,bottom:number,bx:number,by:number)=>
    `M120 106V55Q${cx} ${cy} ${x} ${y}V${bottom}Q${bx} ${by} 120 106`;
  let moving=false;
  return (s:number)=>{
    const time=s%4.6-1.45;
    if(time<=0 || time>=1.8){
      if(moving){
        next.remove();
        set(page,{d:rest,opacity});
        moving=false;
      }
      return;
    }
    // Project the free edge around the spine, bowing the paper at mid-turn.
    // The final curve coincides with the left-hand outline of the engraving.
    const t=ease(time/1.4), angle=t*Math.PI/2;
    const a=Math.cos(angle), b=Math.sin(angle), curl=2*a*b;
    const d=sheet(120+12*a-18*b-5*curl,32-3*t-8*curl,
      120+44*a-52*b,15+11*t-9*curl,76-t-12*curl,120+22*a-17*b-5*curl,86-7*t-9*curl);
    set(page,{d,opacity:opacity*(1-ease((t-.57)/.43))});

    // Lift the next sheet out of the right-hand outline as the first settles.
    const u=ease((time-.64)/1.16);
    if(!moving) page.before(next);
    moving=true;
    set(next,{d:sheet(142-10*u,23+9*u,181-17*u,21-6*u,64+12*u,142,71+15*u),opacity:opacity*u});
  };
}

function parasol(svg: SVGSVGElement) {
  svg.replaceChildren();
  set(path(svg,'M26 26H182M48 14V110M192 23V108M83 21V110M96 107H207M0 88.5H240'),{opacity:.42});
  path(svg,'M120 15V111a11 11 0 0 1-22 0','none',ink,1.6);
  const cloth=path(svg,'','#dedbd1','none');
  const dark=path(svg,'','#66645b','none');
  const wash=path(svg,'','#bcb9af','none');
  const ribs=path(svg,'','none',ink,1.4);
  const spokes=path(svg,'','none',ink,.78);
  draw(svg,'circle',{cx:120,cy:26,r:5,fill:pine});
  let previous=-1;
  return (s:number)=>{
    const t=s%5.4;
    const open=1-ease((t-1.7)/1.08)+ease((t-3.21)/.98);
    if(open===previous) return;
    previous=open;
    // The folded canopy foreshortens above the hook; its hem stays level.
    const angle=.145+.715*open;
    const w=95*Math.sin(angle), y=26+95*Math.cos(angle)-14*(1-open);
    const left=120-w, right=120+w, inner=w*.51;
    const shoulder=26+(1-open)*32, bend=y-34*open-9;
    const arch=`M${left} ${y}C${left} ${bend} ${120-w*.56} ${shoulder} 120 26C${120+w*.56} ${shoulder} ${right} ${bend} ${right} ${y}Z`;
    const seam=(sign:number)=>`M120 26Q${120+sign*inner*.94} ${shoulder+18} ${120+sign*inner} ${y}`;
    set(cloth,{d:arch});
    set(dark,{d:seam(-1)+`H${left}C${left} ${bend} ${120-w*.56} ${shoulder} 120 26Z`});
    set(wash,{d:seam(1)+'H120Z'});
    set(ribs,{d:arch+seam(-1)+seam(1)+`M120 26V${y}`});
    set(spokes,{d:`M${left} ${y}L120 26L${right} ${y}`,opacity:.55*open});
  };
}

function resonance(svg: SVGSVGElement) {
  const coil=svg.querySelector('#coil')!;
  const group=svg.querySelector('g[transform]')!;
  const trace=path(group,coil.getAttribute('d')!,'none',pine,.39);
  set(trace,{pathLength:1,'stroke-dasharray':'.15 .85','stroke-linecap':'round'});
  const rings=[0,1].map(()=>draw(svg,'circle',{cx:122,cy:76,fill:'none',stroke:ink,'stroke-width':.8}));
  return (s:number)=>{
    set(trace,{'stroke-dashoffset':-(s/6%1)});
    rings.forEach((r,i)=>{
      const f=(s/4.2+i*.5)%1;
      set(r,{r:50+30*f,opacity:.46*Math.sin(Math.PI*f)});
    });
  };
}

function prism(svg: SVGSVGElement) {
  svg.replaceChildren();
  const guides=path(svg,'M31 37.5H192M59 108.5H217M92.5 20V122M145.5 8V127M164.5 52V96M52 77L120 10');
  set(guides,{opacity:.45});
  const vertices=[[123,7,0],[145,28,0],[165,80,0],[151,94,0],[143,117,0],[103,108,0],[75,80,0],[88,55,0],[92,37,0],[101,74,27],[128,59,32],[140,86,20],[117,111,6],[109,33,13]];
  const faces=[
    [0,1,10],[1,2,10],[2,3,4,11,10],[11,4,12,9,10],[9,12,5,6],[9,6,7,8],
    [8,0,13,9],[0,10,9,13]
  ].map((ids,i)=>({ids,base:[213,174,140,90,54,108,201,141][i],el:path(svg,'','none',ink,.88)}));
  path(svg,'M0 88.5H240','none','rgba(48,46,39,.68)');
  const shade=draw(svg,'ellipse',{cx:120,cy:132,ry:3.6,fill:pine});
  return (s:number)=>{
    const a=s*tau/7.8, yaw=.47*Math.sin(a), lift=4*Math.cos(a);
    const xy=vertices.map(([x,y,z])=>[120+(x-120)*Math.cos(yaw)+z*Math.sin(yaw),y+lift+.12*z*Math.cos(a)]);
    faces.forEach(({ids,el,base},i)=>{
      const b=Math.round(base+Math.sin(a+i*1.55)*24);
      set(el,{d:'M'+ids.map(j=>xy[j]).join('L')+'Z',fill:`rgb(${b+3},${b+1},${b-6})`});
    });
    set(shade,{rx:16+lift*.75});
  };
}

function type(svg: SVGSVGElement) {
  svg.replaceChildren();
  set(path(svg,'M0 88.5H240M35 22H112M53 10V125M24 127H204M144 64V139M191 44V110'),{opacity:.36});
  // Keep all four construction centres fixed. Two strokes ink the silhouette
  // in writing order; the registration marks remain visible on both tones.
  const defs=draw(svg,'defs',{});
  const clip=draw(defs,'clipPath',{id:'nib-envelope',clipPathUnits:'userSpaceOnUse'});
  const contour='M43 25C55 76 97 127 144 127C159 127 171 116 174 91L189 95A11 11 0 0 0 194 74Q87 47 62 16A11 11 0 0 0 43 25Z';
  const foot='M68 95H144V127H68A16 16 0 0 1 68 95Z';
  path(clip,contour,ink,'none');
  path(clip,foot,ink,'none');
  path(svg,foot,paper);
  path(svg,contour,paper);
  const strokes=draw(svg,'g',{'clip-path':'url(#nib-envelope)'});
  const sweep=path(strokes,'M24 -5Q68 69 225 117','none',ink,122);
  const base=path(strokes,'M36 111H164','none',ink,34);
  for(const p of [sweep,base]) set(p,{pathLength:1,'stroke-dasharray':'1 1'});
  const centres=[[53.5,22,11],[191,84.5,11],[68,111,16],[144,97,30]];
  const marks=centres.map(([cx,cy,r])=>{
    const g=draw(svg,'g',{transform:`translate(${cx} ${cy})`});
    draw(g,'circle',{r,fill:'none','stroke-width':1});
    path(g,'M-3 0H3M0 -3V3','none','inherit',.85);
    return g;
  });
  draw(svg,'circle',{cx:144,cy:97,r:31.7,fill:'none',stroke:ink,'stroke-width':.75});
  draw(svg,'rect',{x:141,y:124,width:6,height:6,fill:pine});
  let previous=-1;
  return (s:number)=>{
    const t=s%6.2;
    const write=ease((t-.65)/1.28), settle=ease((t-1.65)/.7);
    const release=ease((t-4.2)/1.05);
    const state=write+settle-release*3;
    if(state===previous) return;
    previous=state;
    set(sweep,{'stroke-dashoffset':1-write});
    set(base,{'stroke-dashoffset':1-settle});
    set(strokes,{opacity:1-release});
    const levels=[ease((write-.1)/.18),ease((write-.72)/.2),ease((settle-.08)/.3),ease((write-.55)/.3)];
    marks.forEach((mark,i)=>{
      const c=Math.round(44+195*levels[i]*(1-release));
      set(mark,{stroke:`rgb(${c},${c-1},${c-6})`});
    });
  };
}
export const drawings={leaves,parasol,resonance,prism,type};
