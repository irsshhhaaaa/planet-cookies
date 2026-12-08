(()=>{
 const reduce=matchMedia('(prefers-reduced-motion: reduce)'),clamp=(n,a=0,b=1)=>Math.min(b,Math.max(a,n)),ease=n=>n*n*(3-2*n);
 const definitions=[
 {selector:'.collection',chunks:'.section-top,.gallery,.collection-note'},
 {selector:'.cookie-stop',color:'#fbf5ef',chunks:'.cookie-stop-art,.cookie-stop-copy'},
 {selector:'.event-world',color:'#f7eee1',chunks:'.event-heading,.event-gallery,.event-enquire'},
 {selector:'.planet',color:'#092d45',chunks:'.planet-visual,.planet-copy'},
 {selector:'.delivery-world',color:'#092d45',chunks:''},
 {selector:'.mood-wall',color:'#f2e8d6',chunks:'.mood-heading,.mood-wall-note'},
 {selector:'.order',color:'#e9f2f6',chunks:'.order-intro,form'},
 {selector:'.questions',color:'#f8fbfc',chunks:'h2,.faqs'},
 {selector:'.pack-finale',color:'#b9d9e7',chunks:''}
 ];
 const sections=definitions.map(def=>{const el=document.querySelector(def.selector);if(!el)return null;el.classList.add('flow-section');const chunks=def.chunks?[...el.querySelectorAll(':scope > '+def.chunks.split(',').join(',:scope > '))]:[];chunks.forEach(child=>child.classList.add('flow-chunk'));let path;if(def.color){const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 1440 120');svg.setAttribute('preserveAspectRatio','none');svg.setAttribute('aria-hidden','true');svg.classList.add('flow-wave');path=document.createElementNS(ns,'path');path.setAttribute('fill',def.color);path.setAttribute('d','M0 68C360 12 960 110 1440 42L1440 121L0 121Z');svg.append(path);el.prepend(svg)}return{el,chunks,path}}).filter(Boolean);
 let queued=false;
 function render(){queued=false;const h=innerHeight,mobile=innerWidth<641;for(const {el,chunks,path}of sections){const r=el.getBoundingClientRect(),near=r.top<h+180&&r.bottom>-180;if(!near){if(reduce.matches){chunks.forEach(c=>{c.style.removeProperty('--flow-lift');c.style.removeProperty('--flow-alpha')})}continue}const arrival=ease(clamp((h*.94-r.top)/(h*.62))),departure=ease(clamp((h*.32-r.bottom)/(h*.32)));chunks.forEach((chunk,i)=>{if(reduce.matches){chunk.style.setProperty('--flow-lift','0px');chunk.style.setProperty('--flow-alpha','1');return}const stagger=i*.035,local=ease(clamp((arrival-stagger)/(1-stagger))),lift=(1-local)*(mobile?25:40)-departure*(mobile?10:18);chunk.style.setProperty('--flow-lift',`${lift.toFixed(2)}px`);chunk.style.setProperty('--flow-alpha',(1-(1-local)*.32-departure*.12).toFixed(3))});if(path){const p=clamp((h-r.top)/(h+180)),phase=p*Math.PI*2,a=reduce.matches?68:62+Math.sin(phase)*13,b=reduce.matches?42:51+Math.cos(phase)*15,c=reduce.matches?12:20+Math.sin(phase+.8)*18,d=reduce.matches?110:97+Math.cos(phase+.5)*17;path.setAttribute('d',`M0 ${a.toFixed(1)}C360 ${c.toFixed(1)} 960 ${d.toFixed(1)} 1440 ${b.toFixed(1)}L1440 121L0 121Z`)}}}
 function schedule(){if(!queued){queued=true;requestAnimationFrame(render)}}
 window.addEventListener('scroll',schedule,{passive:true});window.addEventListener('resize',schedule,{passive:true});window.addEventListener('pageshow',schedule);reduce.addEventListener('change',schedule);render();
})();
