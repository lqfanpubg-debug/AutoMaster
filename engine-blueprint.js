/* AutoMaster V4.14 — animated engineering cutaway, decorative only. */
(() => {
 'use strict';
 const svg=document.getElementById('am-engine-blueprint');
 if(!svg)return;
 const $=id=>svg.querySelector('#'+id);
 const motion=matchMedia('(prefers-reduced-motion: reduce)');
 const centers=[99,178,257,336], phases=[0,Math.PI,Math.PI,0];
 const cy=210,r=23,rod=64,period=2.8;
 const cylinders=centers.map((x,i)=>({x,phase:phases[i],piston:$('am-piston-'+i),rod:$('am-rod-'+i),crank:$('am-crank-'+i)}));
 const cam=$('am-cam-gear'),gear=$('am-crank-gear'),belt=$('am-belt-teeth');
 let angle=0,beltOffset=0,frame=0,last=0,visible=!('IntersectionObserver' in window);
 const f=v=>v.toFixed(2),deg=a=>a*180/Math.PI;
 function render(){
  for(const c of cylinders){
   const a=angle+c.phase,dx=r*Math.sin(a),pinY=cy-r*Math.cos(a);
   const py=pinY-Math.sqrt(rod*rod-dx*dx);
   const tilt=-Math.atan2(dx,pinY-py);
   c.crank.setAttribute('transform','translate('+c.x+' '+cy+') rotate('+f(deg(a))+')');
   c.piston.setAttribute('transform','translate('+c.x+' '+f(py)+')');
   c.rod.setAttribute('transform','translate('+c.x+' '+f(py)+') rotate('+f(deg(tilt))+')');
  }
  gear.setAttribute('transform','translate(455 210) rotate('+f(deg(angle))+')');
  cam.setAttribute('transform','translate(455 61) rotate('+f(deg(angle)/2)+')');
  belt.setAttribute('stroke-dashoffset',f(-beltOffset));
 }
 function tick(t){
  if(last){const da=Math.min((t-last)/1000,.065)*2*Math.PI/period;angle=(angle+da)%(4*Math.PI);beltOffset=(beltOffset+da*16)%4.1}
  last=t;render();frame=requestAnimationFrame(tick);
 }
 function update(){
  const active=visible&&!document.hidden&&!motion.matches;
  if(active&&!frame){last=0;frame=requestAnimationFrame(tick)}
  else if(!active&&frame){cancelAnimationFrame(frame);frame=0;last=0}
 }
 render();
 if('IntersectionObserver' in window)new IntersectionObserver(es=>{visible=es[0].isIntersecting;update()},{threshold:.08}).observe(svg);
 document.addEventListener('visibilitychange',update);
 motion.addEventListener?.('change',update);update();
})();