/**
 * Automatic Markdown loader for the Kapih Knowledge Base.
 *
 * To add a new documentation page:
 * 1. Create a `.md` file inside `app/content/docs/<group-folder>/`
 *    (e.g. `app/content/docs/07-budgets/01-monthly-budgets.md`).
 *    Or create a brand-new folder — it will automatically appear in the left sidebar!
 * 2. Optional numeric prefixes (`01-`, `02-`) control sort order in the sidebar.
 * 3. Add optional frontmatter at the top:
 *    ---
 *    id: monthly-budgets
 *    title: Monthly Budgets
 *    lead: Short one-line summary shown under the title.
 *    group: Budgets & Limits
 *    groupOrder: 7
 *    order: 1
 *    ---
 * 4. Write standard Markdown using `## Section Heading {#optional-id}`,
 *    paragraphs, `- **Label:** text` bullets, `> **Tip:** ...` callouts,
 *    `| Col | Col |` tables, code blocks, and `:::chips` ... `:::` pill lists.
 */

export type DocBullet = {
  label?: string
  text: string
}

export type DocTable = {
  headers: string[]
  rows: string[][]
}

export type DocSection = {
  id: string
  heading: string
  paragraphs: string[]
  bullets?: DocBullet[]
  chips?: string[]
  table?: DocTable
  note?: string
  codeBlocks?: { lang: string; code: string }[]
}

export type DocArticle = {
  id: string
  title: string
  lead: string
  order: number
  sections: DocSection[]
}

export type DocGroup = {
  id: string
  title: string
  order: number
  articles: DocArticle[]
}

type Frontmatter = Record<string, string>

const rawDocFiles = import.meta.glob<string>('../content/docs/**/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
})

function stripOrderPrefix(segment: string): { order: number; slug: string } {
  const match = segment.match(/^(\d+)[-_](.+)$/)
  if (match && match[1] && match[2]) {
    return {
      order: Number.parseInt(match[1], 10),
      slug: match[2],
    }
  }
  return { order: 999, slug: segment }
}

function humanizeSlug(slug: string): string {
  return slug
    .replace(/\.md$/i, '')
    .replace(/[-_]+/g, ' ')
    .trim()
    .replace(/\b\w/g, (ch) => ch.toUpperCase())
}

function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

