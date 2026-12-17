const cfg=window.SITE_CONFIG||{};
const wa=(cfg.whatsapp||"03097153253").replace(/\D/g,"").replace(/^0/,"92");
document.getElementById("wa-float").href=`https://wa.me/${wa}`;
const social=[["Facebook",cfg.facebook],["Instagram",cfg.instagram],["TikTok",cfg.tiktok],["YouTube",cfg.youtube]].filter(x=>x[1]);
document.getElementById("social-links").innerHTML=social.map(([n,u])=>`<a href="${u}" target="_blank" rel="noopener">${n}</a>`).join("");
document.getElementById("admission-form").addEventListener("submit",async e=>{
 e.preventDefault();const f=new FormData(e.currentTarget);const data=Object.fromEntries(f.entries());
 const status=document.getElementById("form-status");status.textContent="Preparing your WhatsApp enquiry…";
 try{const r=await fetch("/api/admissions",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(data)});if(!r.ok)throw new Error("Could not save enquiry");}
 catch(err){/* WhatsApp fallback still works if the API is not deployed yet. */}
 const msg=`Admission Enquiry - The Leads Academy%0AStudent: ${encodeURIComponent(data.student_name)}%0AFather: ${encodeURIComponent(data.father_name)}%0APhone: ${encodeURIComponent(data.phone)}%0AClass: ${encodeURIComponent(data.class_name)}%0ACity: ${encodeURIComponent(data.city||"-")}%0AMessage: ${encodeURIComponent(data.message||"-")}`;
 status.textContent="WhatsApp is opening. Press Send to deliver your enquiry.";
 window.open(`https://wa.me/${wa}?text=${msg}`,"_blank","noopener");
});
async function loadPublic(){try{const r=await fetch("/api/public");if(!r.ok)return;const d=await r.json();
 if(d.settings){const s=d.settings;document.title=(s.academy_name||"The Leads Academy")+" | "+(s.tagline||"");document.querySelectorAll(".brand").forEach(x=>x.innerHTML=`${esc(s.academy_name||"The Leads Academy")}<small>${esc(s.tagline||"")}</small>`);document.getElementById("address").textContent=s.address||"";document.getElementById("phone-link").textContent=s.phone||"";document.getElementById("phone-link").href="tel:"+((s.phone||"").replace(/\s/g,""));const n=(s.whatsapp||"").replace(/\D/g,"").replace(/^0/,"92");document.getElementById("wa-float").href="https://wa.me/"+n;const links=[["Facebook",s.facebook],["Instagram",s.instagram],["TikTok",s.tiktok],["YouTube",s.youtube]].filter(x=>x[1]);document.getElementById("social-links").innerHTML=links.map(([a,b])=>`<a href="${esc(b)}" target="_blank" rel="noopener">${a}</a>`).join("");}
 if(d.courses?.length)document.getElementById("courses-list").innerHTML=d.courses.map(c=>`<article class="card"><h3>${esc(c.title)}</h3><p class="muted">${esc(c.description||"")}</p></article>`).join("");
 if(d.notices?.length)document.getElementById("notices-list").innerHTML=d.notices.map(n=>`<article class="card notice"><h3>${esc(n.title)}</h3><p class="muted">${esc(n.body)}</p></article>`).join("");
 }catch(e){}}
function esc(s){return String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
loadPublic();
