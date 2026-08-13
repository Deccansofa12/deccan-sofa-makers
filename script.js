const menu=document.querySelector("#menu"),nav=document.querySelector("#nav");
menu?.addEventListener("click",()=>nav.classList.toggle("open"));
document.querySelectorAll("#nav a").forEach(a=>a.addEventListener("click",()=>nav.classList.remove("open")));
document.querySelector("#year").textContent=new Date().getFullYear();
document.querySelector("#quoteForm").addEventListener("submit",e=>{
 e.preventDefault();
 const d=new FormData(e.currentTarget);
 const text=`Hello Deccan Sofa Makers,

Name: ${d.get("name")}
Phone: ${d.get("phone")}
Service: ${d.get("service")}
Details: ${d.get("message")||"No additional details."}

I would like a quotation.`;
 window.open("https://wa.me/919949477466?text="+encodeURIComponent(text),"_blank");
});