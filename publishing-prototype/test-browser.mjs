import { chromium } from "playwright";
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join, normalize } from "node:path";
import { resolve } from "node:path";

const root=resolve("publishing-prototype");
const types={".html":"text/html; charset=utf-8",".css":"text/css; charset=utf-8",".js":"text/javascript; charset=utf-8"};
const server=createServer(async(req,res)=>{
 try{
  const path=normalize(decodeURIComponent((req.url||"/").split("?")[0]));
  const file=join(root,path==="/"?"index.html":path.replace(/^\/+?/,""));
  if(!file.startsWith(root)){res.writeHead(403).end();return;}
  const body=await readFile(file);
  res.writeHead(200,{"content-type":types[extname(file)]||"application/octet-stream"}).end(body);
 }catch{res.writeHead(404).end("Not found");}
});
await new Promise(resolve=>server.listen(4173,"127.0.0.1",resolve));
const browser=await chromium.launch({headless:true});
try{
 const page=await browser.newPage({viewport:{width:1440,height:1000},deviceScaleFactor:1});
 page.on("pageerror",e=>console.error("PAGE ERROR:",e.message));
 page.on("console",m=>{if(m.type()==="error")console.error("CONSOLE:",m.text());});
 await page.goto("http://127.0.0.1:4173",{waitUntil:"networkidle",timeout:60000});
 await page.waitForFunction(()=>document.querySelector("#status")?.textContent.startsWith("Preview ready"),{timeout:60000});
 const desktop=await page.evaluate(()=>({
  pages:document.querySelectorAll("#preview .pagedjs_page").length,
  math:document.querySelectorAll("#preview mjx-container").length,
  pageSizes:[...document.querySelectorAll("#preview .pagedjs_page")].slice(0,3).map(p=>({w:Math.round(p.getBoundingClientRect().width),h:Math.round(p.getBoundingClientRect().height)})),
  hasCover:!!document.querySelector("#preview .cover-page"),
  hasControls:!!document.querySelector("#preview #printBtn")
 }));
 if(desktop.pages<3)throw new Error("Expected at least three A4 pages; got "+desktop.pages);
 if(desktop.math<5)throw new Error("Mathematical expressions were not typeset.");
 if(!desktop.hasCover)throw new Error("Cover page missing.");
 await page.emulateMedia({media:"print"});
 await page.pdf({path:"publishing-prototype-preview.pdf",format:"A4",printBackground:true,preferCSSPageSize:true});
 await page.emulateMedia({media:"screen"});
 await page.setViewportSize({width:390,height:844});
 await page.waitForTimeout(1200);
 const mobile=await page.evaluate(()=>({viewport:innerWidth,documentWidth:document.documentElement.scrollWidth,pageCount:document.querySelectorAll("#preview .pagedjs_page").length}));
 console.log(JSON.stringify({desktop,mobile,pdf:"publishing-prototype-preview.pdf"},null,2));
}finally{await browser.close();server.close();}
