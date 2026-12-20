const year=document.getElementById("year");
if(year) year.textContent=new Date().getFullYear();

const toggle=document.querySelector(".menu-toggle");
const nav=document.querySelector(".main-nav");
if(toggle&&nav){
  toggle.addEventListener("click",()=>{
    const expanded=toggle.getAttribute("aria-expanded")==="true";
    toggle.setAttribute("aria-expanded",String(!expanded));
    toggle.setAttribute("aria-label",expanded?"Abrir menú":"Cerrar menú");
    nav.classList.toggle("open",!expanded);
  });
  nav.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>{
    nav.classList.remove("open");
    toggle.setAttribute("aria-expanded","false");
    toggle.setAttribute("aria-label","Abrir menú");
  }));
}
window.addEventListener("resize",()=>{
  if(window.innerWidth>700&&nav&&toggle){
    nav.classList.remove("open");
    toggle.setAttribute("aria-expanded","false");
    toggle.setAttribute("aria-label","Abrir menú");
  }
});

/* Si el servicio de captura no responde, conserva una composición limpia
   y el enlace al proyecto, sin mostrar el icono de imagen rota. */
document.querySelectorAll(".project-visual img").forEach(image=>{
  image.addEventListener("error",()=>{
    image.style.display="none";
    image.closest(".project-visual")?.classList.add("image-unavailable");
  },{once:true});
});
