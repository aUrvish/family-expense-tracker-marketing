/**
 * Automatic Markdown loader for the Kapih Blog.
 *
 * To publish a new blog post:
 * 1. Add a `.md` file inside `app/content/blog/` (e.g. `my-new-guide.md`).
 * 2. Commit and push — it automatically appears on `/blog`, `/blog/<slug>`,
 *    `Keep reading`, `Previous`/`Next guide`, and the homepage Blog section!
 *
 * Frontmatter example (only `title` is required — everything else has defaults):
 * ---
 * title: Saving on electricity bills every summer
 * summary: Practical habits to lower monthly utility costs for the whole family.
 * category: Budgeting
 * date: Dec 26, 2026
 * author: Kapih Team
 * readTime: 3 min read
 * featured: false
 * takeaways:
 *   - Track last summer's Bills total inside Reports first.
 *   - Set a soft monthly limit and turn on Budget alerts.
 * ---
 */

export interface BlogSectionBlock {
  id: string
  heading: string
  paragraphs: string[]
  bullets?: { label?: string; text: string }[]
  tip?: string
  table?: { headers: string[]; rows: string[][] }
  codeBlocks?: { lang: string; code: string }[]
}

export interface BlogPost {
  id: number
  slug: string
  category: string
  coverBg: string
  coverImage: string
  readTime: string
  title: string
  summary: string
  date: string
  author: string
  featured: boolean
  order: number
  takeaways: string[]
  sections: BlogSectionBlock[]
}

const rawBlogFiles = import.meta.glob<string>('../content/blog/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
})

const defaultCovers = [
  'bg-[#DCE8E0]',
  'bg-[#E7EDE8]',
  'bg-[#D6E3DC]',
  'bg-[#E3ECE6]',
  'bg-[#D9E6DE]',
  'bg-[#E8EEEA]',
]

function stripOrderPrefix(name: string): { order: number; slug: string } {
  const match = name.match(/^(\d+)[-_](.+)$/)
  if (match && match[1] && match[2]) {
    return { order: Number.parseInt(match[1], 10), slug: match[2] }
  }
  return { order: 999, slug: name }
}

function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

function humanizeSlug(slug: string): string {
  return slug
    .replace(/\.md$/i, '')
    .replace(/[-_]+/g, ' ')
    .trim()
    .replace(/\b\w/g, (ch) => ch.toUpperCase())
}

function parseFrontmatter(raw: string): { meta: Record<string, string>; takeaways: string[]; body: string } {
  const normalized = raw.replace(/\r\n/g, '\n')
  if (!normalized.startsWith('---\n')) {
    return { meta: {}, takeaways: [], body: normalized }
  }

  const endIndex = normalized.indexOf('\n---\n', 4)
  if (endIndex === -1) {
    return { meta: {}, takeaways: [], body: normalized }
  }

  const headerBlock = normalized.slice(4, endIndex)
  const body = normalized.slice(endIndex + 5)
  const meta: Record<string, string> = {}
  const takeaways: string[] = []

  let inTakeaways = false

  for (const line of headerBlock.split('\n')) {
    const trimmed = line.trim()
    if (!trimmed || trimmed.startsWith('#')) continue

    if (inTakeaways && /^[-*]\s+/.test(trimmed)) {
      let item = trimmed.replace(/^[-*]\s+/, '').trim()
      if ((item.startsWith('"') && item.endsWith('"')) || (item.startsWith("'") && item.endsWith("'"))) {
        item = item.slice(1, -1)
      }
      if (item) takeaways.push(item)
      continue
    }

    inTakeaways = false
    const sep = trimmed.indexOf(':')
    if (sep === -1) continue

    const key = trimmed.slice(0, sep).trim()
    let val = trimmed.slice(sep + 1).trim()

    if (key === 'takeaways' && !val) {
      inTakeaways = true
      continue
    }

    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1)
    }
    meta[key] = val
  }

  return { meta, takeaways, body }
}

function parseTableRow(line: string): string[] {
  return line
    .trim()
    .replace(/^\|/, '')
    .replace(/\|$/, '')
    .split('|')
    .map((cell) => cell.trim())
}