function parseFrontmatter(raw: string): { meta: Frontmatter; body: string } {
  const normalized = raw.replace(/\r\n/g, '\n')
  if (!normalized.startsWith('---\n')) {
    return { meta: {}, body: normalized }
  }

  const endIndex = normalized.indexOf('\n---\n', 4)
  if (endIndex === -1) {
    return { meta: {}, body: normalized }
  }

  const headerBlock = normalized.slice(4, endIndex)
  const body = normalized.slice(endIndex + 5)
  const meta: Frontmatter = {}

  for (const line of headerBlock.split('\n')) {
    const trimmed = line.trim()
    if (!trimmed || trimmed.startsWith('#')) continue
    const sep = trimmed.indexOf(':')
    if (sep === -1) continue

    const key = trimmed.slice(0, sep).trim()
    let val = trimmed.slice(sep + 1).trim()
    if (
      (val.startsWith('"') && val.endsWith('"')) ||
      (val.startsWith("'") && val.endsWith("'"))
    ) {
      val = val.slice(1, -1)
    }
    meta[key] = val
  }

  return { meta, body }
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

function parseSectionContent(lines: string[], section: DocSection): void {
  let i = 0
  let paragraphLines: string[] = []

  const flushParagraph = () => {
    const text = paragraphLines.join(' ').trim()
    if (text) {
      section.paragraphs.push(text)
    }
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

    // Fenced code block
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

    // Custom chips block: :::chips ... :::
    if (trimmed === ':::chips') {
      flushParagraph()
      const chips: string[] = []
      i++
      while (i < lines.length && (lines[i] ?? '').trim() !== ':::') {
        const chipLine = (lines[i] ?? '').trim()
        if (chipLine) {
          for (const part of chipLine.split('|')) {
            const clean = part.trim()
            if (clean) chips.push(clean)
          }
        }
        i++
      }
      if (chips.length) {
        section.chips = [...(section.chips ?? []), ...chips]
      }
      i++
      continue
    }

    // Blockquote / Tip callout
    if (trimmed.startsWith('>')) {
      flushParagraph()
      const quoteLines: string[] = []
      while (i < lines.length && (lines[i] ?? '').trim().startsWith('>')) {
        quoteLines.push((lines[i] ?? '').trim().replace(/^>\s?/, ''))
        i++
      }
      const noteText = quoteLines
        .join(' ')
        .replace(/^\*\*Tip:\*\*\s*/i, '')
        .replace(/^Tip:\s*/i, '')
        .trim()
      if (noteText) {
        section.note = section.note ? `${section.note} ${noteText}` : noteText
      }
      continue
    }

    // Markdown table
    if (
      trimmed.includes('|') &&
      i + 1 < lines.length &&
      isTableSeparator(lines[i + 1] ?? '')
    ) {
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

    // Bullet list item (`- ` or `* `)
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

    // Optional ### subheading treated as bold inline paragraph lead
    if (trimmed.startsWith('### ')) {
      flushParagraph()
      section.paragraphs.push(`**${trimmed.slice(4).trim()}**`)
      i++
      continue
    }

    paragraphLines.push(trimmed)
    i++
  }

  flushParagraph()
}

function parseArticleMarkdown(
  raw: string,
  fallbackId: string,
  fallbackTitle: string,
  defaultOrder: number,
): { article: DocArticle; meta: Frontmatter } {
  const { meta, body } = parseFrontmatter(raw)
  const lines = body.split('\n')

  let title = meta.title ?? ''
  let lead = meta.lead ?? ''
  const sections: DocSection[] = []

  let currentHeading: { id: string; heading: string; lines: string[] } | null = null
  const preambleLines: string[] = []

  const commitSection = () => {
    if (!currentHeading) return
    const section: DocSection = {
      id: currentHeading.id,
      heading: currentHeading.heading,
      paragraphs: [],
    }
    parseSectionContent(currentHeading.lines, section)
    sections.push(section)
    currentHeading = null
  }

  for (const line of lines) {
    const trimmed = line.trim()

    // Use `# Title` from body if frontmatter did not specify title
    if (!title && trimmed.startsWith('# ')) {
      title = trimmed.slice(2).trim()
      continue
    }

    // `## Section Heading` or `## Section Heading {#custom-id}`
    if (trimmed.startsWith('## ')) {
      commitSection()
      const rawHeading = trimmed.slice(3).trim()
      const anchorMatch = rawHeading.match(/^(.*?)\s*\{#([a-zA-Z0-9_-]+)\}\s*$/)
      const headingText = (anchorMatch?.[1] ?? rawHeading).trim()
      const headingId = anchorMatch?.[2] ?? slugify(headingText)
      currentHeading = {
        id: headingId,
        heading: headingText,
        lines: [],
      }
      continue
    }

    if (currentHeading) {
      currentHeading.lines.push(line)
    } else if (trimmed) {
      preambleLines.push(trimmed)
    }
  }

  commitSection()

  // Fallback lead if not in frontmatter
  if (!lead && preambleLines.length > 0 && sections.length > 0) {
    lead = preambleLines.join(' ').trim()
  }

  // Fallback section if a new .md file has no `##` headings at all
  if (sections.length === 0 && preambleLines.length > 0) {
    const section: DocSection = {
      id: 'overview',
      heading: 'Overview',
      paragraphs: [],
    }
    parseSectionContent(preambleLines, section)
    sections.push(section)
  }

  const parsedOrder = meta.order !== undefined ? Number.parseInt(meta.order, 10) : defaultOrder

  return {
    meta,
    article: {
      id: meta.id || fallbackId,
      title: title || fallbackTitle,
      lead,
      order: Number.isNaN(parsedOrder) ? defaultOrder : parsedOrder,
      sections,
    },
  }
}

export function loadDocGroups(): DocGroup[] {
  const groupMap = new Map<string, DocGroup>()

  for (const [filePath, rawContent] of Object.entries(rawDocFiles)) {
    const normalizedPath = filePath.replace(/\\/g, '/')
    const relative = normalizedPath.split('/content/docs/')[1]
    if (!relative) continue

    const segments = relative.split('/').filter(Boolean)
    const fileName = segments.pop()
    if (!fileName) continue

    const baseFile = fileName.replace(/\.md$/i, '')
    const { order: fileOrder, slug: fileSlug } = stripOrderPrefix(baseFile)

    const folderName = segments.length > 0 ? segments[0]! : 'general'
    const { order: folderOrder, slug: folderSlug } = stripOrderPrefix(folderName)

    const { article, meta } = parseArticleMarkdown(
      rawContent,
      slugify(fileSlug),
      humanizeSlug(fileSlug),
      fileOrder,
    )

    const groupId = slugify(meta.groupId || folderSlug)
    const groupTitle = meta.group || humanizeSlug(folderSlug)
    const rawGroupOrder = meta.groupOrder !== undefined ? Number.parseInt(meta.groupOrder, 10) : folderOrder
    const groupOrder = Number.isNaN(rawGroupOrder) ? folderOrder : rawGroupOrder

    const existing = groupMap.get(groupId)
    if (existing) {
      if (meta.group) existing.title = meta.group
      if (groupOrder < existing.order) existing.order = groupOrder
      existing.articles.push(article)
    } else {
      groupMap.set(groupId, {
        id: groupId,
        title: groupTitle,
        order: groupOrder,
        articles: [article],
      })
    }
  }

  const groups = Array.from(groupMap.values())
  for (const group of groups) {
    group.articles.sort((a, b) => a.order - b.order || a.title.localeCompare(b.title))
  }
  groups.sort((a, b) => a.order - b.order || a.title.localeCompare(b.title))

  return groups
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

/**
 * Safely renders inline Markdown (`**bold**`, `*italic*`, `` `code` ``, `[text](url)`).
 * Escapes raw HTML first and rejects unsafe URL schemes.
 */
export function renderInlineMarkdown(text: string): string {
  let html = escapeHtml(text)

  // Inline code first
  html = html.replace(
    /`([^`]+)`/g,
    '<code class="rounded bg-[#F2F4F0] px-1.5 py-0.5 font-[\'JetBrains_Mono\',monospace] text-[12.5px] text-[#1B4A3C]">$1</code>',
  )

  // Safe links
  html = html.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, label: string, rawUrl: string) => {
    const url = rawUrl.trim()
    const isSafe =
      url.startsWith('https://') ||
      url.startsWith('http://') ||
      url.startsWith('/') ||
      url.startsWith('#') ||
      url.startsWith('mailto:')
    if (!isSafe) return label
    const external = url.startsWith('https://') || url.startsWith('http://')
    const attrs = external ? ' target="_blank" rel="noopener noreferrer"' : ''
    return `<a href="${url}"${attrs} class="font-medium text-[#2C5A4D] underline underline-offset-2 transition-colors hover:text-[#121815]">${label}</a>`
  })

  // Bold & italic
  html = html.replace(/\*\*([^*]+)\*\*/g, '<strong class="font-semibold text-[#121815]">$1</strong>')
  html = html.replace(/\*([^*]+)\*/g, '<em>$1</em>')

  return html
}
