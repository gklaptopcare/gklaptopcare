// Static sample testimonials. Replace with approved genuine customer feedback before launch.
(() => {
 const track=document.getElementById('testimonialTrack'); if(!track)return;
 const cards=[...track.children];
 let stopped=window.matchMedia('(prefers-reduced-motion: reduce)').matches, hovering=false, focused=false;
 const step=()=>cards[1].offsetLeft-cards[0].offsetLeft;
 const max=()=>Math.max(0,Math.round((track.scrollWidth-track.clientWidth)/step()));
 const index=()=>Math.min(max(),Math.round(track.scrollLeft/step()));
 const move=d=>{let n=index()+d;if(n>max())n=0;if(n<0)n=max();track.scrollTo({left:n*step(),behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});};
 document.getElementById('testimonialPrev').onclick=()=>move(-1);document.getElementById('testimonialNext').onclick=()=>move(1);
 const section=document.getElementById('testimonials');section.addEventListener('mouseenter',()=>hovering=true);section.addEventListener('mouseleave',()=>hovering=false);section.addEventListener('focusin',()=>focused=true);section.addEventListener('focusout',e=>{focused=section.contains(e.relatedTarget);});
 setInterval(()=>{if(!stopped&&!hovering&&!focused&&!document.hidden)move(1);},5000);
})();
