/* =====================================================================
   EDIT EVERYTHING HERE  –  put your images/files in an "assets" folder
   next to this file and reference them like "assets/photo.jpg"
   ===================================================================== */
const CONFIG = {
  name: "Ashlee Faith Sayoto",
  role: "Backend Developer · Freelancer · Mentor",
  brand: "Sayoto · SVGA",
  photo: "assets/photo.jpg",              // framed photo on the wall (leave "" for placeholder)
  phone: "+63 936 956 4055",
  email: "ashleefaithsayoto.it@gmail.com",
  stickyNote: "Call me!<br>+63 938 367 3347<br><u>get in touch →</u>",
  socials: [
    {label:"GitHub", url:"https://github.com/ashleefaithsayotoit-cloud"},
    {label:"LinkedIn", url:"https://www.linkedin.com/in/ashlee-faith-sayoto-20a42a432/"},
    {label:"Facebook", url:"https://www.facebook.com/profile.php?id=61586511876210"}
  ],
  readme: "Welcome to my desktop! Double-click the icons to explore my work. Everything here is editable in the CONFIG block of index.html.",
  about: {
    photo: "assets/about.jpg",
    text: ["Hi, I'm Ashlee, a backend developer based in the Philippines.",
           "I build web apps, freelance for clients, and mentor aspiring developers."],
    skills: ["JavaScript","TypeScript","Node.js","PHP","Laravel","MySQL","MongoDB","Git"]
  },
  resume: { file: "assets/resume.pdf", summary: "Download my latest resume below.",
    jobs: [{when:"2022 – Present", title:"Freelance Backend Developer", desc:"Websites and systems for local and international clients."},
           {when:"2020 – 2022", title:"Junior Developer", desc:"Company name here."}] },
  projects: [
    {title:"Project One", desc:"Short description of what it does.", image:"assets/project1.jpg", link:"https://example.com", tags:["React","Node"]},
    {title:"Project Two", desc:"Short description of what it does.", image:"assets/project2.jpg", link:"https://example.com", tags:["Laravel","MySQL"]}
  ],
  services: [
    {icon:"🌐", title:"Web Development", desc:"Responsive, fast websites."},
    {icon:"⚙️", title:"Custom Systems", desc:"Inventory, booking, POS, dashboards."},
    {icon:"🎓", title:"Mentoring", desc:"1-on-1 coaching for new developers."}
  ],
  achievements: [
    {year:"2024", title:"Hackathon Finalist", desc:"What you did.", image:""},
    {year:"2023", title:"Certification", desc:"Issuer name.", image:""}
  ],
  files: [                                   // "My Computer" – any downloadable files
    {name:"Resume.pdf", file:"assets/resume.pdf"},
    {name:"Certificate.pdf", file:"assets/certificate.pdf"}
  ],
  apps: [                                    // "My Apps" – live apps you built
    {icon:"📱", name:"App One", url:"https://example.com"},
    {icon:"🛒", name:"App Two", url:"https://example.com"}
  ]
};

