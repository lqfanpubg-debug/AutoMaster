/* AutoMaster V4.16 — projected longitudinal section of an inline four.
   Crank, wrist pins and rods share a true transverse crank plane. Timing drive
   uses 2:1 sprockets and a continuous belt path. Not a service manual. */
(() => {
'use strict';
const svg=document.getElementById('am-engine-blueprint');if(!svg)return;

const X=[43,123,203,283], Y=30, Z=170,R=18,L=59,TX=360,TOP=25,BR=15,TR=30;
const P=(x,y,z)=>[48+x+.68*y,48+z-.27*y+.047*x];
const F=n=>Number(n.toFixed(2)),pt=p=>p.map(F).join(' '),m=(a,close=false)=>'M'+a.map(pt).join('L')+(close?'Z':'');
const plane=(x,coords,close=true)=>m(coords.map(([y,z])=>P(x,y,z)),close);
const front=(coords,depth=Y,close=true)=>m(coords.map(([x,z])=>P(x,depth,z)),close);
const ring=(x,y,z,r,axis='x',start=0,end=2*Math.PI,n=32)=>Array.from({length:n+1},(_,i)=>{const a=start+(end-start)*i/n;return axis==='x'?P(x,y+r*Math.cos(a),z+r*Math.sin(a)):P(x+r*Math.cos(a),y+r*Math.sin(a),z)});
const path=(d,attrs='')=>'<path d="'+d+'" '+attrs+'/>';
const line=(a,b,attrs='')=>path(m([P(...a),P(...b)]),attrs);
const poly=(a,attrs='')=>path(m(a.map(p=>P(...p)),true),attrs);
const ellipse=(x,y,z,r,axis='x',attrs='')=>path(m(ring(x,y,z,r,axis),true),attrs);
const bolt=(x,z,r=2.3)=>path(front(Array.from({length:6},(_,i)=>[x+r*Math.cos(i*Math.PI/3),z+r*Math.sin(i*Math.PI/3)])),'fill="#17130f"')+path(front([[x-r*.55,z],[x+r*.55,z]],Y,false),'stroke-opacity=".6"');
const bodyStyle='fill="#171410" stroke="#ad9067" stroke-width="1"';
const fine='stroke="#ad9067" stroke-opacity=".65" stroke-width=".7"';
const bright='stroke="#d5b987" stroke-width="1.08"';
function shaft(x1,x2,y,z,r,attrs=''){
 const a=ring(x1,y,z,r,'x',0,2*Math.PI,30),b=ring(x2,y,z,r,'x',0,2*Math.PI,30);
 const min=a.reduce((best,p,i)=>p[1]<a[best][1]?i:best,0),max=a.reduce((best,p,i)=>p[1]>a[best][1]?i:best,0);
 return path(m([a[min],b[min],b[max],a[max]],true),'fill="#1b1712" '+attrs)+path(m(a,true),'stroke-opacity=".68" '+attrs)+path(m(b,true),'fill="#171410" '+attrs);
}
function extrusion(coords,depth){
 const a=coords.map(([x,z])=>P(x,Y,z)),b=coords.map(([x,z])=>P(x,depth,z));
 let s=path(m(b,true),'fill="#14120f" stroke="#927a57" stroke-opacity=".8"');
 for(let i=0;i<coords.length;i++){let j=(i+1)%coords.length;let dx=coords[j][0]-coords[i][0],dz=coords[j][1]-coords[i][1];if(dx>0||dz>0)s+=path(m([a[i],a[j],b[j],b[i]],true),'fill="#191510" stroke="#9c835d" stroke-width=".75"');}
 return s;
}
function fixed(){
 const block=[[-2,68],[322,68],[339,79],[339,141],[330,153],[330,189],[313,202],[15,202],[5,193],[5,158],[-5,145],[-5,82]];
 const cover=[[-2,48],[-2,27],[7,19],[15,19],[15,9],[39,9],[39,5],[65,5],[65,9],[105,9],[105,4],[145,4],[145,9],[185,9],[185,4],[225,4],[225,9],[265,9],[265,4],[305,4],[305,9],[325,9],[325,19],[337,25],[337,48]];
 let s='<g stroke="#b49a73" stroke-width=".95" stroke-linecap="round" stroke-linejoin="round">';
 // Casting and actual depth: visible top and timing-end faces.
 s+=extrusion(block,65)+extrusion(cover,65);
 s+=poly([[322,Y,68],[339,Y,79],[339,Y,141],[330,Y,153],[330,65,153],[339,65,141],[339,65,79],[322,65,68]],'fill="#1a1610" stroke-opacity=".8"');
 for(let z=86;z<145;z+=9)s+=line([339,Y+4,z],[339,58,z],'stroke-opacity=".55"');
 s+=poly([[15,Y,202],[313,Y,202],[307,Y,210],[21,Y,210],[15,Y,202]],bodyStyle);
 s+=poly([[313,Y,202],[330,Y,189],[330,65,189],[313,65,202],[307,65,210],[307,Y,210]],'fill="#1a1610" stroke-opacity=".7"');
 // Sculpted section face; head cover is separate from deck and block.
 s+=path(front(block),bodyStyle)+path(front(cover),bodyStyle);
 s+=path(front([[-2,48],[337,48],[337,58],[-2,58]]),'fill="url(#am-bp-hatch)"');
 s+=path(front([[2,58],[333,58],[333,68],[2,68]]),bodyStyle);
 s+=path(front([[2,62],[333,62]],Y,false),fine);
 s+=path(front([[4,31],[330,31]],Y,false),fine)+path(front([[5,43],[331,43]],Y,false),fine);
 // Four cylinder head pockets, bolt heads, spark plugs and section lines.
 for(let i=0;i<4;i++){const x=X[i];
   s+=path(front([[x-30,18],[x-24,13],[x+23,13],[x+30,20],[x+30,39],[x+22,44],[x-23,44],[x-30,39]]),'fill="#14110e" stroke-opacity=".93"');
   s+=path(front([[x-26,33],[x-13,25],[x+13,25],[x+26,33]],Y,false),fine);
   s+=path(front([[x-4,17],[x+4,17],[x+4,26],[x+2,29],[x+2,43],[x-2,43],[x-2,29],[x-4,26]]),'fill="#211a12" stroke-opacity=".85"');
   s+=path(front([[x-26,45],[x-19,51],[x+19,51],[x+26,45]],Y,false),bright);
   for(const dx of [-31,31])s+=bolt(x+dx,54,1.8);
   // Deck bore and liner side seam.
   s+=path(front([[x-32,68],[x-32,146],[x-24,154],[x+24,154],[x+32,146],[x+32,68]]),'fill="#0f0e0d" stroke="#bc9f75" stroke-width="1.1"');
   s+=path(front([[x-32,68],[x-27,68],[x-27,144],[x-24,149],[x-32,146]]),'fill="url(#am-bp-hatch)"');
   s+=path(front([[x+27,68],[x+32,68],[x+32,146],[x+24,149],[x+27,144]]),'fill="url(#am-bp-hatch)"');
   s+=path(front([[x-24,70],[x-24,143]],Y,false),fine)+path(front([[x+24,70],[x+24,143]],Y,false),fine);
   // Open chamber walls reveal rear edge and lower skirt.
   s+=path(m(ring(x,Y,70,26,'z',0,Math.PI,24)),'stroke="#a78b63" stroke-opacity=".6"');
   s+=path(m(ring(x,Y,144,26,'z',0,Math.PI,24)),fine);
   for(const dx of [-32,32]){s+=line([x+dx,Y,77],[x+dx,Y+6,77],fine);s+=line([x+dx,Y,138],[x+dx,Y+6,138],fine)}
   s+=path(front([[x-33,150],[x-37,157],[x-37,185],[x-30,193]],Y,false),fine);
   s+=path(front([[x+33,150],[x+37,157],[x+37,185],[x+30,193]],Y,false),fine);
 }
 // Outer casting ribs, fasteners, sump rail.
 for(const x of [3,83,163,243,323]){
  s+=path(front([[x-3,72],[x+3,72],[x+3,142],[x+7,155],[x+7,188],[x-7,188],[x-7,155],[x-3,142]]),'fill="url(#am-bp-hatch)" stroke-opacity=".62"');
  for(const z of [77,148,192])s+=bolt(x,z,2.1);
 }
 s+=path(front([[10,195],[326,195],[313,203],[15,203]]),'fill="#1b1712"')+path(front([[19,205],[307,205]],Y,false),fine);
 for(const x of [22,62,102,142,182,222,262,302])s+=bolt(x,199,1.6);
 // Visible main shaft axis; fixed journals across the whole engine.
 let gaps=[[-12,19],[67,99],[147,179],[227,259],[307,TX+5]];
 for(const [a,b] of gaps)s+=shaft(a,b,Y,Z,7,'stroke="#b99b6f"');
 for(const x of [3,83,163,243,323]){
   s+=shaft(x-6,x+6,Y,Z,11,'stroke="#b79a72"');
   s+=line([x-6,Y,Z-12],[x+6,Y,Z-12],fine);
 }
 // Timing end: cam and crank shafts enter the plane of the sprockets.
 s+=shaft(321,TX+1,Y,TOP,5,'stroke="#b79a72"');
 s+=path(front([[337,68],[343,78],[343,145],[337,153]],Y,false),fine);
 s+='</g>';return s;
}
function pistonShape(){
 // Upright cylindrical piston. Horizontal crown and ring ellipses deliberately
 // avoid the oblique shear of the cutaway's perspective; translation only.
 const rx=24,ry=8.2,top=-23,bottom=15;
 const arc=(y)=>'M-'+rx+' '+y+'A'+rx+' '+ry+' 0 0 0 '+rx+' '+y;
 const oval=(y,xr,yr,attrs)=>'<ellipse cx="0" cy="'+y+'" rx="'+xr+'" ry="'+yr+'" '+attrs+'/>';
 let s=path('M-'+rx+' '+top+'V'+bottom+'A'+rx+' '+ry+' 0 0 0 '+rx+' '+bottom+'V'+top+'Z','fill="#221b13" stroke="#d3b789" stroke-width="1.1"');
 // Rounded machined crown and three concentric ring grooves.
 s+=oval(top,rx,ry,'fill="#1d1811" stroke="#d7bb8a" stroke-width="1.15"');
 s+=oval(top,19.5,6.1,'stroke="#b29870" stroke-opacity=".66" stroke-width=".7"');
 for(const y of [-19,-16,-13])s+=path(arc(y),'stroke="#d7bd91" stroke-width=".9"');
 // Wrist pin / skirt opening stays centered on the rod's upper pivot.
 s+=path('M-8 9V2Q-8 -5 0 -5Q8 -5 8 2V9','stroke="#a98c65" stroke-opacity=".8" stroke-width=".75"');
 s+=oval(0,5.1,5.1,'fill="#1b1610" stroke="#e0c397" stroke-width="1"');
 s+=oval(0,2.7,2.7,'stroke="#bda37b" stroke-width=".65"');
 s+=path('M-20 1V11M20 1V11','stroke="#ae936d" stroke-opacity=".55" stroke-width=".7"');
 return s;
}
const rotated=(y,z,a)=>[y*Math.cos(a)-z*Math.sin(a),y*Math.sin(a)+z*Math.cos(a)];
const webOutline=[[-7,-18],[-11,-10],[-15,0],[-15,12],[-10,20],[0,23],[10,20],[15,12],[15,0],[11,-10],[7,-18],[4,-23],[-4,-23]];
function web(x,a){return plane(x,webOutline.map(([y,z])=>{let [u,v]=rotated(y,z,a);return [Y+u,Z+v]}))}
function rodPath(x,py,dy,pz){
 // Rod lives entirely in the transverse Y/Z plane; x stays fixed.
 const vy=dy-Y,vz=pz-py,n=Math.hypot(vy,vz),uy=vy/n,uz=vz/n,ny=-uz,nz=uy;
 const w=(t,r)=>[Y+uy*t+ny*r,py+uz*t+nz*r];
 const outline=[w(0,-4),w(9,-3),w(n-8,-5),w(n,-8),w(n+6,-5),w(n+8,0),w(n+6,5),w(n,8),w(n-8,5),w(9,3),w(0,4)];
 return plane(x,outline);
}
function rodSlot(x,py,dy,pz){const vy=dy-Y,vz=pz-py,n=Math.hypot(vy,vz),uy=vy/n,uz=vz/n,ny=-uz,nz=uy;const w=(t,r)=>[Y+uy*t+ny*r,py+uz*t+nz*r];return plane(x,[w(10,-1.7),w(n-12,-2.5),w(n-12,2.5),w(10,1.7)])}
function gearPath(x,cz,r,count,a){let pts=[];for(let i=0;i<count;i++)for(const [f,v] of [[0,-1.6],[.19,0],[.64,0],[.82,-1.6]]){const t=(i+f)*2*Math.PI/count+a;pts.push([Y+(r+v)*Math.cos(t),cz+(r+v)*Math.sin(t)])}return plane(x,pts)}
function gearSpokes(x,cz,r,count,a){let s='';for(let i=0;i<count;i++){const t=a+i*2*Math.PI/count,y=Y+Math.cos(t)*(r*.54),z=cz+Math.sin(t)*(r*.54);s+=m(ring(x,y,z,r*.125,'x',0,2*Math.PI,16),true)}return s}
const alpha=Math.asin((TR-BR)/(Z-TOP)),cos=Math.cos(alpha);
const rt=[Y+TR*cos,TOP+TR*Math.sin(alpha)],rb=[Y+BR*cos,Z+BR*Math.sin(alpha)],lb=[Y-BR*cos,Z+BR*Math.sin(alpha)],lt=[Y-TR*cos,TOP+TR*Math.sin(alpha)];
const len=Math.hypot(rb[0]-rt[0],rb[1]-rt[1]),lo=BR*(Math.PI-2*alpha),hi=TR*(Math.PI+2*alpha),per=2*len+lo+hi,teeth=Math.round(per/(2*Math.PI*BR/18));
function beltPoint(s){s=(s%per+per)%per;
 if(s<len){let t=s/len;return [rt[0]+(rb[0]-rt[0])*t,rt[1]+(rb[1]-rt[1])*t]}s-=len;
 if(s<lo){let t=alpha+s/BR;return [Y+BR*Math.cos(t),Z+BR*Math.sin(t)]}s-=lo;
 if(s<len){let t=s/len;return [lb[0]+(lt[0]-lb[0])*t,lb[1]+(lt[1]-lb[1])*t]}s-=len;
 let t=Math.PI-alpha+s/TR;return [Y+TR*Math.cos(t),TOP+TR*Math.sin(t)];
}
function beltPath(x){return plane(x,Array.from({length:128},(_,i)=>beltPoint(i*per/128)))}
function toothPath(offset){let s='';for(let i=0;i<teeth;i++){let [y,z]=beltPoint(i*per/teeth+offset);s+=m([P(TX-4,y,z),P(TX+4,y,z)])}return s}
function dims(){const a=P(-4,Y,0),b=P(340,Y,0);return '<g stroke="#af9368" stroke-opacity=".45" stroke-width=".65" stroke-linecap="round">'+path(m([[a[0],17],[b[0]+28,17]]))+path(m([[a[0],13],[a[0],43]]))+path(m([[b[0]+28,13],[b[0]+28,43]]))+path(m([[a[0]+6,14],[a[0],17],[a[0]+6,20]]))+path(m([[b[0]+22,14],[b[0]+28,17],[b[0]+22,20]]))+path(m([[28,48],[28,251]]))+path(m([[23,48],[44,48]]))+path(m([[23,251],[44,251]]))+path(m([[50,261],[402,261]]))+path(m([[50,256],[50,266]]))+path(m([[402,256],[402,266]]))+path(m([[443,58],[443,235]]))+path(m([[437,58],[449,58]]))+path(m([[437,235],[449,235]]))+'</g><g fill="#a58a61" font-size="7" font-family="ui-monospace,monospace" letter-spacing="1.15" opacity=".8"><text x="211" y="12" text-anchor="middle">INLINE FOUR · SECTION A–A</text><text x="226" y="270" text-anchor="middle">CRANKSHAFT / TIMING DRIVE</text></g>'}
function dynamic(a,offset){
 const out={};
 for(let i=0;i<4;i++){let x=X[i],t=a+(i===1||i===2?Math.PI:0),dy=Y+R*Math.sin(t),pz=Z-R*Math.cos(t),py=pz-Math.sqrt(L*L-(dy-Y)**2);
  // Rotation axis is longitudinal; outline is projected from the transverse plane.
  out['web-b-'+i]=web(x-10,t);out['web-f-'+i]=web(x+10,t);
  out['pin-'+i]=m([...ring(x-11,dy,pz,5,'x',-Math.PI/2,Math.PI/2,14),...ring(x+11,dy,pz,5,'x',Math.PI/2,-Math.PI/2,14)],true);
  out['pin-end-'+i]=m(ring(x+10,dy,pz,5,'x',0,2*Math.PI,22),true);
  out['rod-'+i]=rodPath(x,py,dy,pz);out['rod-slot-'+i]=rodSlot(x,py,dy,pz);
  out['rod-end-'+i]=m(ring(x+2,dy,pz,5.9,'x',0,2*Math.PI,24),true);
  out['piston-'+i]='translate('+pt(P(x,Y,py))+')';
 }
 out['gear-cam']=gearPath(TX+4,TOP,TR,36,a/2);out['gear-crank']=gearPath(TX+4,Z,BR,18,a);
 out['cam-spokes']=gearSpokes(TX+4,TOP,TR,6,a/2);out['crank-spokes']=gearSpokes(TX+4,Z,BR,3,a);
 out['belt-teeth']=toothPath(offset);return out;
}
function build(){
 const vals=dynamic(.4,0),p=(key,attrs)=>path(vals[key],'id="am-bp-'+key+'" '+attrs);
 let s='<svg id="am-engine-blueprint" class="am-engine-blueprint" viewBox="0 0 470 277" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false"><defs><pattern id="am-bp-hatch" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(42)"><path d="M0 0V4" stroke="#ba9c70" stroke-opacity=".5" stroke-width=".7"/></pattern><pattern id="am-bp-grid" width="11" height="11" patternUnits="userSpaceOnUse"><path d="M11 0H0V11" stroke="#a0845c" stroke-opacity=".27" stroke-width=".65"/></pattern><pattern id="am-bp-grid-major" width="55" height="55" patternUnits="userSpaceOnUse"><path d="M55 0H0V55" stroke="#b29469" stroke-opacity=".25" stroke-width=".8"/></pattern><radialGradient id="am-bp-grid-glow" cx=".56" cy=".51" r=".65"><stop offset=".18" stop-color="#fff"/><stop offset=".64" stop-color="#fff" stop-opacity=".76"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient><mask id="am-bp-grid-mask"><rect width="470" height="277" fill="url(#am-bp-grid-glow)"/></mask></defs><g mask="url(#am-bp-grid-mask)"><rect width="470" height="277" fill="url(#am-bp-grid)"/><rect width="470" height="277" fill="url(#am-bp-grid-major)"/></g>'+dims()+fixed();
 s+='<g stroke="#cfb081" stroke-width="1.05" stroke-linejoin="round" stroke-linecap="round">';
 for(let i=0;i<4;i++){s+=p('web-b-'+i,'fill="#201a13" stroke-opacity=".85"')+p('pin-'+i,'fill="#211b13"')+p('web-f-'+i,'fill="url(#am-bp-hatch)" stroke="#d0af7d"')+p('pin-end-'+i,'fill="#1b1610"')+p('rod-'+i,'fill="#241d14" stroke="#dfc196"')+p('rod-slot-'+i,'fill="#100f0d" stroke-opacity=".78"')+p('rod-end-'+i,'fill="#1c1711"')+'<g id="am-bp-piston-'+i+'" transform="'+vals['piston-'+i]+'">'+pistonShape()+'</g>'}
 s+='</g><g stroke="#c7a674" stroke-width="1" stroke-linecap="round" stroke-linejoin="round">';
 // Belt front and rear edge (belt width runs along shaft axis).
 s+=path(beltPath(TX-4),'stroke="#a58b60" stroke-width="2.3" stroke-opacity=".72"')+path(beltPath(TX+4),'stroke="#d1af7b" stroke-width="2.3" stroke-opacity=".9"')+p('belt-teeth','stroke="#bc9f72" stroke-width=".8"');
 for(const [key,cz,r] of [['cam',TOP,TR],['crank',Z,BR]]){
   s+=p('gear-'+key,'fill="#1c1710" stroke="#d4b683"')+ellipse(TX+4,Y,cz,r-3,'x',fine)+p(key+'-spokes','fill="#0f0e0d" stroke-opacity=".9"')+ellipse(TX+4,Y,cz,r*.21,'x','fill="#15120e" stroke="#e0c38d"')+ellipse(TX+4,Y,cz,r*.09,'x',fine);
 }
 s+='</g></svg>';return s;
}
const motion=matchMedia('(prefers-reduced-motion: reduce)');
const nodes=Object.fromEntries(Object.keys(dynamic(.4,0)).map(k=>[k,svg.querySelector('#am-bp-'+k)]));
if(Object.values(nodes).some(x=>!x))return;
let angle=.4,offset=0,frame=0,last=0,visible=!('IntersectionObserver' in window);
function render(){const vals=dynamic(angle,offset);for(const [k,v] of Object.entries(vals))nodes[k].setAttribute(k.startsWith('piston-')?'transform':'d',v)}
function tick(t){
 if(!last||t-last>=29){if(last){let da=Math.min((t-last)/1000,.08)*2*Math.PI/3.2;angle=(angle+da)%(4*Math.PI);offset=(offset+da*BR)%per}last=t;render()}
 frame=requestAnimationFrame(tick);
}
function update(){const active=visible&&!document.hidden&&!motion.matches;if(active&&!frame){last=0;frame=requestAnimationFrame(tick)}else if(!active&&frame){cancelAnimationFrame(frame);frame=0;last=0}}
render();
if('IntersectionObserver' in window)new IntersectionObserver(es=>{visible=es[0].isIntersecting;update()},{threshold:.08}).observe(svg);
document.addEventListener('visibilitychange',update);motion.addEventListener?.('change',update);update();
})();