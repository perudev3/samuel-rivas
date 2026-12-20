const year=document.getElementById("year");
if(year) year.textContent=new Date().getFullYear();

document.querySelectorAll(".project-visual img").forEach((image)=>{
  image.addEventListener("error",()=>{
    image.remove();
  },{once:true});
});
