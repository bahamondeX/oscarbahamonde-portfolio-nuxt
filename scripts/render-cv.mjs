import { readFile, mkdir, writeFile } from 'node:fs/promises'
import { chromium } from '@playwright/test'
import { pathToFileURL } from 'node:url'
import { resolve, sep } from 'node:path'

const cv = JSON.parse(await readFile(new URL('../docs/cv/profile.json', import.meta.url), 'utf8'))
const publicContact = JSON.parse(await readFile(new URL('../data/public-contact.json', import.meta.url), 'utf8'))
const portrait = 'data:image/webp;base64,' + (await import('sharp').then(({default: sharp}) => sharp(new URL('../public/images/oscar-portrait.jpg', import.meta.url).pathname).resize(288, 288, {fit:'cover', position:'attention'}).webp({quality:86}).toBuffer())).toString('base64')
const destination = process.env.CV_OUTPUT_DIR
  ? pathToFileURL(resolve(process.env.CV_OUTPUT_DIR) + sep)
  : new URL('../public/cv/', import.meta.url)
await mkdir(destination, { recursive: true })
const esc = value => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;')
const link = (href, label) => `<a href="${esc(href)}">${esc(label)}</a>`
const contact = `<p>Lima, Peru · ${link('mailto:' + publicContact.email, publicContact.email)} · ${link('tel:' + publicContact.phone, publicContact.phoneLabel)}</p><p>${link('https://oscarbahamonde.com/en', 'oscarbahamonde.com')} · ${link('https://linkedin.com/in/obahamondem', 'linkedin.com/in/obahamondem')} · ${link('https://github.com/bahamondeX', 'github.com/bahamondeX')}</p>`
const para = text => `<p>${esc(text)}</p>`
const metrics = /\b(?:[0-9]+%|[0-9]+\+|150 engineering hours\/month)/
function marked(text, pro) {
  const escaped = esc(text)
  if (!pro) return escaped
  return escaped.replace(new RegExp(metrics.source, 'g'), m => `<strong>${m}</strong>`)
}
const skill = text => {
  const pos = text.indexOf(':')
  return pos < 0 ? para(text) : `<p><strong>${esc(text.slice(0,pos+1))}</strong>${esc(text.slice(pos+1))}</p>`
}
const section = (title, body) => `<section><h2>${title}</h2>${body}</section>`
const roles = (items, pro) => items.map(item => {
  const [company, role, dates] = item.heading.split(' | ')
  return `<article class="role"><h3><strong>${esc(company)}</strong> | ${esc(role)} | ${esc(dates)}</h3><ul>${item.bullets.map(b => `<li>${marked(b, pro)}</li>`).join('')}</ul></article>`
}).join('')
const projects = pro => cv.projects.map(item => `<article class="project"><h3>${link(item.href, item.name)} | ${esc(item.label)}</h3><p>${marked(item.body, pro)}</p>${item.name === 'Cauce' ? `<p>${link('https://github.com/bahamondeX/cauce', 'Source on GitHub')} · ${link('https://medium.com/@obahamonde/el-future-de-11-kb-que-encontramos-al-medir-cauce-contra-nginx-177810c52110', 'Read the benchmark write-up on Medium')}</p>` : item.name === 'Quipubase and aiofauna' ? `<p>${link('https://github.com/obahamonde/aiofauna', 'aiofauna on GitHub')}</p>` : ''}</article>`).join('')

function render(pro) {
  return `<!doctype html><html lang="en"><meta charset="utf-8"><title>${esc(cv.name)} | ${esc(cv.title)}</title>
<style>
@page{size:A4;margin:12mm 15mm 13mm}*{box-sizing:border-box}body{margin:0;color:#181818;font:9.9pt/1.34 Arial,Helvetica,sans-serif;font-kerning:none;font-variant-ligatures:none}
h1,p,h2,h3,ul{margin:0} a{color:inherit;text-decoration:underline;text-underline-offset:1px}h1{font-size:23pt;line-height:1.06;margin-bottom:2mm}
.position{font-weight:700;font-size:12pt;margin-bottom:1.5mm}header p:not(.position){font-size:9pt}
h2{font-size:11pt;border-bottom:1px solid #778293;margin-bottom:1.5mm;padding-bottom:.6mm;text-transform:uppercase;letter-spacing:.035em;break-after:avoid}
h3{font-size:10pt;margin-bottom:.45mm;break-after:avoid}section{margin-top:3mm}section>p+p{margin-top:.75mm}ul{padding-left:4.4mm}li{margin:.45mm 0}
article{break-inside:avoid}.role+.role,.project+.project{margin-top:2mm}p,li{orphans:2;widows:2}
header,.whole{break-inside:avoid}.earlier{margin-top:2.5mm}
.ats{font-family:Helvetica,sans-serif}.ats .earlier{break-before:page}
.pro{color:#0f172a}.pro header{display:flex;gap:5mm;align-items:center;padding:3mm 0 4mm;border-bottom:1px solid #a9c0b9}
.pro .portrait{display:block;flex:0 0 25mm;width:25mm;height:25mm;object-fit:cover;object-position:center;border-radius:50%;border:1mm solid #d9eee6}
.pro h1{font-size:24pt}.pro .position,.pro h2,.pro .project h3 a{color:#11664f}.pro .project h3 a{text-decoration-thickness:1px}
.pro h2{border-color:#9bbeb2}.pro article strong{color:#124d3c}.pro .position{letter-spacing:.015em}
</style><body class="${pro?'pro':'ats'}"><main>
<header>${pro ? `<img class="portrait" alt="" src="${portrait}">` : ''}<div><h1>${esc(cv.name)}</h1><p class="position">${esc(cv.title)}</p>${contact}</div></header>
${section('Professional profile', para(cv.profile))}
${section('Technical skills', cv.skills.map(skill).join(''))}
${section('Professional experience', roles(pro ? cv.roles : cv.roles.filter(r => !r.heading.startsWith('IN PLAIN ENGLISH | Freelance Technical Writer')), pro) + `<article class="earlier"><h3>Earlier Customer-Facing &amp; Technical Experience</h3>${para(cv.earlier)}</article>`)}
${section('Selected engineering projects', projects(pro))}
<div class="whole">
${section('Education', cv.education.map(para).join(''))}
${section('Selected certifications', para(cv.certifications))}
${section('Community, writing &amp; recognition', para(cv.community))}
</div></main></body></html>`
}

const browser = await chromium.launch({ channel: 'chrome', headless: true })
try {
  const page = await browser.newPage()
  for (const style of process.env.CV_ONLY === 'ATS' ? ['ATS'] : ['Professional', 'ATS']) {
    const html = render(style === 'Professional')
    if (style === 'Professional' && process.env.CV_CANVA_HTML)
      await writeFile(process.env.CV_CANVA_HTML, html)
    await page.setContent(html, { waitUntil:'load' })
    await page.emulateMedia({media:'print'})
    await page.pdf({ path: new URL(`Oscar_Bahamonde_${style}_2026.pdf`, destination).pathname, preferCSSPageSize: true, printBackground: true, tagged: true })
  }
} finally { await browser.close() }
