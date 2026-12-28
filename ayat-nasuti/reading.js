(function(){
"use strict";
const root=document.documentElement,key="ayat-reading-prefs-v1";
const defaults={font:"sahel",size:"normal",theme:"cream"};
let p={...defaults};
try{const stored=JSON.parse(localStorage.getItem(key)||"{}");for(const k of Object.keys(defaults))if(({font:["sahel","vazir","naskh"],size:["small","normal","large"],theme:["cream","dark","system"]})[k].includes(stored[k]))p[k]=stored[k]}catch(e){}
const tg=window.Telegram&&window.Telegram.WebApp;
function apply(){
 root.dataset.readingFont=p.font;root.dataset.readingSize=p.size;
 if(p.theme==="dark"||(p.theme==="system"&&(tg?tg.colorScheme==="dark":window.matchMedia&&matchMedia("(prefers-color-scheme: dark)").matches)))root.dataset.theme="dark";
 else delete root.dataset.theme;
 try{localStorage.setItem(key,JSON.stringify(p))}catch(e){}
 if(tg){try{const dark=root.dataset.theme==="dark";if(tg.setBackgroundColor)tg.setBackgroundColor(dark?"#211b16":"#f5eddd");if(tg.setHeaderColor)tg.setHeaderColor(dark?"#211b16":"#f5eddd")}catch(e){}}
}
function init(){
 const app=document.getElementById("app"),fa=root.lang!=="en";let dialog,lastFocus;
 const texts=fa?{heading:"تنظیمات مطالعه",font:"فونت متن",size:"اندازهٔ متن",theme:"رنگ صفحه",close:"تمام",sample:"در این روایت، داوود در برابر شائول از پوشیدن زره سر باز می‌زند.",verse:"خداوند شبان من است؛ محتاج به هیچ چیز نخواهم بود."}:{heading:"Reading settings",font:"Reading font",size:"Text size",theme:"Page color",close:"Done",sample:"David refuses to wear Saul’s armor.",verse:"The Lord is my shepherd."};
 const options={font:[["sahel","ساحل"],["vazir","وزیرمتن"],["naskh","نسخ"]],size:fa?[["small","کوچک"],["normal","معمولی"],["large","بزرگ"]]:[["small","Small"],["normal","Normal"],["large","Large"]],theme:fa?[["cream","کرم"],["dark","شب"],["system","سیستم"]]:[["cream","Cream"],["dark","Night"],["system","System"]]};
 function refresh(){dialog.querySelectorAll("[data-pref]").forEach(b=>b.setAttribute("aria-pressed",String(p[b.dataset.pref]===b.dataset.value)))}
 function close(){dialog.hidden=true;if(lastFocus&&lastFocus.isConnected)lastFocus.focus()}
 function open(btn){lastFocus=btn;if(!dialog){dialog=document.createElement("div");dialog.className="reading-dialog";dialog.hidden=true;dialog.innerHTML='<section class="reading-panel" role="dialog" aria-modal="true" aria-labelledby="reading-title"><h2 id="reading-title">'+texts.heading+'</h2>'+Object.keys(options).filter(k=>fa||k==="theme").map(k=>'<label>'+texts[k]+'</label><div class="reading-options">'+options[k].map(([v,t])=>'<button type="button" data-pref="'+k+'" data-value="'+v+'" aria-pressed="false">'+t+'</button>').join("")+'</div>').join("")+'<div class="reading-preview">'+texts.sample+'<div class="reading-preview-verse">'+texts.verse+'</div></div><button type="button" class="reading-close">'+texts.close+'</button></section>';document.body.append(dialog);dialog.addEventListener("click",e=>{const b=e.target.closest("[data-pref]");if(b){p[b.dataset.pref]=b.dataset.value;apply();refresh()}else if(e.target===dialog||e.target.closest(".reading-close"))close()});document.addEventListener("keydown",e=>{if(!dialog.hidden&&e.key==="Escape")close();if(!dialog.hidden&&e.key==="Tab"){const buttons=[...dialog.querySelectorAll("button")],first=buttons[0],last=buttons[buttons.length-1];if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}}})}refresh();dialog.hidden=false;dialog.querySelector("button").focus()}
 function ensure(){const verse=/^#\/v\//.test(location.hash);if(verse){const v=app.querySelector(".prose");if(v)v.classList.add("daily-verse-text")}
 const area=app.querySelector(".story-actions,.home-tools")||(verse?app.querySelector(".backrow"):null);if(area&&!area.querySelector(".reading-toggle")){const b=document.createElement("button");b.type="button";b.className="reading-toggle";b.textContent=fa?"آا · تنظیمات مطالعه":"Aa · Reading settings";b.addEventListener("click",()=>open(b));area.append(b)}}
 apply();ensure();new MutationObserver(ensure).observe(app,{childList:true,subtree:true});
 if(tg&&tg.onEvent)tg.onEvent("themeChanged",()=>{if(p.theme==="system")apply()});
 if(window.matchMedia){const m=matchMedia("(prefers-color-scheme: dark)");if(m.addEventListener)m.addEventListener("change",()=>{if(p.theme==="system")apply()})}
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();