function isTableSeparator(line: string): boolean {
  const cells = parseTableRow(line)
  return cells.length > 0 && cells.every((c) => /^:?-{2,}:?$/.test(c))
}

function parseSectionContent(lines: string[], section: BlogSectionBlock): void {
  let i = 0
  let paragraphLines: string[] = []

  const flushParagraph = () => {
    const text = paragraphLines.join(' ').trim()
    if (text) section.paragraphs.push(text)
    paragraphLines = []
  }

  while (i < lines.length) {
    const line = lines[i] ?? ''
    const trimmed = line.trim()

    if (!trimmed) {
      flushParagraph()
      i++
      continue
    }

    if (trimmed.startsWith('```')) {
      flushParagraph()
      const lang = trimmed.slice(3).trim()
      const codeLines: string[] = []
      i++
      while (i < lines.length && !(lines[i] ?? '').trim().startsWith('```')) {
        codeLines.push(lines[i] ?? '')
        i++
      }
      if (!section.codeBlocks) section.codeBlocks = []
      section.codeBlocks.push({ lang, code: codeLines.join('\n') })
      i++
      continue
    }

    if (trimmed.startsWith('>')) {
      flushParagraph()
      const quoteLines: string[] = []
      while (i < lines.length && (lines[i] ?? '').trim().startsWith('>')) {
        quoteLines.push((lines[i] ?? '').trim().replace(/^>\s?/, ''))
        i++
      }
      const tipText = quoteLines
        .join(' ')
        .replace(/^\*\*Tip:\*\*\s*/i, '')
        .replace(/^Tip:\s*/i, '')
        .trim()
      if (tipText) {
        section.tip = section.tip ? `${section.tip} ${tipText}` : tipText
      }
      continue
    }

    if (trimmed.includes('|') && i + 1 < lines.length && isTableSeparator(lines[i + 1] ?? '')) {
      flushParagraph()
      const headers = parseTableRow(trimmed)
      const rows: string[][] = []
      i += 2
      while (i < lines.length && (lines[i] ?? '').trim().includes('|')) {
        const rowLine = (lines[i] ?? '').trim()
        if (!rowLine) break
        rows.push(parseTableRow(rowLine))
        i++
      }
      section.table = { headers, rows }
      continue
    }

    if (/^[-*]\s+/.test(trimmed)) {
      flushParagraph()
      if (!section.bullets) section.bullets = []
      while (i < lines.length && /^[-*]\s+/.test((lines[i] ?? '').trim())) {
        const item = (lines[i] ?? '').trim().replace(/^[-*]\s+/, '')
        const labeled = item.match(/^\*\*(.+?):\*\*\s*(.+)$/) ?? item.match(/^\*\*(.+?)\*\*:\s*(.+)$/)
        if (labeled && labeled[1] && labeled[2]) {
          section.bullets.push({ label: labeled[1].trim(), text: labeled[2].trim() })
        } else {
          section.bullets.push({ text: item })
        }
        i++
      }
      continue
    }

    paragraphLines.push(trimmed)
    i++
  }

  flushParagraph()
}

