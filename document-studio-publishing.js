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
    staging.style.cssText = "position:absolute;left:-100000px;top:0;width:210mm;visibility:visible;pointer-events:none;z-index:-1;display:block;";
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
    // Print the current document rather than a hidden iframe. Android Chrome
    // can route iframe printing through the parent page and include editor UI.
    const printPanel = target.closest(".panel");
    if (!printPanel) throw new Error("The publication preview panel could not be located.");
    printPanel.classList.add("bm-print-panel");
    document.body.classList.add("bm-printing");
    const cleanup = () => {
      document.body.classList.remove("bm-printing");
      printPanel.classList.remove("bm-print-panel");
    };
    window.addEventListener("afterprint", cleanup, { once: true });
    await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    window.focus();
    window.print();
    // Android print services do not consistently dispatch afterprint.
    setTimeout(cleanup, 120000);
  }
};
