import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { DEFAULT_CMS } from '../src/cms/defaultContent.js'
import { render } from '../dist-server/entry-server.js'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dist = path.join(root, 'dist')
const site = 'https://ferro.works'
const cms = DEFAULT_CMS
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')
fs.writeFileSync(path.join(dist, 'index.ssr.html'), template)

const clean = value => String(value || '').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim()
const escape = value => String(value ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const slug = (item, index = 0) => String(item.slug || item.id || item.title || `project-${index + 1}`).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')
const isoDate = value => {
  const source = String(value || '')
  if (/^\d{4}-\d{2}-\d{2}/.test(source)) return source.slice(0, 10)
  const months = { januari: 1, februari: 2, maart: 3, april: 4, mei: 5, juni: 6, juli: 7, augustus: 8, september: 9, oktober: 10, november: 11, december: 12 }
  const match = /^(\d{1,2})\s+([a-z]+)\s+(\d{4})$/i.exec(source.trim())
  return match && months[match[2].toLowerCase()] ? `${match[3]}-${String(months[match[2].toLowerCase()]).padStart(2, '0')}-${match[1].padStart(2, '0')}` : undefined
}
const published = item => item.isPublished !== false && !['draft', 'concept'].includes(String(item.status || '').toLowerCase())
const pages = ['/', '/over-ons', '/diensten', '/sectoren', '/kwaliteit', '/projecten', '/blog', '/contact', '/privacy-policy', '/algemene-voorwaarden']
const services = (cms.diensten || []).filter(item => published(item) && (item.slug || item.id) !== 'coating')
const projects = (cms.projecten || []).filter(published)
const posts = (cms.blog || []).filter(published)
const productPages = (cms.productPages || []).filter(item => published(item) && item.image)
const routes = [
  ...pages,
  ...productPages.map(item => item.path),
  ...services.map(item => `/diensten/${item.slug || item.id}`),
  ...projects.map((item, index) => `/projecten/${slug(item, index)}`),
  ...posts.map(item => `/blog/${item.slug || item.id}`),
]

function metadata(route) {
  const project = projects.find((item, index) => route === `/projecten/${slug(item, index)}`)
  const post = posts.find(item => route === `/blog/${item.slug || item.id}`)
  const service = services.find(item => route === `/diensten/${item.slug || item.id}`)
  const productPage = productPages.find(item => route === item.path)
  const page = (cms.pages || []).find(item => item.path === route)
  const item = project || post || productPage || service || page || {}
  const label = route === '/' ? 'Metaalbewerking Boskoop' : route.split('/').filter(Boolean).pop().replace(/-/g, ' ')
  const title = item.seoTitle || item.metaTitle || (item.title ? `${clean(item.title)} | FerroWorks` : `${label.charAt(0).toUpperCase() + label.slice(1)} | FerroWorks`)
  const description = clean(item.seoDescription || item.metaDescription || item.intro || item.excerpt || item.desc || item.description || cms.site?.metaDesc || '')
  const image = item.image || item.heroImage || '/whitelogo.png'
  return { title, description, image, post, item }
}

function documentFor(route) {
  const { title, description, image, post } = metadata(route)
  const { html } = render(route, cms)
  const canonical = `${site}${route}`
  const schemas = post ? [{ '@context': 'https://schema.org', '@type': 'Article', headline: clean(post.title), description, datePublished: isoDate(post.publishedAt || post.date), dateModified: isoDate(post.updatedAt || post.publishedAt || post.date), author: { '@type': 'Person', name: post.author || 'Michel Bedijn' }, publisher: { '@type': 'Organization', name: 'FerroWorks' }, mainEntityOfPage: canonical, image }] : []
  if (post?.faq?.length) schemas.push({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: post.faq.map(entry => ({ '@type': 'Question', name: entry.q, acceptedAnswer: { '@type': 'Answer', text: entry.a } })) })
  const structured = schemas.map(schema => `<script type="application/ld+json">${JSON.stringify(schema).replace(/</g, '\\u003c')}</script>`).join('')
  const head = `<title>${escape(title)}</title><meta name="description" content="${escape(description)}"><link rel="canonical" href="${escape(canonical)}"><meta property="og:title" content="${escape(title)}"><meta property="og:description" content="${escape(description)}"><meta property="og:url" content="${escape(canonical)}"><meta property="og:image" content="${escape(image)}">${structured}`
  return template
    .replace(/<title>[\s\S]*?<\/title>/i, '')
    .replace(/<meta name="description"[^>]*>/i, '')
    .replace(/<link rel="canonical"[^>]*>/gi, '')
    .replace('</head>', `${head}</head>`)
    .replace('<div id="root"></div>', `<div id="root">${html}</div><script>window.__INITIAL_CMS__=${JSON.stringify(cms).replace(/</g, '\\u003c')}</script>`)
}

for (const route of routes) {
  const folder = route === '/' ? dist : path.join(dist, route.slice(1))
  fs.mkdirSync(folder, { recursive: true })
  fs.writeFileSync(path.join(folder, 'index.html'), documentFor(route))
  console.log(`Pre-rendered ${route}`)
}

const buildDate = new Date().toISOString().slice(0, 10)
const sitemap = `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${routes.map(route => {
  const { item } = metadata(route)
  const date = /^\d{4}-\d{2}-\d{2}/.exec(String(item.updatedAt || item.date || item.publishedAt || ''))?.[0] || buildDate
  return `<url><loc>${escape(`${site}${route}`)}</loc><lastmod>${date}</lastmod></url>`
}).join('')}</urlset>`
fs.writeFileSync(path.join(dist, 'sitemap.xml'), sitemap)
console.log(`Pre-rendered ${routes.length} pages and sitemap.xml`)
