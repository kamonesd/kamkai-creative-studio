const projects = [
["Warriors of the Night","Story World","A fantasy world of guardians, kingdoms and characters.","art-blue","assets/Moonlit Knight Over a Gothic Kingdom.png"],
["Chronicles of the Baker’s Son","Story World","An ongoing fantasy saga with an expanding cast and mythology.","art-violet","assets/BAKERS SON v2.jpg"],
["Original Music & Songwriting","Music","Original songs, lyrics and musical ideas from the studio.","art-red","assets/breaking dragon.png"],
["AI Art Design","AI Art & Design","Original AI-assisted artwork and visual design from the studio.","art-gold","assets/Glassfigureine.webp"],
["Kam K.AI Studio Identity","AI Art & Design","The dragon emblem and visual identity of the creative studio.","art-gold","assets/dragon opacity60.webp"],
["Character & Cinematic Art","AI Art & Design","Original character imagery and cinematic visual experiments.","art-violet","assets/female-warrior-portrait.webp"],
["The Knight’s Spirit","AI Art & Design","A knight-themed visual from the studio’s fantasy artwork collection.","art-blue","assets/knights-spirit-sunset.png"],
["Creative Experiments","Creative Project","A space for visual ideas, playful concepts and works in progress.","art-red","assets/midair-ice-cream-mishap.png"],
["Creative Experiments","Creative Project","An experimental character concept exploring AI-generated form and visual design.","art-violet","assets/anim female robot.jpg"],
["What to Eat","Creative Project","A playful visual concept exploring food, presentation and creative design.","art-red","assets/what to eat.webp"],
["AI Visual Study","Creative Project","An additional visual experiment from the studio’s growing collection of AI-assisted artwork.","art-gold","assets/watermarked_img_18061436950301607753.webp"],
["Kids of the Kingdoms","Story World","A look at the younger generation growing up across the kingdoms.","art-violet","assets/kids of the kingdoms.jpg"],
["Lilith & Baker’s Son","Story World","A character moment from the Chronicles of the Baker’s Son.","art-violet","assets/lilitt_bakerson.webp"],
["Doughminators","Creative Project","A playful character concept from the studio’s creative experiments.","art-gold","assets/mini doghminators.jpg"],
["Missing Dad","Creative Project","A personal creative piece exploring the absence of a father.","art-violet","assets/missing dad.webp"]
];
const card = p => `<article class="work-card"><div class="work-art ${p[3]||''}">${p[4] ? `<img src="${p[4]}" alt="${p[0]} artwork" loading="lazy">` : `<span class="art-placeholder">K<span>✦</span>K</span>`}</div><div class="work-meta"><small>${p[1]}</small><h3>${p[0]}</h3><p>${p[2]}</p></div></article>`;
document.querySelector("#selected-grid").innerHTML = projects.slice(0,6).map(card).join("");
let activeFilter="All work", shown=9;
const grid=document.querySelector("#archive-grid"), search=document.querySelector("#search"), more=document.querySelector("#load-more");
function render(){
 const q=search.value.trim().toLowerCase();
 const filtered=projects.filter(p=>(activeFilter==="All work"||p[1]===activeFilter)&&p.slice(0,3).join(" ").toLowerCase().includes(q));
 grid.innerHTML=filtered.slice(0,shown).map(card).join("")||'<p class="form-note">No matching work found.</p>';
 more.style.display=filtered.length>shown?"flex":"none";
}
document.querySelectorAll(".filter").forEach(b=>b.addEventListener("click",()=>{document.querySelectorAll(".filter").forEach(x=>x.classList.remove("active"));b.classList.add("active");activeFilter=b.dataset.filter;shown=9;render()}));
search.addEventListener("input",()=>{shown=projects.length;render()});
more.addEventListener("click",()=>{shown+=6;render()});render();
const toggle=document.querySelector(".menu-toggle"), nav=document.querySelector(".main-nav");
toggle.addEventListener("click",()=>{nav.classList.toggle("open");toggle.setAttribute("aria-expanded",nav.classList.contains("open"))});
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");toggle.setAttribute("aria-expanded","false");toggle.setAttribute("aria-label","Open navigation")}));
document.addEventListener("keydown",e=>{if(e.key==="Escape"){nav.classList.remove("open");toggle.setAttribute("aria-expanded","false");toggle.setAttribute("aria-label","Open navigation")}});
toggle.addEventListener("click",()=>toggle.setAttribute("aria-label",nav.classList.contains("open")?"Close navigation":"Open navigation"));
document.querySelector("#brief-form").addEventListener("submit",async e=>{
 e.preventDefault();
 const d=new FormData(e.target);
 const brief=[
   "KAM K.AI CREATIVE STUDIO — PROJECT IDEA",
   "",
   "Name: "+d.get("name"),
   "Email: "+d.get("email"),
   "Direction: "+d.get("type"),
   "",
   "Idea:",
   d.get("brief")||""
 ].join("\n");
 const note=document.querySelector("#form-note");
 try{
   await navigator.clipboard.writeText(brief);
   note.textContent="Your brief has been copied. You can now paste it into a message. Nothing has been sent.";
 }catch(err){
   const area=document.createElement("textarea");
   area.value=brief;area.setAttribute("readonly","");area.style.position="fixed";area.style.opacity="0";
   document.body.appendChild(area);area.select();
   const copied=document.execCommand("copy");area.remove();
   note.textContent=copied?"Your brief has been copied. You can now paste it into a message. Nothing has been sent.":"Copy was blocked by the browser. Please select and copy your brief manually.";
 }
});
document.querySelector("#login-button").addEventListener("click",()=>document.querySelector("#login-note").textContent="Secure authentication has not been connected yet. This is a visual prototype, not a working account sign-in.");
document.querySelector("#google-login").addEventListener("click",()=>document.querySelector("#login-note").textContent="Google sign-in will be connected during the secure authentication setup.");
document.querySelector("#forgot").addEventListener("click",e=>{e.preventDefault();document.querySelector("#login-note").textContent="Password recovery will be connected with the authentication provider."});
document.querySelector("#register").addEventListener("click",e=>{e.preventDefault();document.querySelector("#login-note").textContent="Account registration will be enabled when secure authentication is configured."});
