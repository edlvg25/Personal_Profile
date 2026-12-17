// PORTFOLIO CONTENT
// You can edit your profile and artworks from the "EDIT PORTFOLIO" button.
// Changes are stored in this browser. Export a backup before clearing browser data.
const DEFAULT_PROFILE={
 name:"Your Name",
 role:"Artist, image-maker, and collector of little details.",
 bio:"I make art to give ideas somewhere to live. My practice moves between drawing and painting, with a soft spot for expressive lines, layered colour, and the happy accidents that happen along the way.",
 location:"Laguna, Philippines",
 interests:"Illustration · Painting · Visual storytelling",
 education:"Add your school / course",
 availability:"Commissions · Collaborations · Creative projects",
 portrait:"",
 email:"hello@example.com",
 socials:{facebook:"",instagram:"",tiktok:""}
};
const DEFAULT_ARTWORKS=[
 {id:"sample-1",title:"A Study in Bloom",medium:"Watercolor",date:"March 2026",description:"A soft study of colour, transparency, and loose botanical forms. Replace this sample with one of your own works.",image:"",placeholder:"Bloom",tone:""},
 {id:"sample-2",title:"The Quiet Gesture",medium:"Pen",date:"February 2026",description:"An exercise in line, movement, and expressive marks. Replace this sample with one of your own works.",image:"",placeholder:"Gesture",tone:"alt"},
 {id:"sample-3",title:"After the Golden Hour",medium:"Acrylic",date:"January 2026",description:"A colour-led painting exploring warm light and layered surfaces. Replace this sample with one of your own works.",image:"",placeholder:"Golden hour",tone:"gold"},
 {id:"sample-4",title:"Portrait No. 01",medium:"Pencil",date:"December 2025",description:"A graphite study focused on observation, value, and detail. Replace this sample with one of your own works.",image:"",placeholder:"Portrait",tone:"alt"},
 {id:"sample-5",title:"Fragments",medium:"Charcoal",date:"November 2025",description:"A study in shadow, texture, and contrast. Replace this sample with one of your own works.",image:"",placeholder:"Fragments",tone:""}
];
const MEDIUMS=[
 {name:"Pencil",symbol:"✎",note:"Graphite / studies",description:"Quiet lines, careful shading, and the beauty of starting with a blank page."},
 {name:"Charcoal",symbol:"〰",note:"Tone / texture",description:"A little mess, a lot of atmosphere. Explore studies built from shadow, movement, and texture."},
 {name:"Watercolor",symbol:"❋",note:"Pigment / flow",description:"Transparent layers, unexpected blooms, and colour that has a mind of its own."},
 {name:"Pen",symbol:"✒",note:"Line / detail",description:"Fine marks, tiny details, and drawings where every line has a part to play."},
 {name:"Acrylic",symbol:"✳",note:"Colour / layers",description:"Bold colour, layered surfaces, and experiments that refuse to stay quiet."}
];
let profile={...DEFAULT_PROFILE},artworks=DEFAULT_ARTWORKS.map(a=>({...a}));
let currentMedium="Pencil",visibleWorks=[],activeIndex=0,editingImage="",editingPortrait="";
const DB_NAME="AtelierPortfolioDB",DB_VERSION=1,STORE="assets";
function openDB(){return new Promise((resolve,reject)=>{const req=indexedDB.open(DB_NAME,DB_VERSION);req.onupgradeneeded=()=>{if(!req.result.objectStoreNames.contains(STORE))req.result.createObjectStore(STORE);};req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error);});}
async function assetPut(key,dataUrl){if(!dataUrl)return;try{const db=await openDB();await new Promise((res,rej)=>{const tx=db.transaction(STORE,"readwrite");tx.objectStore(STORE).put(dataUrl,key);tx.oncomplete=res;tx.onerror=()=>rej(tx.error);});db.close();}catch(e){console.warn("Could not save image asset",e);}}
async function assetGet(key){try{const db=await openDB();const value=await new Promise((res,rej)=>{const tx=db.transaction(STORE,"readonly");const req=tx.objectStore(STORE).get(key);req.onsuccess=()=>res(req.result||"");req.onerror=()=>rej(req.error);});db.close();return value;}catch(e){return "";}}
async function assetDelete(key){try{const db=await openDB();await new Promise((res,rej)=>{const tx=db.transaction(STORE,"readwrite");tx.objectStore(STORE).delete(key);tx.oncomplete=res;tx.onerror=()=>rej(tx.error);});db.close();}catch(e){}}
function fileToDataURL(file){return new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.onerror=reject;reader.readAsDataURL(file);});}
function saveData(){localStorage.setItem("atelierProfile",JSON.stringify(profile));localStorage.setItem("atelierArtworks",JSON.stringify(artworks));}
async function loadData(){
 try{const p=JSON.parse(localStorage.getItem("atelierProfile")||"null");if(p)profile={...DEFAULT_PROFILE,...p};const a=JSON.parse(localStorage.getItem("atelierArtworks")||"null");if(a)artworks=a;}catch(e){console.warn("Using default portfolio data",e);}
 if(profile.portraitAsset)profile.portrait=await assetGet(profile.portraitAsset);
 for(const work of artworks){if(work.imageAsset)work.image=await assetGet(work.imageAsset);}
}
const setText=(selector,value)=>{const el=document.querySelector(selector);if(el)el.textContent=value??"";};
function safeSocialUrl(value){
 const raw=String(value||"").trim();
 if(!raw)return "#";
 return /^https:\/\//i.test(raw) ? raw : (/^http:\/\//i.test(raw) ? raw.replace(/^http:/i,"https:") : "https://"+raw.replace(/^\/+/, ""));
}
function applyProfile(){
 setText('[data-edit="name"]',profile.name);setText('[data-edit="role"]',profile.role);setText('[data-edit="bio"]',profile.bio);
 setText('[data-edit="location"]',profile.location);setText('[data-edit="interests"]',profile.interests);
 setText('[data-edit="education"]',profile.education);setText('[data-edit="availability"]',profile.availability);
 const email=document.getElementById("emailLink");email.textContent=profile.email+" ↗";email.href="mailto:"+profile.email;
 const socials=profile.socials||{};
 const socialItems=[["facebook","Facebook"],["instagram","Instagram"],["tiktok","TikTok"]]
   .filter(([key])=>socials[key]&&socials[key].trim())
   .map(([key,label])=>`<a class="social-pill social-${key}" href="${safeSocialUrl(socials[key])}" target="_blank" rel="noopener noreferrer">${label} <span aria-hidden="true">↗</span></a>`);
 document.getElementById("socialLinks").innerHTML=socialItems.join("");
 const img=document.getElementById("artistPortrait"),placeholder=document.getElementById("portraitPlaceholder");
 if(profile.portrait){img.src=profile.portrait;img.hidden=false;placeholder.hidden=true;}else{img.hidden=true;placeholder.hidden=false;}
}
function renderMediums(){
 const host=document.getElementById("mediumCards");
 host.innerHTML=MEDIUMS.map((m,i)=>{const count=artworks.filter(w=>w.medium===m.name).length;return `<button class="medium-card" data-medium="${m.name}"><span class="medium-number">0${i+1} / MATERIAL</span><span class="medium-symbol" aria-hidden="true">${m.symbol}</span><span><h3>${m.name}</h3><p>${m.note}</p><small class="medium-count">${String(count).padStart(2,"0")} ${count===1?"WORK":"WORKS"}</small></span><span class="medium-arrow">↗</span></button>`;}).join("");
 host.querySelectorAll("button").forEach(btn=>btn.addEventListener("click",()=>openMediumRoom(btn.dataset.medium)));
}
function openMediumRoom(name){
 currentMedium=name;const medium=MEDIUMS.find(m=>m.name===name);
 document.getElementById("roomKicker").textContent=`THE ${name.toUpperCase()} COLLECTION`;
 document.getElementById("roomTitle").innerHTML=`${name} <i>${name==="Pencil"?"studies.":name==="Charcoal"?"in contrast.":name==="Watercolor"?"in motion.":name==="Pen"?"& precision.":"in colour."}</i>`;
 document.getElementById("roomDescription").textContent=medium.description;
 visibleWorks=chronological(artworks.filter(w=>w.medium===name));
 document.getElementById("roomCount").textContent=`${String(visibleWorks.length).padStart(2,"0")} ${visibleWorks.length===1?"PIECE":"PIECES"}`;
 renderRoomGallery();document.body.classList.add("room-open");document.getElementById("mediumRoom").setAttribute("aria-hidden","false");window.scrollTo({top:0,behavior:"smooth"});
}
function closeMediumRoom(){document.body.classList.remove("room-open");document.getElementById("mediumRoom").setAttribute("aria-hidden","true");window.scrollTo({top:0,behavior:"smooth"});}
function visual(work){if(work.image)return `<img src="${work.image}" alt="${escapeHTML(work.title)}" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'"><div class="art-placeholder ${work.tone||''}" style="display:none">${escapeHTML(work.placeholder||"Artwork")}</div>`;return `<div class="art-placeholder ${work.tone||''}">${escapeHTML(work.placeholder||"Artwork")}</div>`;}
function escapeHTML(s=""){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function dateSortValue(value){
 const raw=String(value||"").trim();
 if(!raw)return Number.MAX_SAFE_INTEGER;
 // Prefer an exact ISO date when supplied.
 const iso=raw.match(/^(\\d{4})-(\\d{1,2})-(\\d{1,2})$/);
 if(iso)return new Date(+iso[1],+iso[2]-1,+iso[3]).getTime();
 // Month + year (e.g. "December 2025" or "Dec 2025").
 const monthYear=raw.match(/^([A-Za-z]+)[,\\s]+(\\d{4})$/);
 if(monthYear){
   const monthNames=["january","february","march","april","may","june","july","august","september","october","november","december"];
   const m=monthNames.findIndex(n=>n.startsWith(monthYear[1].toLowerCase()));
   if(m>=0)return new Date(+monthYear[2],m,1).getTime();
 }
 // Year-only entries and other browser-readable date strings.
 if(/^\\d{4}$/.test(raw))return new Date(+raw,0,1).getTime();
 const parsed=Date.parse(raw);
 return Number.isNaN(parsed)?Number.MAX_SAFE_INTEGER:parsed;
}
function chronological(items){return [...items].sort((a,b)=>dateSortValue(a.date)-dateSortValue(b.date)||String(a.title||"").localeCompare(String(b.title||"")));}
function showEditorNotice(message){
 let toast=document.getElementById("editorToast");
 if(!toast){toast=document.createElement("div");toast.id="editorToast";toast.className="editor-toast";document.body.appendChild(toast);}
 toast.textContent=message;toast.classList.add("visible");
 clearTimeout(showEditorNotice.timer);showEditorNotice.timer=setTimeout(()=>toast.classList.remove("visible"),2600);
}
function renderRoomGallery(){
 const host=document.getElementById("roomGrid");
 if(!visibleWorks.length){host.innerHTML=`<p class="empty-note">No ${currentMedium} works have been added yet. Open Edit Portfolio → Artworks to add the first piece to this collection.</p>`;return;}
 host.innerHTML=visibleWorks.map((w,i)=>`<article class="art-card collage-item collage-${(i%9)+1}" tabindex="0" role="button" aria-label="Open ${escapeHTML(w.title)}" data-index="${i}" style="animation-delay:${i*.07}s"><div class="art-thumb">${visual(w)}<div class="art-overlay">Turn the page ↗</div></div><div class="art-caption"><h3>${escapeHTML(w.title)}</h3><span>${escapeHTML(w.medium)}</span></div><p class="art-sub">${escapeHTML(w.date)}</p></article>`).join("");
 host.querySelectorAll(".art-card").forEach(card=>{const open=()=>openArtwork(+card.dataset.index);card.addEventListener("click",open);card.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();open();}});});
}
function openArtwork(index){
 activeIndex=index;const w=visibleWorks[index];document.getElementById("modalImage").innerHTML=visual(w);
 setText("#modalMedium",w.medium);setText("#modalTitle",w.title);setText("#modalDate",w.date);setText("#modalDescription",w.description);
 setText("#modalIndex",`WORK ${String(index+1).padStart(2,"0")} / ${String(visibleWorks.length).padStart(2,"0")}`);
 const modal=document.getElementById("artModal");modal.classList.add("open");modal.setAttribute("aria-hidden","false");document.body.style.overflow="hidden";
}
function closeModal(){const modal=document.getElementById("artModal");modal.classList.remove("open");modal.setAttribute("aria-hidden","true");document.body.style.overflow="";}
function stepArtwork(dir){if(visibleWorks.length)openArtwork((activeIndex+dir+visibleWorks.length)%visibleWorks.length);}
function openEditor(){
 document.getElementById("editorBackdrop").classList.add("open");document.getElementById("editorBackdrop").setAttribute("aria-hidden","false");document.body.style.overflow="hidden";fillProfileForm();renderArtworkEditorList();
}
function closeEditor(){document.getElementById("editorBackdrop").classList.remove("open");document.getElementById("editorBackdrop").setAttribute("aria-hidden","true");document.body.style.overflow="";}
function fillProfileForm(){
 const map={editName:"name",editRole:"role",editBio:"bio",editLocation:"location",editEducation:"education",editInterests:"interests",editAvailability:"availability",editEmail:"email"};
 for(const [id,key] of Object.entries(map))document.getElementById(id).value=profile[key]||"";
 const socials=profile.socials||{};
 document.getElementById("editFacebook").value=socials.facebook||"";
 document.getElementById("editInstagram").value=socials.instagram||"";
 document.getElementById("editTiktok").value=socials.tiktok||"";
}
function renderArtworkEditorList(){
 const host=document.getElementById("artworkEditorList");
 if(!artworks.length){host.innerHTML='<p class="editor-empty">Your archive is waiting for its first artwork.</p>';return;}
 const ordered=chronological(artworks);
 document.getElementById("artworkEditorCount").textContent=`${artworks.length} ${artworks.length===1?"work":"works"} in your archive · oldest to newest`;
 host.innerHTML=ordered.map(w=>`<div class="editor-art-row"><div class="editor-art-thumb">${w.image?`<img src="${w.image}" alt="">`:"✳"}</div><div class="editor-art-copy"><b>${escapeHTML(w.title)}</b><span>${escapeHTML(w.medium)} · ${escapeHTML(w.date)}</span></div><button class="editor-small-button" data-edit-art="${w.id}">EDIT</button><button class="editor-delete-button" data-delete-art="${w.id}" aria-label="Delete ${escapeHTML(w.title)}">×</button></div>`).join("");
 host.querySelectorAll("[data-edit-art]").forEach(b=>b.addEventListener("click",()=>editArtwork(b.dataset.editArt)));
 host.querySelectorAll("[data-delete-art]").forEach(b=>b.addEventListener("click",()=>deleteArtwork(b.dataset.deleteArt)));
}
function showArtworkForm(){document.getElementById("artworkForm").classList.add("visible");document.getElementById("artworkForm").scrollIntoView({behavior:"smooth",block:"nearest"});}
function resetArtworkForm(){document.getElementById("editArtworkId").value="";["artTitle","artDate","artDescription"].forEach(id=>document.getElementById(id).value="");document.getElementById("artMedium").value="Pencil";document.getElementById("artImage").value="";editingImage="";document.getElementById("artFormHeading").textContent="A new addition";document.getElementById("artworkForm").classList.remove("visible");}
function editArtwork(id){
 const w=artworks.find(x=>x.id===id);if(!w)return;document.getElementById("editArtworkId").value=id;document.getElementById("artTitle").value=w.title;document.getElementById("artMedium").value=w.medium;document.getElementById("artDate").value=w.date;document.getElementById("artDescription").value=w.description;document.getElementById("artImage").value="";editingImage=w.image||"";document.getElementById("artFormHeading").textContent="Refine this piece";showArtworkForm();
}
async function deleteArtwork(id){if(!confirm("Remove this artwork from your portfolio?"))return;const w=artworks.find(x=>x.id===id);if(w?.imageAsset)await assetDelete(w.imageAsset);artworks=artworks.filter(x=>x.id!==id);saveData();renderArtworkEditorList();renderMediums();if(document.body.classList.contains("room-open"))openMediumRoom(currentMedium);showEditorNotice("Artwork removed from the archive.");}
async function saveArtwork(){
 const id=document.getElementById("editArtworkId").value||("work-"+Date.now());
 const old=artworks.find(w=>w.id===id);const file=document.getElementById("artImage").files[0];
 let image=editingImage,imageAsset=old?.imageAsset||"";
 if(file){image=await fileToDataURL(file);imageAsset="art-"+id;await assetPut(imageAsset,image);}
 const item={id,title:document.getElementById("artTitle").value.trim(),medium:document.getElementById("artMedium").value,date:document.getElementById("artDate").value.trim(),description:document.getElementById("artDescription").value.trim(),image,imageAsset,placeholder:"Your artwork",tone:""};
 if(!item.title||!item.date||!item.description){alert("Please add a title, date, and description.");return;}
 if(old)artworks=artworks.map(w=>w.id===id?item:w);else artworks.unshift(item);
 saveData();resetArtworkForm();renderArtworkEditorList();renderMediums();
 if(document.body.classList.contains("room-open"))openMediumRoom(currentMedium);
 showEditorNotice(old?"Artwork updated — your archive is refreshed.":"Artwork added — your archive is refreshed.");
}
async function saveProfile(){
 const keys={name:"editName",role:"editRole",bio:"editBio",location:"editLocation",education:"editEducation",interests:"editInterests",availability:"editAvailability",email:"editEmail"};
 for(const [key,id] of Object.entries(keys))profile[key]=document.getElementById(id).value.trim();
 profile.socials={
   facebook:document.getElementById("editFacebook").value.trim(),
   instagram:document.getElementById("editInstagram").value.trim(),
   tiktok:document.getElementById("editTiktok").value.trim()
 };
 const file=document.getElementById("editPortrait").files[0];
 if(file){const data=await fileToDataURL(file);profile.portraitAsset="profile-portrait";profile.portrait=data;await assetPut(profile.portraitAsset,data);}
 saveData();applyProfile();showEditorNotice("Profile details saved and updated.");
}
async function exportBackup(){
 const exportData={profile,artworks,exportedAt:new Date().toISOString()};
 const blob=new Blob([JSON.stringify(exportData,null,2)],{type:"application/json"});
 const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download="atelier-portfolio-backup.json";a.click();URL.revokeObjectURL(url);
}
function switchEditorTab(tabId){
 document.querySelectorAll(".editor-tab").forEach(b=>b.classList.toggle("active",b.dataset.tab===tabId));
 document.querySelectorAll(".editor-pane").forEach(p=>p.classList.toggle("active",p.id===tabId));
}
async function init(){
 await loadData();applyProfile();renderMediums();
 document.getElementById("year").textContent=new Date().getFullYear();
 document.getElementById("openEditor").addEventListener("click",openEditor);
 document.getElementById("closeEditor").addEventListener("click",closeEditor);
 document.getElementById("editorBackdrop").addEventListener("click",e=>{if(e.target.id==="editorBackdrop")closeEditor();});
 document.querySelectorAll(".editor-tab").forEach(b=>b.addEventListener("click",()=>switchEditorTab(b.dataset.tab)));
 document.getElementById("saveProfile").addEventListener("click",saveProfile);
 document.getElementById("newArtwork").addEventListener("click",()=>{resetArtworkForm();showArtworkForm();});
 document.getElementById("cancelArtwork").addEventListener("click",resetArtworkForm);
 document.getElementById("saveArtwork").addEventListener("click",saveArtwork);
 document.getElementById("exportPortfolio").addEventListener("click",exportBackup);
 document.getElementById("modalClose").addEventListener("click",closeModal);
 document.getElementById("modalPrev").addEventListener("click",()=>stepArtwork(-1));
 document.getElementById("modalNext").addEventListener("click",()=>stepArtwork(1));
 document.getElementById("artModal").addEventListener("click",e=>{if(e.target.id==="artModal")closeModal();});
 document.addEventListener("keydown",e=>{if(e.key==="Escape"){if(document.getElementById("artModal").classList.contains("open"))closeModal();else if(document.getElementById("editorBackdrop").classList.contains("open"))closeEditor();}if(document.getElementById("artModal").classList.contains("open")&&e.key==="ArrowLeft")stepArtwork(-1);if(document.getElementById("artModal").classList.contains("open")&&e.key==="ArrowRight")stepArtwork(1);});
 document.getElementById("roomBackBottom").addEventListener("click",closeMediumRoom);
 document.getElementById("messageForm").addEventListener("submit",e=>{
  e.preventDefault();
  const form=e.currentTarget;
  if(!form.reportValidity())return;
  const d=new FormData(form);
  const fields=[
    ["Name",d.get("name")],["Email",d.get("email")],["Inquiry",d.get("type")],
    ["Intended use",d.get("use")],["Size / format",d.get("size")],["Estimated budget",d.get("budget")],
    ["Ideal deadline",d.get("deadline")],["Reference link",d.get("reference")],["Creative brief",d.get("message")]
  ].filter(([,value])=>value&&String(value).trim());
  const subject=encodeURIComponent(`${d.get("type")} — ${d.get("name")}`);
  const body=encodeURIComponent(fields.map(([label,value])=>`${label}:\n${value}`).join("\n\n"));
  window.location.href=`mailto:${profile.email}?subject=${subject}&body=${body}`;
});
 const menu=document.getElementById("menuToggle"),nav=document.getElementById("navLinks");menu.addEventListener("click",()=>nav.classList.toggle("open"));nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>nav.classList.remove("open")));
}
init();
