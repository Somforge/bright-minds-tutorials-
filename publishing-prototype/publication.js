(function(){
"use strict";
const statusEl=()=>document.getElementById("status");
const previewEl=()=>document.getElementById("preview");
function setStatus(message){if(statusEl())statusEl().textContent=message;}
function waitFor(test,label,timeout=18000){return new Promise((resolve,reject)=>{const start=Date.now();(function poll(){if(test())return resolve();if(Date.now()-start>timeout)return reject(new Error(label+" did not load. Check your internet connection and refresh."));setTimeout(poll,120);})();});}
async function render(){
 const target=previewEl(); if(!target)return;
 target.innerHTML='<div class="loading">Preparing A4 pages…</div>';setStatus("Typesetting content…");
 try{
  await waitFor(()=>window.Paged&&window.Paged.Previewer,"The page layout engine");
  await waitFor(()=>window.MathJax&&window.MathJax.startup&&window.MathJax.startup.promise,"Mathematical typesetting");
  await window.MathJax.startup.promise;
  const fragment=document.getElementById("publication").content.cloneNode(true);
  const source=document.createElement("div");source.appendChild(fragment);
  document.body.appendChild(source);
  source.style.cssText="position:absolute;left:-12000px;top:0;width:172mm;visibility:hidden;pointer-events:none";
  await window.MathJax.typesetPromise([source]);
  if(document.fonts&&document.fonts.ready)await document.fonts.ready;
  target.innerHTML="";
  const previewer=new window.Paged.Previewer();
  await previewer.preview(source,["./publication.css"],target);
  source.remove();
  const pages=target.querySelectorAll(".pagedjs_page").length;
  document.getElementById("pageCount").textContent=pages+" pages";
  setStatus("Preview ready · "+pages+" A4 pages");
  window.__bmPublishingPreview={ready:true,pages};
 }catch(error){
  console.error("Bright Minds publishing prototype:",error);
  target.innerHTML='<div class="loading error"><strong>Preview could not be prepared.</strong><p>'+escapeHtml(error.message)+'</p><button class="btn secondary" onclick="window.BrightMindsPrototype.render()">Try again</button></div>';
  setStatus("Preview error");
  window.__bmPublishingPreview={ready:false,error:error.message};
 }
}
function escapeHtml(value){return String(value).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function printDocument(){if(!previewEl().querySelector(".pagedjs_page")){setStatus("Wait for the preview to finish before printing.");return;}window.print();}
window.BrightMindsPrototype={render};
document.addEventListener("DOMContentLoaded",()=>{
 document.getElementById("refreshBtn").addEventListener("click",render);
 document.getElementById("printBtn").addEventListener("click",printDocument);
 render();
});
})();