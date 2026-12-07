const one=(selector,root=document)=>root.querySelector(selector);
const all=selector=>Array.from(document.querySelectorAll(selector));
const wa=text=>"https://wa.me/5521971432725?text="+encodeURIComponent(text);
const reduced=matchMedia("(prefers-reduced-motion: reduce)");
const intro=one("#intro");
let seen=false;
try {seen=sessionStorage.getItem("jj-intro")==="1";} catch {}
function dismissIntro(){
  intro.hidden=true;
  try {sessionStorage.setItem("jj-intro","1");} catch {}
}
if(!reduced.matches&&!seen&&!location.hash&&scrollY<20){intro.hidden=false;setTimeout(dismissIntro,2110);}
one("#skip-intro").addEventListener("click",dismissIntro);
window.addEventListener("wheel",dismissIntro,{once:true,passive:true});
window.addEventListener("touchmove",dismissIntro,{once:true,passive:true});
const nav=one("#nav"),menu=one(".menu-toggle");
function toggleMenu(open){
  nav.classList.toggle("open",open);menu.setAttribute("aria-expanded",String(open));
  menu.setAttribute("aria-label",open?"Fechar menu":"Abrir menu");
}
menu.addEventListener("click",()=>toggleMenu(!nav.classList.contains("open")));
nav.addEventListener("click",()=>toggleMenu(false));
document.addEventListener("click",e=>{if(!one(".header").contains(e.target))toggleMenu(false);});
document.addEventListener("keydown",e=>{
  if(e.key!=="Escape")return;
  if(!intro.hidden)dismissIntro();
  if(nav.classList.contains("open")){toggleMenu(false);menu.focus();}
});
const services={
  cftv:["Câmeras e videomonitoramento","Acompanhe os acessos, as áreas comuns e os pontos de circulação. A equipe avalia o imóvel para definir os equipamentos e seus enquadramentos."],
  alarme:["Alarmes de segurança","Sensores e alarmes ajudam a identificar ocorrências no imóvel. O projeto considera os ambientes e a rotina de uso."],
  perimetro:["Proteção perimetral","A proteção começa nos limites do imóvel. A JJ avalia opções como cerca elétrica, concertina e telas conforme as características de cada perímetro."],
  acesso:["Controle de acesso","Organize a entrada de moradores, visitantes e equipes. Fechaduras digitais e terminais de acesso podem fazer parte de um projeto integrado."],
  portao:["Automatização de portões","O motor e a configuração de abertura precisam acompanhar o peso do portão e a frequência de uso. A JJ orienta a escolha, a instalação e os ajustes."],
  interfone:["Interfones e vídeo-porteiros","Identifique e converse com quem chega antes de liberar a entrada. A solução acompanha as necessidades de comunicação da residência ou do condomínio."]
};
const projects={
  interfone:["Instalação de interfone","Comunicação e controle de acesso na entrada do imóvel.","assets/projeto-interfone.webp"],
  portao:["Portão automático de garagem","Automatização para o acesso à garagem.","assets/projeto-portao.webp"]
};
const dialog=one("#detail-dialog"),content=one("#dialog-content");
function element(tag,text,cls){
  const node=document.createElement(tag);
  if(text)node.textContent=text;
  if(cls)node.className=cls;
  return node;
}
function openDetail(title,description,image,label){
  const body=element("div","","dialog-inner"),heading=element("h3",title);
  heading.id="dialog-title";dialog.setAttribute("aria-labelledby",heading.id);
  body.append(element("p",label,"eyebrow"),heading,element("p",description));
  content.replaceChildren();
  if(image){
    const photo=element("img","","dialog-img");photo.src=image;photo.alt=title;content.append(photo);
  }else{
    const action=element("a","Conversar sobre esta solução","button gold");
    action.href=wa("Olá! Gostaria de conversar com a JJ sobre "+title.toLowerCase()+".");
    action.target="_blank";action.rel="noopener";body.append(action);
  }
  content.append(body);dialog.showModal();
}
all("[data-service]").forEach(b=>b.addEventListener("click",()=>openDetail(...services[b.dataset.service],null,"Soluções JJ")));
all("[data-project]").forEach(b=>b.addEventListener("click",()=>openDetail(...projects[b.dataset.project],"Galeria de projetos")));
one
