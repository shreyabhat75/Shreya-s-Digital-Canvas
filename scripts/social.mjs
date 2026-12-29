import { chromium } from 'playwright'
import { preview } from 'vite'

const server = await preview({preview:{host:'127.0.0.1',port:4279}})
const browser = await chromium.launch({channel:process.env.BROWSER || 'chrome'})
try {
  const page = await browser.newPage({viewport:{width:1200,height:630},reducedMotion:'reduce'})
  await page.goto(server.resolvedUrls.local[0],{waitUntil:'networkidle'})
  await page.addStyleTag({content:`
  .site-header,.description,.connect,.cta,.metrics,.section,.contact,footer,.greeting{display:none}
  .hero-main{height:630px;padding:0;width:1060px}
  .intro h1{margin-top:0;font-size:62px}
  .statement{font-size:42px}
  .roles{margin-top:28px}
  .orbit{width:110%}
  `})
  await page.evaluate(()=>document.fonts.ready)
  await page.screenshot({path:'public/social.png'})
} finally {
  await browser.close()
  server.httpServer.close()
}
