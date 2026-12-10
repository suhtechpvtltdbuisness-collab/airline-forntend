import { logoSrc } from './BrandMark'

interface Receipt {
  /** The file name without .pdf. */
  file: string
  biller: string
  /** The biller's logo file, when it has been added; else its initials are drawn. */
  billerLogo?: string
  title: string
  note: string
  rows: [string, string][]
  footer: string
}

const NAVY = '#071d49'
const MUTED = '#667085'
const LINE = '#e5e7eb'
const COLOURS = ['#3d68b0', '#00852b', '#9a6200', '#071d49']
const font = (weight: number, size: number) => `${weight} ${size}px "Inter Variable", system-ui, sans-serif`

const image = (src: string) => new Promise<HTMLImageElement>((resolve, reject) => {
  const img = new Image()
  img.onload = () => resolve(img)
  img.onerror = reject
  img.src = src
})

/** Splits text into lines that fit the width. */
function wrap(ctx: CanvasRenderingContext2D, text: string, width: number) {
  const lines: string[] = []
  let line = ''
  for (const word of text.split(' ')) {
    const next = line ? `${line} ${word}` : word
    if (ctx.measureText(next).width > width && line) { lines.push(line); line = word } else line = next
  }
  return line ? [...lines, line] : lines
}

/** Draws the receipt as it looks on screen: biller logo top left, B Assured top right, then the rows. */
async function draw(receipt: Receipt) {
  await document.fonts.ready
  const W = 1240, PAD = 90, ROW = 62
  const canvas = document.createElement('canvas')
  const ctx = canvas.getContext('2d')!
  ctx.font = font(400, 26)
  const note = wrap(ctx, receipt.note, W - PAD * 2)
  ctx.font = font(400, 22)
  const footer = wrap(ctx, receipt.footer, W - PAD * 2)
  const H = 470 + note.length * 38 + receipt.rows.length * ROW + 80 + footer.length * 32
  canvas.width = W
  canvas.height = H
  ctx.fillStyle = '#fff'
  ctx.fillRect(0, 0, W, H)

  // Biller logo top left: the biller's own file, 80 px high here (40 px on screen), else its initials.
  // The name sits beside it.
  let nameX = PAD + 100
  const logo = receipt.billerLogo ? await image(receipt.billerLogo).catch(() => null) : null
  if (logo) {
    const h = 80, w = Math.min(320, (logo.naturalWidth / logo.naturalHeight) * h)
    ctx.drawImage(logo, PAD, 90, w, Math.min(h, (logo.naturalHeight / logo.naturalWidth) * w))
    nameX = PAD + w + 20
  } else {
    const initials = receipt.biller.split(/\s+/).filter((w) => /^[A-Za-z0-9]/.test(w)).slice(0, 2).map((w) => w[0].toUpperCase()).join('') || '₹'
    ctx.fillStyle = COLOURS[[...receipt.biller].reduce((sum, c) => sum + c.charCodeAt(0), 0) % COLOURS.length]
    ctx.beginPath(); ctx.arc(PAD + 40, 130, 40, 0, Math.PI * 2); ctx.fill()
    ctx.fillStyle = '#fff'; ctx.font = font(700, 30); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'
    ctx.fillText(initials, PAD + 40, 131)
  }
  ctx.fillStyle = NAVY; ctx.font = font(600, 30); ctx.textAlign = 'left'; ctx.textBaseline = 'middle'
  // Keeps the name clear of B Assured on the right.
  ctx.fillText(wrap(ctx, receipt.biller, W - PAD - 280 - nameX)[0] ?? '', nameX, 131)

  // B Assured, 130 x 120 in its fixed ratio.
  const assured = logoSrc('b-assured')
  if (assured) ctx.drawImage(await image(assured), W - PAD - 260, 60, 260, 240)

  ctx.textBaseline = 'alphabetic'
  ctx.fillStyle = NAVY; ctx.font = font(700, 40)
  ctx.fillText(receipt.title, PAD, 370)
  ctx.fillStyle = MUTED; ctx.font = font(400, 26)
  note.forEach((line, i) => ctx.fillText(line, PAD, 430 + i * 38))

  let y = 450 + note.length * 38
  for (const [label, value] of receipt.rows) {
    ctx.fillStyle = MUTED; ctx.font = font(400, 26); ctx.textAlign = 'left'
    ctx.fillText(label, PAD, y + 40)
    ctx.fillStyle = NAVY; ctx.font = font(600, 26); ctx.textAlign = 'right'
    ctx.fillText(value || 'NA', W - PAD, y + 40)
    y += ROW
    ctx.fillStyle = LINE; ctx.fillRect(PAD, y, W - PAD * 2, 2)
  }
  ctx.fillStyle = MUTED; ctx.font = font(400, 22); ctx.textAlign = 'left'
  footer.forEach((line, i) => ctx.fillText(line, PAD, y + 60 + i * 32))
  return canvas
}

/** A one page PDF that holds the picture as a JPEG. */
function pdf(jpeg: Uint8Array, width: number, height: number) {
  const pageW = 595.28
  const pageH = +(pageW * height / width).toFixed(2)
  const text = new TextEncoder()
  const parts: Uint8Array[] = []
  const offsets: number[] = []
  let size = 0
  const add = (part: string | Uint8Array) => { const bytes = typeof part === 'string' ? text.encode(part) : part; parts.push(bytes); size += bytes.length }
  const object = (n: number, body: string) => { offsets[n] = size; add(`${n} 0 obj\n${body}\nendobj\n`) }

  add('%PDF-1.4\n')
  object(1, '<< /Type /Catalog /Pages 2 0 R >>')
  object(2, '<< /Type /Pages /Kids [3 0 R] /Count 1 >>')
  object(3, `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pageW} ${pageH}] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>`)
  offsets[4] = size
  add(`4 0 obj\n<< /Type /XObject /Subtype /Image /Width ${width} /Height ${height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpeg.length} >>\nstream\n`)
  add(jpeg)
  add('\nendstream\nendobj\n')
  const content = `q ${pageW} 0 0 ${pageH} 0 0 cm /Im0 Do Q`
  object(5, `<< /Length ${content.length} >>\nstream\n${content}\nendstream`)
  const xref = size
  add(`xref\n0 6\n0000000000 65535 f \n${offsets.slice(1).map((o) => `${String(o).padStart(10, '0')} 00000 n \n`).join('')}`)
  add(`trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`)
  return new Blob(parts as BlobPart[], { type: 'application/pdf' })
}

/** Saves the receipt as a PDF file. */
export async function downloadReceipt(receipt: Receipt) {
  const canvas = await draw(receipt)
  const jpeg = await new Promise<Blob>((resolve, reject) => canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error('Could not draw the receipt'))), 'image/jpeg', 0.92))
  const url = URL.createObjectURL(pdf(new Uint8Array(await jpeg.arrayBuffer()), canvas.width, canvas.height))
  const link = document.createElement('a')
  link.href = url
  link.download = `${receipt.file}.pdf`
  link.click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}
