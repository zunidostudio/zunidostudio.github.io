const ZAP="5541996961996",FONE="(41) 99696-1996";
const LINKS={alpha:"https://gustavomatheusquillo.github.io/Barbearia-alpha/",fogo:"https://gustavomatheusquillo.github.io/Fogo-Burger/"};
const INSTAGRAM="";
const wa=m=>"https://wa.me/"+ZAP+"?text="+encodeURIComponent(m);
document.querySelectorAll("[data-wa]").forEach(a=>{a.href=wa(a.dataset.msg||"Olá! Vi o site da Zunido Studio e gostaria de pedir um orçamento.");a.target="_blank";a.rel="noopener noreferrer"});
document.querySelectorAll("[data-fone]").forEach(e=>{e.textContent=FONE});
document.querySelectorAll("[data-projeto]").forEach(a=>{const u=LINKS[a.dataset.projeto];if(u){a.href=u;a.target="_blank";a.rel="noopener noreferrer"}else{a.removeAttribute("href");a.setAttribute("aria-disabled","true");a.textContent="Link em breve"}});
document.querySelectorAll("[data-insta]").forEach(a=>{if(INSTAGRAM){a.href=INSTAGRAM;a.target="_blank";a.rel="noopener noreferrer";a.hidden=false}});
document.getElementById("ano").textContent=new Date().getFullYear();