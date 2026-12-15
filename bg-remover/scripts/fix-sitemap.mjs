// @nuxtjs/sitemap v6 static builds emit /sitemap.xml as an HTML meta-refresh
// redirect to sitemap_index.xml. Search engines fetching /sitemap.xml get HTML.
// This post-build step copies the real sitemap_index.xml content into sitemap.xml.
import { readFileSync, writeFileSync, existsSync } from 'node:fs'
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
writeFileSync(target, xml)
console.log(`fix-sitemap: wrote sitemap.xml (${xml.length} bytes) from sitemap_index.xml`)