/* ======================= engine (no need to edit) ======================= */
const $=s=>document.querySelector(s), esc=s=>String(s??"").replace(/[&<>]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;"}[c]));
const img=(src,cls="")=>src?`<img class="${cls}" src="${esc(src)}" alt="" onerror="this.remove()">`:"";
const C=CONFIG;
const chips=a=>`<div class="chips">${(a||[]).map(t=>`<span>${esc(t)}</span>`).join("")}</div>`;
const lnk=(u,t)=>`<a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}</a>`;

const APPS={
 computer:{icon:"🖥️",title:"My Computer",html:()=>`<h2>My Files</h2>${C.files.map(f=>`<a class="file" href="${esc(f.file)}" download>📄 ${esc(f.name)}</a>`).join("")}`},
 apps:{icon:"💾",title:"My Apps",html:()=>`<h2>My Apps</h2>${C.apps.map(a=>`<a class="file" href="${esc(a.url)}" target="_blank" rel="noopener">${a.icon} ${esc(a.name)}</a>`).join("")}`},
 guestbook:{icon:"📖",title:"Guestbook",html:()=>{
   const L=gb();return `<h2>Sign my guestbook</h2><input id="gbn" placeholder="Your name"><textarea id="gbm" rows="3" placeholder="Leave a message"></textarea><button class="btn" onclick="signGb()">Sign</button><div id="gbl" style="margin-top:12px">${gbHtml(L)}</div>`}},
 readme:{icon:"📝",title:"readme.txt",html:()=>`<p style="font-family:monospace">${esc(C.readme)}</p>`},
 about:{icon:"👤",title:"About Me",html:()=>`<div class="row">${img(C.about.photo,"me")}<div><h2>${esc(C.name)}</h2>${C.about.text.map(t=>`<p>${esc(t)}</p>`).join("")}</div></div><h3>Skills</h3>${chips(C.about.skills)}`},
 resume:{icon:"📜",title:"Resume",html:()=>`<h2>Resume</h2><p>${esc(C.resume.summary)}</p>${C.resume.jobs.map(j=>`<div class="card"><b>${esc(j.title)}</b><br><small>${esc(j.when)}</small><p>${esc(j.desc)}</p></div>`).join("")}<a class="file" href="${esc(C.resume.file)}" download>⬇️ Download resume</a>`},
 achievements:{icon:"🏆",title:"Achievements",html:()=>`<h2>Achievements</h2>${C.achievements.map(a=>`<div class="card"><b>🏆 ${esc(a.title)}</b> <small>(${esc(a.year)})</small><p>${esc(a.desc)}</p>${img(a.image)}</div>`).join("")}`},
 projects:{icon:"📁",title:"Projects",html:()=>`<h2>Projects</h2>${C.projects.map(p=>`<div class="card">${img(p.image)}<b>${esc(p.title)}</b><p>${esc(p.desc)}</p>${chips(p.tags)}${p.link?lnk(p.link,"View project →"):""}</div>`).join("")}`},
 services:{icon:"🛠️",title:"What I Do",html:()=>`<h2>What I Do</h2>${C.services.map(s=>`<div class="card"><b>${s.icon} ${esc(s.title)}</b><p>${esc(s.desc)}</p></div>`).join("")}`},
 contact:{icon:"✉️",title:"Contact",html:()=>`<h2>Get in touch</h2><p>📞 ${lnk("tel:"+C.phone.replace(/\s/g,""),C.phone)}</p><p>✉️ ${lnk("mailto:"+C.email,C.email)}</p>${C.socials.map(s=>`<p>🔗 ${lnk(s.url,s.label)}</p>`).join("")}`}
};
const ORDER=["computer","apps","guestbook","readme","about","resume","achievements","projects","services","contact"];

// guestbook (stored in this browser only)
function gb(){try{return JSON.parse(localStorage.getItem("gb")||"[]")}catch(e){return[]}}
function gbHtml(L){return L.length?L.map(m=>`<div class="card"><b>${esc(m.n)}</b><p>${esc(m.m)}</p></div>`).join(""):"<p>No entries yet.</p>"}
function signGb(){const n=$("#gbn").value.trim(),m=$("#gbm").value.trim();if(!n||!m)return;const L=gb();L.unshift({n,m});try{localStorage.setItem("gb",JSON.stringify(L))}catch(e){}$("#gbl").innerHTML=gbHtml(L);$("#gbm").value=""}

// build UI
$("#icons").innerHTML=ORDER.map(k=>`<button class="icon" ondblclick="openWin('${k}')" onclick="if(matchMedia('(pointer:coarse),(max-width:700px)').matches)openWin('${k}')"><i>${APPS[k].icon}</i>${esc(APPS[k].title.replace(".txt",".txt"))}</button>`).join("");
$("#menu").innerHTML=ORDER.map(k=>`<button onclick="openWin('${k}')">${APPS[k].icon} ${esc(APPS[k].title)}</button>`).join("");
$("#npName").textContent=C.name;$("#npRole").textContent=C.role;$("#brand").textContent=C.brand;
$("#sticky").innerHTML=C.stickyNote;document.title=C.name+" – Portfolio";
if(C.photo){const i=new Image();i.src=C.photo;i.alt=C.name;i.onload=()=>{$("#photoFrame").textContent="";$("#photoFrame").append(i)}}
$("#startBtn").onclick=e=>{e.stopPropagation();$("#menu").classList.toggle("open")};
document.addEventListener("click",()=>$("#menu").classList.remove("open"));
const tick=()=>$("#clock").textContent=new Date().toLocaleTimeString([],{hour:"numeric",minute:"2-digit"});tick();setInterval(tick,3e4);

// window manager
let z=10,n=0;const wins={};
function openWin(k){
  $("#menu").classList.remove("open");
  if(wins[k]){front(k);return}
  const a=APPS[k],w=document.createElement("div");w.className="win";
  w.innerHTML=`<div class="bar"><span>${a.icon} ${esc(a.title)}</span><button aria-label="Close">✕</button></div><div class="body">${a.html()}</div>`;
  const sc=$("#screen");sc.append(w);
  w.style.left=(20+n*22)%120+"px";w.style.top=(14+n*22)%80+"px";n++;
  w.querySelector("button").onclick=()=>closeWin(k);
  w.addEventListener("pointerdown",()=>front(k));
  drag(w,w.querySelector(".bar"));
  const t=document.createElement("button");t.className="tb";t.textContent=a.title;t.onclick=()=>front(k);$("#tasks").append(t);
  wins[k]={w,t};front(k);
}
function front(k){Object.values(wins).forEach(o=>o.t.classList.remove("on"));const o=wins[k];o.w.style.zIndex=++z;o.t.classList.add("on")}
function closeWin(k){wins[k].w.remove();wins[k].t.remove();delete wins[k]}
function drag(w,h){
  h.addEventListener("pointerdown",e=>{
    if(e.target.tagName==="BUTTON"||innerWidth<=700)return;
    const sx=e.clientX-w.offsetLeft,sy=e.clientY-w.offsetTop,sc=$("#screen");
    const mv=ev=>{w.style.left=Math.max(0,Math.min(sc.clientWidth-60,ev.clientX-sx))+"px";w.style.top=Math.max(0,Math.min(sc.clientHeight-60,ev.clientY-sy))+"px"};
    const up=()=>{removeEventListener("pointermove",mv);removeEventListener("pointerup",up)};
    addEventListener("pointermove",mv);addEventListener("pointerup",up);
  });
}
