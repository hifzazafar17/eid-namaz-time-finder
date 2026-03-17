// scripts/generate-icons.mjs
import { createCanvas } from 'canvas'
import fs from 'fs'
import path from 'path'

function createIcon(size) {
  const canvas = createCanvas(size, size)
  const ctx = canvas.getContext('2d')

  // Background circle
  ctx.fillStyle = '#0d3321'
  ctx.beginPath()
  ctx.arc(size / 2, size / 2, size / 2, 0, Math.PI * 2)
  ctx.fill()

  // Gold ring
  ctx.strokeStyle = '#c9a84c'
  ctx.lineWidth = size * 0.04
  ctx.beginPath()
  ctx.arc(size / 2, size / 2, size / 2 - size * 0.06, 0, Math.PI * 2)
  ctx.stroke()

  // Arabic letter ع
  ctx.fillStyle = '#e8c97e'
  ctx.font = `bold ${size * 0.45}px serif`
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText('ع', size / 2, size / 2 + size * 0.03)

  return canvas.toBuffer('image/png')
}

const publicDir = path.join(process.cwd(), 'public')
if (!fs.existsSync(publicDir)) fs.mkdirSync(publicDir)

fs.writeFileSync(path.join(publicDir, 'icon-192.png'), createIcon(192))
fs.writeFileSync(path.join(publicDir, 'icon-512.png'), createIcon(512))
fs.writeFileSync(path.join(publicDir, 'favicon.ico'),  createIcon(32))

console.log('✓ Icons generated: icon-192.png, icon-512.png, favicon.ico')