function estimateReadTime(sections: BlogSectionBlock[]): string {
  const words = sections
    .flatMap((s) => [s.heading, ...s.paragraphs, ...(s.bullets?.map((b) => `${b.label ?? ''} ${b.text}`) ?? []), s.tip ?? ''])
    .join(' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length
  return `${Math.max(1, Math.round(words / 180))} min read`
}

function parseDateMs(dateStr: string): number {
  const parsed = Date.parse(dateStr)
  return Number.isNaN(parsed) ? 0 : parsed
}

function loadBlogPosts(): BlogPost[] {
  const parsed: BlogPost[] = []

  const entries = Object.entries(rawBlogFiles).sort(([a], [b]) => a.localeCompare(b))
  entries.forEach(([filePath, rawContent], index) => {
    const fileName = filePath.replace(/\\/g, '/').split('/').pop() ?? ''
    const baseFile = fileName.replace(/\.md$/i, '')
    const { order: fileOrder, slug: fileSlug } = stripOrderPrefix(baseFile)

    const { meta, takeaways, body } = parseFrontmatter(rawContent)
    const lines = body.split('\n')

    let title = meta.title ?? ''
    let summary = meta.summary ?? ''
    const sections: BlogSectionBlock[] = []
    let currentHeading: { id: string; heading: string; lines: string[] } | null = null
    const preamble: string[] = []

    const commitSection = () => {
      if (!currentHeading) return
      const sec: BlogSectionBlock = {
        id: currentHeading.id,
        heading: currentHeading.heading,
        paragraphs: [],
      }
      parseSectionContent(currentHeading.lines, sec)
      sections.push(sec)
      currentHeading = null
    }

    for (const line of lines) {
      const trimmed = line.trim()
      if (!title && trimmed.startsWith('# ')) {
        title = trimmed.slice(2).trim()
        continue
      }
      if (trimmed.startsWith('## ')) {
        commitSection()
        const rawHeading = trimmed.slice(3).trim()
        const anchorMatch = rawHeading.match(/^(.*?)\s*\{#([a-zA-Z0-9_-]+)\}\s*$/)
        const headingText = (anchorMatch?.[1] ?? rawHeading).trim()
        const headingId = anchorMatch?.[2] ?? slugify(headingText)
        currentHeading = { id: headingId, heading: headingText, lines: [] }
        continue
      }
      if (currentHeading) {
        currentHeading.lines.push(line)
      } else if (trimmed) {
        preamble.push(trimmed)
      }
    }
    commitSection()

    if (!summary && preamble.length > 0) {
      summary = preamble.join(' ').trim()
    }
    if (sections.length === 0 && preamble.length > 0) {
      const sec: BlogSectionBlock = { id: 'overview', heading: 'Overview', paragraphs: [] }
      parseSectionContent(preamble, sec)
      sections.push(sec)
    }

    const numericId = meta.id ? Number.parseInt(meta.id, 10) : Number.NaN
    const parsedOrder = meta.order ? Number.parseInt(meta.order, 10) : fileOrder

    parsed.push({
      id: Number.isNaN(numericId) ? 100 + index : numericId,
      slug: slugify(meta.slug || fileSlug),
      category: meta.category || 'Guides',
      coverBg: meta.coverBg || defaultCovers[index % defaultCovers.length]!,
      coverImage: meta.coverImage || '/images/blog/budgeting-grocery.jpg',
      readTime: meta.readTime || estimateReadTime(sections),
      title: title || humanizeSlug(fileSlug),
      summary,
      date: meta.date || 'Recent',
      author: meta.author || 'Kapih Team',
      featured: meta.featured === 'true',
      order: Number.isNaN(parsedOrder) ? fileOrder : parsedOrder,
      takeaways,
      sections,
    })
  })

  // Sort newest date first, then explicit numeric order, then title
  parsed.sort((a, b) => {
    const dateDiff = parseDateMs(b.date) - parseDateMs(a.date)
    if (dateDiff !== 0) return dateDiff
    if (a.order !== b.order) return a.order - b.order
    return a.title.localeCompare(b.title)
  })

  return parsed
}

export const blogPosts: BlogPost[] = loadBlogPosts()

export const blogCategories: string[] = [
  'All',
  ...Array.from(new Set(blogPosts.map((post) => post.category))),
]

export function getFeaturedPost(): BlogPost | undefined {
  return blogPosts.find((p) => p.featured) ?? blogPosts[0]
}

export function getPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug)
}

export function getAdjacentPosts(slug: string): { prev: BlogPost | null; next: BlogPost | null } {
  const index = blogPosts.findIndex((p) => p.slug === slug)
  if (index === -1) return { prev: null, next: null }
  return {
    prev: index > 0 ? blogPosts[index - 1] ?? null : null,
    next: index < blogPosts.length - 1 ? blogPosts[index + 1] ?? null : null,
  }
}

export function getRelatedPosts(slug: string, limit = 3): BlogPost[] {
  const current = getPostBySlug(slug)
  const others = blogPosts.filter((p) => p.slug !== slug)
  if (!current) return others.slice(0, limit)
  const sameCategory = others.filter((p) => p.category === current.category)
  const differentCategory = others.filter((p) => p.category !== current.category)
  return [...sameCategory, ...differentCategory].slice(0, limit)
}
