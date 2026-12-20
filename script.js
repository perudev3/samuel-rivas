const year=document.getElementById("year");
if(year) year.textContent=new Date().getFullYear();

const toggle=document.querySelector(".menu-toggle");
const nav=document.querySelector(".nav");
if(toggle&&nav){
  const closeMenu=()=>{
    nav.classList.remove("open");
    toggle.setAttribute("aria-expanded","false");
    toggle.setAttribute("aria-label","Abrir menú");
  };
  toggle.addEventListener("click",()=>{
    const open=toggle.getAttribute("aria-expanded")==="true";
    toggle.setAttribute("aria-expanded",String(!open));
    toggle.setAttribute("aria-label",open?"Abrir menú":"Cerrar menú");
    nav.classList.toggle("open",!open);
  });
  nav.querySelectorAll("a").forEach(link=>link.addEventListener("click",closeMenu));
  window.addEventListener("resize",()=>{if(window.innerWidth>700)closeMenu();});
}

document.querySelectorAll(".work-image img").forEach(image=>{
  image.addEventListener("error",()=>{
    image.hidden=true;
    image.closest(".work-image")?.classList.add("image-fallback");
  },{once:true});
});
