// Bake the projected trefoil at build-design time. No WebGL or per-frame mesh work in the page.
import { chromium } from 'playwright'
import { writeFileSync } from 'node:fs'
const browser = await chromium.launch({ channel: process.env.BROWSER || 'chrome' })
const page = await browser.newPage()
const images = await page.evaluate(() => {
  const {sin, cos, PI, hypot, pow, max, min} = Math
  const twopi = PI * 2
  const canvas = document.createElement('canvas')
  const size = 2048
  canvas.height = canvas.width = size
  const ctx = canvas.getContext('2d')
  const unit = p => p.map(x => x / hypot(...p))
  const cross = ([a,b,c],[x,y,z]) => [b*z-c*y,c*x-a*z,a*y-b*x]
  function curve(t) {
    const x = sin(t)+2*sin(2*t), y = cos(t)-2*cos(2*t), z = -1.18*sin(3*t)
    const a = -0.3, b = 0.28, v = y*cos(b)-z*sin(b)
    return [x*cos(a)-v*sin(a),x*sin(a)+v*cos(a),y*sin(b)+z*cos(b)]
  }
  const rings=550, strands=84
  const points = Array.from({length:rings},(_,i) => {
    const t = twopi*i/rings
    const p = curve(t)
    const direction = unit(curve(t+0.001).map((x,j) => x-p[j]))
    const m = unit(cross(direction,[0,0,1])), n = cross(m,direction)
    return Array.from({length:strands},(_,j) => {
      const u = twopi*j/strands + 3*t + 0.6*sin(4*t)
      const r = 0.70 + 0.11*cos(3*t+1)+0.045*sin(6*u-15*t)
      const shift = m.map((a,k)=>a*cos(u)+n[k]*sin(u))
      const [x,y,z] = p.map((a,k)=>a+r*shift[k])
      const blue = (1+sin(t*3+1.9+0.7*cos(u)))/2
      const green = pow((1+cos(t*2-2+0.6*sin(u)))/2,3)
      const light = 0.86+0.28*z+0.17*sin(u-2*t)
      const shine = pow(max(0,cos(2*u+t*3)),8)*0.34
      const color = [64+72*blue-58*green,113+118*green-16*blue,260].map(h=>min(255,max(12,Math.round(h*light+shine*182))))
      return { x,y,z,color }
    })
  })
  const all = points.flat()
  const range = k => {const v=all.map(p=>p[k]);return [min(...v),max(...v)]}
  const [l,r]=range('x'), [a,b]=range('y')
  const scale=size*0.958/max(r-l,b-a)
  for (const p of all) {
    p.x=(p.x-(r+l)/2)*scale+size/2
    p.y=(p.y-(a+b)/2)*scale+size/2
  }
  const projected = []
  points.forEach((row,i) => row.forEach((p,j) => {
    const next=points[(i+1)%rings], k=(j+1)%strands
    const q=next[j], s=next[k], v=row[k]
    projected.push({p,q,s,v,z:(p.z+q.z+s.z+v.z)/4,j})
  }))
  projected.sort((u,v) => u.z-v.z)
  ctx.lineJoin='round'
  ctx.lineCap='round'
  for(const {p,q,s,v,z,j} of projected) {
    ctx.beginPath()
    ctx.moveTo(p.x,p.y); ctx.lineTo(q.x,q.y); ctx.lineTo(s.x,s.y); ctx.lineTo(v.x,v.y);ctx.closePath()
    ctx.fillStyle='rgb(9,14,37)'
    ctx.fill()
    ctx.strokeStyle='rgba('+p.color.join(',')+','+(0.065+0.01*z)+')'
    ctx.lineWidth=2.5
    ctx.stroke()
    ctx.beginPath()
    ctx.moveTo(p.x,p.y);ctx.lineTo(q.x,q.y)
    ctx.strokeStyle='rgba('+p.color.join(',')+','+(j%5===0 ? 0.99:0.80)+')'
    ctx.lineWidth=j%5===0 ? 4.2 : 2.8
    ctx.stroke()
  }
  return [440,600,1200].map(w=>{
    const out=document.createElement('canvas')
    out.width=out.height=w
    const c=out.getContext('2d')
    c.imageSmoothingQuality='high'
    c.drawImage(canvas,0,0,w,w)
    return [w,out.toDataURL('image/webp', w === 440 ? 0.68 : 0.77).split(',')[1]]
  })
})
for (const [size,base64] of images) writeFileSync('public/knot-'+size+'.webp',Buffer.from(base64,'base64'))
await browser.close()
