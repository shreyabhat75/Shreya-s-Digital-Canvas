import { chromium } from 'playwright'
import { preview } from 'vite'
import { mkdirSync, readFileSync } from 'node:fs'
import assert from 'node:assert/strict'
import { createRequire } from 'node:module'

const require = createRequire(import.meta.url)
const axePath = require.resolve('axe-core/axe.min.js')
const server = await preview({ preview: { host: '127.0.0.1', port: 4198, open: false } })
const url = server.resolvedUrls.local[0].replace(/\/$/, '')
const browser = await chromium.launch({channel:process.env.BROWSER || 'chrome'})
const page = await browser.newPage({reducedMotion:'reduce', permissions:['clipboard-write','clipboard-read']})
page.setDefaultTimeout(8500)
const failures = []
function check(value,message) {
  if (!value) { failures.push(message); console.log('FAIL',message) }
}
page.on('pageerror',err=>check(false,err.message))
page.on('console',msg=>{ if (msg.type()==='error') check(false,msg.text().slice(0,300)) })
page.on('response',res=>{if (res.status()>=400) check(false,res.status()+' '+res.url())})
const out = process.env.CAPTURE ? 'review' : 'tmp/check'
mkdirSync(out,{recursive:true})

async function visit(path) {
  await page.goto(url+path, {waitUntil:'networkidle'})
  await page.evaluate(()=>document.fonts.ready)
}
async function audit(name) {
  await page.addScriptTag({path:axePath})
  const issues = await page.evaluate(async()=>{
    const result=await window.axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']}})
    return result.violations.map(v=>[v.id,v.nodes.length,...v.nodes.slice(0,3).map(n=>[n.target,n.failureSummary])])
  })
  check(issues.length===0,name+' accessibility '+JSON.stringify(issues))
}
const size = (width,height=940)=>page.setViewportSize({width,height})
const snap = (name,fullPage=false) => page.screenshot({
  path:out+'/'+name+'.png',fullPage,animations:'disabled',
  style:fullPage ? '.section {content-visibility:visible!important}' : '',
})
try {
  const xml=readFileSync('dist/sitemap.xml','utf8')
  const routes=Array.from(xml.matchAll(/<loc>(.*?)<\/loc>/g),m=>new URL(m[1]).pathname)
  const titles = new Set()
  for(const route of routes) {
    const html=readFileSync('dist'+route+'/index.html','utf8')
    const head=html.split('</head>')[0]
    const title=head.match(/<title>(.+?)<\/title>/)?.[1]
    check(title && !titles.has(title) && head.includes('rel="canonical"') && head.includes('og:image') && html.includes('application/ld+json'),'SEO '+route)
    titles.add(title)
    await size(1440,1000)
    await visit(route)
    console.log('Testing',route,await page.title())
    check(await page.locator('h1').count()===1,'heading '+route)
    check(await page.locator('link[rel=canonical]').count()===1,'unique canonical '+route)
    check(await page.locator('a[target=_blank]:not([rel*=noopener])').count()===0,'safe links')
    const missing=await page.evaluate(async()=>{
      const missing=[]
      for(const a of document.links) {
        if(a.origin===location.origin && a.pathname===location.pathname && a.hash && !document.getElementById(a.hash.slice(1))) missing.push(a.href)
      }
      await Promise.all([...document.images].map(async image=>{
        image.loading='eager'
        try {await image.decode()} catch { missing.push(image.src) }
      }))
      return missing
    })
    check(!missing.length,'missing assets or anchors '+JSON.stringify(missing))
    await audit(route)
    if (route==='/') {
      await snap('desktop')
      await snap('portfolio',true)
      const style='.site-header,.skip {visibility:hidden!important}'
      await page.locator('#projects').screenshot({path:out+'/projects.png',style})
      await page.locator('#research').screenshot({path:out+'/research.png',style})
      await page.evaluate(()=>window.scrollTo(0,0))
    } else {
      await snap(route.split('/').pop(),true)
    }
    if (route==='/recruiter') {
      const print=await page.pdf({path:'tmp/recruiter-print.pdf',preferCSSPageSize:true})
      const pages=print.toString('latin1').match(/\/Type\s*\/Page\b/g)?.length
      console.log('Recruiter print pages',pages)
      check(pages===1,'recruiter print pages '+pages)
    }
    await page.locator('.theme-btn').click()
    check(await page.locator('html').getAttribute('data-theme')==='light','light theme')
    await page.waitForTimeout(320)
    if (route==='/') await snap('light')
    await audit(route+' light')
    await page.reload({ waitUntil:'networkidle' })
    check(await page.locator('html').getAttribute('data-theme')==='light','theme persistence')
    await page.locator('.theme-btn').click()
    await page.evaluate(()=>window.scrollTo(0,0))
    for(const w of [320,375,390,430,640,768,960,1024,1280,1440,1920]) {
      await size(w,w===390 ? 1050:920)
      const overflow=await page.evaluate(()=>[document.documentElement.scrollWidth-innerWidth,
        [...document.querySelectorAll('h1,h2,h3,h4,.btn,.intro,.role,.tags,.project-links,.nav-inner')].filter(el=>el.scrollWidth>el.clientWidth+2).map(el=>el.className || el.localName)])
      check(overflow[0]<=0 && !overflow[1].length,route+' '+w+' overflow '+JSON.stringify(overflow))
      if (w===390 && route==='/') {
        await snap('mobile')
        await snap('mobile-full',true)
        await audit('mobile')
        await page.locator('.cta a.primary').click()
        await page.waitForTimeout(200)
        const distance=await page.locator('#projects').evaluate(el=>el.getBoundingClientRect().top)
        check(distance>=65 && distance<105,'mobile jump to projects '+distance)
        await visit('/')
      }
      if(w===768 && route==='/') await snap('tablet')
    }
  }
  await size(1440)
  await visit('/')
  await page.keyboard.press('Tab')
  check(await page.locator('.skip').evaluate(el=>el===document.activeElement),'skip link keyboard')
  await page.keyboard.press('Enter')
  check(await page.locator('main').evaluate(el=>el===document.activeElement),'skip target')
  for(const link of await page.locator('.desktop-nav a').all()) {
    const id=await link.getAttribute('href')
    await link.click()
    await page.waitForTimeout(140)
    check(await link.getAttribute('aria-current')==='location','active section '+id)
    check(await page.locator(id).evaluate(el=>el.getBoundingClientRect().top>=document.querySelector('header').offsetHeight-1),'header offset '+id)
  }
  await page.getByRole('button',{name:'Copy Email'}).click()
  await page.getByText('Email copied').waitFor()
  check(await page.evaluate(()=>navigator.clipboard.readText())===await page.locator('.address').textContent(),'copy email')
  await page.locator('footer .text-link').click()
  for (const node of await page.locator('.node').all()) {
    await node.click()
    check(new URL(page.url()).hash===await node.getAttribute('href'),'orbit link')
    await page.locator('.logo').click()
  }
  await page.evaluate(()=>window.scrollTo(0,1500))
  await page.locator('.logo').click()
  await page.waitForFunction(()=>window.scrollY===0)
  const resume=await page.locator('.cta a[target]').getAttribute('href')
  const res=await page.request.get(url+resume)
  check(res.ok() && (await res.body()).slice(0,5).toString()==='%PDF-','public PDF')
  const [view]=await Promise.all([page.waitForEvent('popup'),page.locator('.cta a[target]').click()])
  await view.waitForLoadState('domcontentloaded')
  check(view.url().endsWith(resume),'resume popup '+view.url())
  await view.close()
  for (const link of ['.nav-resume','#contact a[download]','.recruit a[download]']) {
    if(link.startsWith('.recruit')) await page.locator('.recruit-link').click()
    const [download]=await Promise.all([page.waitForEvent('download'),page.locator(link).click()])
    check(download.suggestedFilename()===resume.split('/').pop() && await download.failure()===null,'download '+link)
  }
  await page.locator('.back-link').click()
  await page.locator('.cta .primary').click()
  await page.locator('.feature .case-link').first().click()
  for(const route of routes.filter(r=>r.startsWith('/projects/'))) {
    check(new URL(page.url()).pathname===route,'project navigation '+route)
    check(await page.locator('link[rel=canonical]').evaluate(el=>new URL(el.href).pathname)===route,'SPA metadata')
    await page.locator('.case-nav a').last().click()
  }
  await page.locator('.back-link').click()
  await size(375,800)
  const menu=page.locator('.hamburger')
  await menu.focus()
  await page.keyboard.press('Enter')
  await page.keyboard.press('Tab')
  check(await page.locator('#mobile-nav a').first().evaluate(el=>el===document.activeElement),'mobile keyboard focus')
  await page.keyboard.press('Escape')
  check(await menu.evaluate(el=>el===document.activeElement),'menu Escape')
  await page.waitForTimeout(240)
  await menu.click()
  await page.locator('#mobile-nav [href="#research"]').click()
  await page.locator('#mobile-nav').waitFor({state:'hidden'})
  check(page.url().endsWith('#research'),'mobile navigation')
  console.log('Checked',routes.length,'routes, 11 viewport widths, two themes, keyboard, links, clipboard, print and PDF.')
  assert.equal(failures.length,0,'QA checks failed')
} finally {
  await browser.close()
  server.httpServer.close()
}
