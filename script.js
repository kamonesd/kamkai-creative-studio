const projects = [
["Bakerson","Story World","A knight keeps his vigil beneath a moon that never sets.","art-blue","assets/bakerson-moonlit-knight.png"],
["Lilitt Bakerson","Story World","The pendant she gave him is the only light left in the kingdom.","art-violet","assets/female-warrior-portrait.webp"],
["Warriors of the Night","Story World","The Night Guard defends a city that does not know it is under siege.","art-blue","assets/warriors-night-background.webp"],
["Kids of the Kingdoms","Story World","The same kingdom, seen from three feet off the ground.","art-blue","assets/five-kingdoms-atlas.png"],
["The Mini Doughminators","Story World","A gingerbread army marches on a kingdom made of dessert.","art-red",""],
["Convo Sesh","Creative Project","A conversation with the version of yourself that stayed in the room.","art-violet",""],
["What To Eat","Creative Project","Angel on one shoulder. Demon on the other. Both want tacos.","art-red","assets/midair-ice-cream-mishap.png"],
["The Kai Sigil","AI Art & Design","The studio mark: a gold dragon guarding the KK letters.","art-gold","assets/studio-dragon-logo.webp"],
["Embers of the Ninth Sky","Music","A five-track descent into the burning heavens.","art-red","assets/knights-spirit-sunset.png"],
["The Dragon's Ledger","Story World","Every debt in the realm is written in scale and gold.","art-gold","assets/dragon-breaks-water.webp"],
["Seraphine Vex","AI Art & Design","Character design for the Ninth Sky antagonist.","art-violet","assets/female-warrior-wide.webp"],
["Chrome Requiem","Music","A single about the machine that learned to grieve.","art-blue","assets/glass-figure.webp"],
["Citadel of Ash","Story World","The fall of the Ninth Sky, told in three movements.","art-red","assets/castle-in-the-sky.webp"]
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
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>nav.classList.remove("open")));
document.querySelector("#brief-form").addEventListener("submit",e=>{
 e.preventDefault();const d=new FormData(e.target);
 const subject=encodeURIComponent("Kam K.AI Creative Studio project brief — "+d.get("type"));
 const body=encodeURIComponent(`Name: ${d.get("name")}\nEmail: ${d.get("email")}\nProject: ${d.get("type")}\nTimeline: ${d.get("timeline")}\nBudget: ${d.get("budget")}\n\nBrief:\n${d.get("brief")}`);
 document.querySelector("#form-note").textContent="Your email application should open with the brief filled in. No message has been sent yet.";
 window.location.href=`mailto:?subject=${subject}&body=${body}`;
});
document.querySelector("#login-button").addEventListener("click",()=>document.querySelector("#login-note").textContent="Secure authentication has not been connected yet. This is a visual prototype, not a working account sign-in.");
document.querySelector("#google-login").addEventListener("click",()=>document.querySelector("#login-note").textContent="Google sign-in will be connected during the secure authentication setup.");
document.querySelector("#forgot").addEventListener("click",e=>{e.preventDefault();document.querySelector("#login-note").textContent="Password recovery will be connected with the authentication provider."});
document.querySelector("#register").addEventListener("click",e=>{e.preventDefault();document.querySelector("#login-note").textContent="Account registration will be enabled when secure authentication is configured."});
