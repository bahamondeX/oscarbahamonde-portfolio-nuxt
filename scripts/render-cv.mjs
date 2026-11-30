import { readFile, mkdir } from 'node:fs/promises'
import { chromium } from '@playwright/test'

const cv = JSON.parse(await readFile(new URL('../docs/cv/profile.json', import.meta.url), 'utf8'))
const publicContact = JSON.parse(await readFile(new URL('../data/public-contact.json', import.meta.url), 'utf8'))
const destination = new URL('../public/cv/', import.meta.url)
await mkdir(destination, { recursive: true })
const esc = value => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;')
const link = (href, label) => `<a href="${esc(href)}">${esc(label)}</a>`
const contact = `<p>Lima, Peru · ${link('mailto:' + publicContact.email, publicContact.email)} · ${link('tel:' + publicContact.phone, publicContact.phoneLabel)}</p><p>${link('https://oscarbahamonde.com/en', 'oscarbahamonde.com')} · ${link('https://linkedin.com/in/obahamondem', 'linkedin.com/in/obahamondem')} · ${link('https://github.com/bahamondeX', 'github.com/bahamondeX')}</p>`
const para = text => `<p>${esc(text)}</p>`
const section = (title, body) => `<section><h2>${title}</h2>${body}</section>`
const roles = items => items.map(item => {
  const [company, role, dates] = item.heading.split(' | ')
  return `<article class="role"><h3><strong>${esc(company)}</strong> | ${esc(role)} | ${esc(dates)}</h3><ul>${item.bullets.map(b => `<li>${esc(b)}</li>`).join('')}</ul></article>`
}).join('')
const projects = cv.projects.map(item => `<article class="project"><h3>${link(item.href, item.name)} | ${esc(item.label)}</h3>${para(item.body)}${item.name === 'Cauce' ? `<p>${link('https://github.com/bahamondeX/cauce', 'Source on GitHub')} · ${link('https://medium.com/@obahamonde/el-future-de-11-kb-que-encontramos-al-medir-cauce-contra-nginx-177810c52110', 'Read the benchmark write-up on Medium')}</p>` : item.name === 'Quipubase and aiofauna' ? `<p>${link('https://github.com/obahamonde/aiofauna', 'aiofauna on GitHub')}</p>` : ''}</article>`).join('')

function render(pro) {
  return `<!doctype html><html lang="en"><meta charset="utf-8"><title>${esc(cv.name)} | ${esc(cv.title)}</title>
<style>
@page{size:A4;margin:0}*{box-sizing:border-box}body{margin:0;color:#181818;font:10pt/1.36 Arial,sans-serif}
.sheet{width:210mm;height:297mm;padding:13mm 15mm;position:relative;break-inside:avoid}.sheet+.sheet{break-before:page}
h1,p,h2,h3,ul{margin:0} a{color:inherit;text-decoration:underline;text-underline-offset:1px}h1{font-size:23pt;line-height:1.06;margin-bottom:2mm}
.position{font-weight:700;font-size:12pt;margin-bottom:1.6mm}header p:not(.position){font-size:9pt}
h2{font-size:11pt;border-bottom:1px solid #777;margin-bottom:1.4mm;padding-bottom:.58mm;text-transform:uppercase;letter-spacing:.035em}
h3{font-size:10pt;margin-bottom:.5mm}section{margin-top:3.25mm}section>p+p{margin-top:.55mm}ul{padding-left:4.5mm}li{margin:.4mm 0}
.role+.role,.project+.project{margin-top:2mm}.secondary{margin-bottom:3mm}.secondary p{font-size:10pt}
.secondary h1{font-size:18pt}.pro .secondary{padding:3.5mm 6mm}footer{position:absolute;bottom:9mm;left:15mm;right:15mm;text-align:right;color:#444;font-size:8pt}
.pro{color:#172438}.pro header{padding:4.8mm 6mm;background:#102238;color:#fff;border-left:2mm solid #1d837b}.pro h1{font-size:25pt}.pro .secondary h1{font-size:18pt}.pro .position{color:#b2eee5}
.pro h2{border-color:#b4c8cf;color:#145b58}.pro .project h3 a{color:#145b58}
.metrics{display:grid;grid-template-columns:repeat(3,1fr);gap:3mm;margin-top:3mm;padding:2mm 3mm;background:#eaf4f2;border-radius:1mm;font-size:8.8pt}.metrics strong{display:block;font-size:13pt;color:#145b58}
</style><body class="${pro ? 'pro' : 'ats'}">
<div class="sheet">
<header><h1>${esc(cv.name)}</h1><p class="position">${esc(cv.title)}</p>${contact}</header>
${pro ? '<div class="metrics"><p><strong>80%</strong>less onboarding time</p><p><strong>30+</strong>production EKS clusters</p><p><strong>75%</strong>less deployment time</p></div>' : ''}
${section('Professional profile', para(cv.profile))}
${section('Technical skills', cv.skills.map(para).join(''))}
${section('Professional experience', roles(cv.roles.slice(0,4)))}
<footer>Oscar Bahamonde · 1</footer></div>
<div class="sheet">
<header class="secondary"><h1>${esc(cv.name)}</h1><p class="position">${esc(cv.title)}</p></header>
${section('Selected engineering projects', projects)}
${section('Professional experience (continued)', roles(cv.roles.slice(4)))}
${section('Earlier customer-facing and technical experience', para(cv.earlier))}
${section('Education', cv.education.map(para).join(''))}
${section('Selected certifications', para(cv.certifications))}
${section('Community, writing and recognition', para(cv.community))}
<footer>Oscar Bahamonde · 2</footer></div></body></html>`
}

const browser = await chromium.launch({ channel: 'chrome', headless: true })
try {
  const page = await browser.newPage()
  for (const style of ['Professional', 'ATS']) {
    await page.setContent(render(style === 'Professional'))
    await page.emulateMedia({ media: 'print' })
    const overlap = await page.locator('.sheet').evaluateAll(sheets => sheets.map(sheet => {
      return Math.round(sheet.querySelector('footer').getBoundingClientRect().top - sheet.querySelector('section:last-of-type').getBoundingClientRect().bottom)
    }))
    if (overlap.some(gap => gap < 8)) throw new Error(style + ' paragraph overlaps footer: ' + overlap)
    await page.pdf({ path: new URL(`Oscar_Bahamonde_${style}_2026.pdf`, destination).pathname, preferCSSPageSize: true, printBackground: true, tagged: true })
    console.log(style, 'footer clearance in px:', overlap)
  }
} finally { await browser.close() }
