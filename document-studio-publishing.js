/* Bright Minds paged publishing orchestration */
window.BrightMindsPublisher = {
  async paginate(article, target) {
    if (!window.Paged || !window.Paged.Previewer) throw new Error("The page-layout engine did not load. Check your connection and reload Document Studio.");
    if (window.MathJax?.startup?.promise) await window.MathJax.startup.promise;
    if (window.MathJax?.typesetPromise) await window.MathJax.typesetPromise([article]);
    if (document.fonts?.ready) await document.fonts.ready;
    const images = [...article.querySelectorAll("img")];
    await Promise.all(images.map(img => img.complete ? Promise.resolve() : new Promise(resolve => { img.onload=resolve; img.onerror=resolve; })));
    target.innerHTML = "";
    // Paged.js expects the source tree to have a live DOM parent while it
    // measures and fragments content. Keep it attached off-screen rather
    // than passing a detached article (which can trigger null.children).
    const staging = document.createElement("div");
    staging.setAttribute("aria-hidden", "true");
    staging.style.cssText = "position:fixed;left:-100000px;top:0;width:210mm;visibility:hidden;pointer-events:none;z-index:-1;contain:layout style;";
    staging.appendChild(article);
    document.body.appendChild(staging);
    try {
      const previewer = new window.Paged.Previewer();
      const flow = await previewer.preview(article, ["./document-studio-print.css"], target);
      return flow;
    } finally {
      if (staging.isConnected) staging.remove();
    }
  },
  async print(target) {
    const pages = target.querySelector(".pagedjs_pages");
    if (!pages) throw new Error("Generate the paginated preview before exporting.");
    const frame = document.createElement("iframe");
    frame.title = "Bright Minds print document";
    frame.style.cssText = "position:fixed;left:-12000px;top:0;width:210mm;height:297mm;border:0";
    document.body.appendChild(frame);
    const doc = frame.contentDocument;
    const copiedStyles = [...document.head.querySelectorAll("style,link[rel=stylesheet]")].map(node => node.outerHTML).join("\\n");
    doc.open();
    doc.write('<!doctype html><html lang="en"><head><meta charset="utf-8"><base href="'+location.href.replace(/[^/]*$/, '')+'"><link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@500;600;700;800&display=swap" rel="stylesheet">'+copiedStyles+'<style>@page{size:A4;margin:0}html,body{margin:0!important;padding:0!important;background:#fff!important;-webkit-print-color-adjust:exact!important;print-color-adjust:exact!important}.pagedjs_pages{display:block!important}.pagedjs_page{margin:0!important;box-shadow:none!important;break-after:page!important}.pagedjs_page:last-child{break-after:auto!important}.pagedjs_pagebox{box-shadow:none!important}</style></head><body></body></html>');
    doc.close();
    doc.body.appendChild(doc.importNode(pages, true));
    if (doc.fonts?.ready) await doc.fonts.ready;
    await new Promise(resolve => setTimeout(resolve, 350));
    const cleanup = () => { if (frame.isConnected) frame.remove(); };
    frame.contentWindow.addEventListener("afterprint", cleanup, {once:true});
    setTimeout(cleanup, 120000);
    frame.contentWindow.focus();
    frame.contentWindow.print();
  }
};
