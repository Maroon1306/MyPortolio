/**
 * Builds the downloadable CV: renders an HTML page per language, then prints
 * each one to A4 PDF with headless Chrome into `public/`.
 *
 *   node cv/build-cv.mjs
 */
import { execFileSync } from 'node:child_process'
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { cv, contact } from './content.mjs'

const here = dirname(fileURLToPath(import.meta.url))
const root = resolve(here, '..')
const publicDir = resolve(root, 'public')

const esc = (value) =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')

const fontCss = readFileSync(resolve(here, 'fonts.css'), 'utf8')
const css = readFileSync(resolve(here, 'cv.css'), 'utf8')

function render(data) {
  const { labels } = data
  return `<!doctype html>
<html lang="${data.lang}">
<head>
<meta charset="utf-8">
<title>${esc(contact.name)} — ${esc(data.role)}</title>
<style>${fontCss}</style>
<style>${css}</style>
</head>
<body>

<header class="head">
  <div>
    <h1>${esc(contact.name)}</h1>
    <p class="role">${esc(data.role)}</p>
  </div>
  <div class="meta">
    <div><strong>${esc(contact.location)}</strong> · ${esc(data.lang === 'fr' ? contact.remoteFr : contact.remoteEn)}</div>
    <div>${esc(contact.phone)} · WhatsApp ${esc(contact.whatsapp)}</div>
    <div>${esc(contact.email)}</div>
    <div>${esc(contact.portfolio)}</div>
    <div>${esc(contact.github)}</div>
  </div>
</header>

<div class="grid">
  <main>
    <section>
      <h2>${esc(labels.profile)}</h2>
      <p class="summary">${esc(data.summary)}</p>
    </section>

    <section>
      <h2>${esc(labels.experience)}</h2>
      ${data.experience
        .map(
          (job) => `
      <article class="job">
        <div class="job-head">
          <div>
            <h3>${esc(job.role)}</h3>
            <div class="company">${esc(job.company)}</div>
          </div>
          <div class="period">${esc(job.period)}</div>
        </div>
        <ul>${job.bullets.map((b) => `<li>${esc(b)}</li>`).join('')}</ul>
        <div class="tags">${job.stack.map((s) => `<span>${esc(s)}</span>`).join('')}</div>
      </article>`,
        )
        .join('')}
    </section>

    <section>
      <h2>${esc(labels.projects)}</h2>
      ${data.projects
        .map(
          (p) => `
      <article class="project">
        <div class="project-head">
          <h3>${esc(p.name)}</h3>
          <span class="url">${esc(p.url)}</span>
        </div>
        <p>${esc(p.desc)}</p>
        <div class="stack">${esc(p.stack)}</div>
      </article>`,
        )
        .join('')}
    </section>
  </main>

  <aside>
    <section>
      <h2>${esc(labels.skills)}</h2>
      ${data.skills
        .map(
          (group) => `
      <div class="skill-block">
        <h4>${esc(group.title)}</h4>
        <p>${esc(group.body)}</p>
      </div>`,
        )
        .join('')}
    </section>

    <section>
      <h2>${esc(labels.education)}</h2>
      ${data.education
        .map(
          (e) => `
      <div class="line-item">
        <strong>${esc(e.degree)}</strong>
        <span>${esc(e.school)}</span><br>
        <span class="period">${esc(e.period)} · ${esc(e.note)}</span>
      </div>`,
        )
        .join('')}
    </section>

    <section>
      <h2>${esc(labels.languages)}</h2>
      ${data.languages.map(([name, level]) => `<div class="kv"><span>${esc(name)}</span><span>${esc(level)}</span></div>`).join('')}
    </section>

    <section>
      <h2>${esc(labels.qualities)}</h2>
      <div class="qualities">${data.qualities.map((q) => `<span>${esc(q)}</span>`).join('')}</div>
    </section>
  </aside>
</div>

<footer class="sig">
  <span>${esc(contact.name)}</span>
  <span>${esc(contact.email)} · ${esc(contact.phone)}</span>
</footer>

</body>
</html>`
}

const chromeCandidates = [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
].filter(Boolean)

const chrome = chromeCandidates.find((p) => existsSync(p))
if (!chrome) {
  console.error('No Chrome or Edge binary found. Set CHROME_PATH and retry.')
  process.exit(1)
}

const outputs = {
  fr: 'CV-Michael-FANASINA-Developpeur-Full-Stack-FR.pdf',
  en: 'CV-Michael-FANASINA-Full-Stack-Developer-EN.pdf',
}

mkdirSync(publicDir, { recursive: true })

for (const [lang, data] of Object.entries(cv)) {
  const htmlPath = resolve(here, `cv-${lang}.html`)
  const pdfPath = resolve(publicDir, outputs[lang])
  writeFileSync(htmlPath, render(data), 'utf8')

  execFileSync(
    chrome,
    [
      '--headless=new',
      '--disable-gpu',
      '--no-sandbox',
      '--no-pdf-header-footer',
      '--virtual-time-budget=12000',
      `--print-to-pdf=${pdfPath}`,
      pathToFileURL(htmlPath).href,
    ],
    { stdio: 'inherit' },
  )

  console.log(`built ${outputs[lang]}`)
}
