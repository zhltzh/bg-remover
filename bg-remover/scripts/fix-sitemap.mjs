// @nuxtjs/sitemap v6 static builds emit /sitemap.xml as either an HTML
// meta-refresh file OR a directory (sitemap.xml/index.html) when the
// multi-locale index mode kicks in. Search engines fetching /sitemap.xml get
// HTML either way. This post-build step guarantees a real XML file:
//   1. remove any directory named sitemap.xml (nitro dir-index form)
//   2. copy the real sitemap_index.xml content into sitemap.xml
import { readFileSync, writeFileSync, existsSync, statSync, rmSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = dirname(dirname(fileURLToPath(import.meta.url)))
const pub = join(root, '.output', 'public')
const idx = join(pub, 'sitemap_index.xml')
const target = join(pub, 'sitemap.xml')

if (!existsSync(idx)) {
  console.error('fix-sitemap: sitemap_index.xml not found in .output/public')
  process.exit(1)
}
const xml = readFileSync(idx, 'utf8')
if (!xml.includes('<sitemapindex')) {
  console.error('fix-sitemap: sitemap_index.xml does not look like a sitemap index')
  process.exit(1)
}
if (existsSync(target)) {
  const st = statSync(target)
  if (st.isDirectory()) {
    rmSync(target, { recursive: true, force: true })
    console.log('fix-sitemap: removed directory form of sitemap.xml')
  }
}
writeFileSync(target, xml)
console.log(`fix-sitemap: wrote sitemap.xml (${xml.length} bytes) from sitemap_index.xml`)