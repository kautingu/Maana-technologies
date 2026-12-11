
const CONFIG={company:"Maana Technologies",email:"",phone:"",whatsapp:"",location:"Zambia"};
const $=(s,root=document)=>root.querySelector(s);
const $$=(s,root=document)=>[...root.querySelectorAll(s)];
const toggle=$(".menu-toggle"),nav=$(".navlinks");
if(toggle&&nav){toggle.addEventListener("click",()=>{nav.classList.toggle("open");document.body.classList.toggle("menu-open")});}
const topbar=$(".topbar");
if(topbar){const update=()=>topbar.classList.toggle("solid",window.scrollY>30);update();window.addEventListener("scroll",update,{passive:true});}
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add("visible");observer.unobserve(e.target)}}),{threshold:.12});
$$(".reveal").forEach(el=>observer.observe(el));
$$("[data-year]").forEach(el=>el.textContent=new Date().getFullYear());
$$("[data-email]").forEach(el=>{if(CONFIG.email){el.href="mailto:"+CONFIG.email;el.textContent=CONFIG.email}else{el.textContent="Email details to be added";el.removeAttribute("href")}});
$$("[data-phone]").forEach(el=>{if(CONFIG.phone){el.href="tel:"+CONFIG.phone;el.textContent=CONFIG.phone}else{el.textContent="Phone details to be added";el.removeAttribute("href")}});
$$("[data-whatsapp]").forEach(el=>{if(CONFIG.whatsapp){el.href="https://wa.me/"+CONFIG.whatsapp.replace(/\D/g,"")}else{el.href="contact.html";el.setAttribute("aria-label","Contact Maana Technologies")}});
const form=$("#enquiry-form");
if(form){form.addEventListener("submit",e=>{e.preventDefault();const data=new FormData(form);const subject=encodeURIComponent("Website enquiry — "+data.get("service"));const body=encodeURIComponent("Name: "+data.get("name")+"\nOrganisation: "+data.get("organisation")+"\nEmail: "+data.get("email")+"\nPhone: "+data.get("phone")+"\nService: "+data.get("service")+"\nLocation: "+data.get("location")+"\n\nRequirements:\n"+data.get("message"));if(CONFIG.email){location.href="mailto:"+CONFIG.email+"?subject="+subject+"&body="+body}else{const msg="Maana Technologies enquiry\n"+decodeURIComponent(body);navigator.clipboard?.writeText(msg).then(()=>alert("Your enquiry has been copied. Add the company email address in assets/js/main.js to enable direct email submission."),()=>alert("Please copy your enquiry details and contact the company directly."));}});}

// Accessible homepage feature carousel. Pauses on hover/focus and respects reduced motion.
(()=>{
 const root=$('.image-carousel'); if(!root) return;
 const slides=$$('.carousel-slide',root),dots=$$('.carousel-dots button',root),current=$('#slide-current'),progress=$('#carousel-progress');
 const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 let index=0,timer=null,start=0,paused=false; const duration=6500;
 function show(next){index=(next+slides.length)%slides.length;slides.forEach((s,i)=>s.classList.toggle('is-active',i===index));dots.forEach((d,i)=>{d.classList.toggle('is-active',i===index);d.setAttribute('aria-current',i===index?'true':'false')});if(current)current.textContent=String(index+1).padStart(2,'0');if(progress){progress.style.transition='none';progress.style.width='0%';requestAnimationFrame(()=>{progress.style.transition=`width ${duration}ms linear`;progress.style.width='100%'})}restart();}
 function stop(){if(timer)clearTimeout(timer);timer=null}
 function restart(){stop();if(!reduce&&!paused)timer=setTimeout(()=>show(index+1),duration)}
 $('#carousel-prev')?.addEventListener('click',()=>show(index-1));$('#carousel-next')?.addEventListener('click',()=>show(index+1));
 dots.forEach((d,i)=>d.addEventListener('click',()=>show(i)));
 root.addEventListener('mouseenter',()=>{paused=true;stop()});root.addEventListener('mouseleave',()=>{paused=false;restart()});root.addEventListener('focusin',()=>{paused=true;stop()});root.addEventListener('focusout',()=>{paused=false;restart()});
 let touchX=0;root.addEventListener('touchstart',e=>{touchX=e.changedTouches[0].screenX},{passive:true});root.addEventListener('touchend',e=>{const dx=e.changedTouches[0].screenX-touchX;if(Math.abs(dx)>55)show(index+(dx<0?1:-1))},{passive:true});
 show(0);
})();
