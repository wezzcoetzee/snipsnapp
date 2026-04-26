import { describe, expect, it } from 'vitest'
import { applyOptions, replaceOutsideCode } from './postprocess'

const allOn = { includeFrontMatter: true, includeLinks: true, includeImages: true }
const linksOff = { ...allOn, includeLinks: false }
const imagesOff = { ...allOn, includeImages: false }
const noFrontMatter = { ...allOn, includeFrontMatter: false }

describe('replaceOutsideCode', () => {
  it('replaces matches outside fenced code blocks', () => {
    const input = 'before [a](x) middle\n```\n[keep](y)\n```\nafter [b](z)'
    const out = replaceOutsideCode(input, /\[([^\]]*)\]\([^)]*\)/g, '$1')
    expect(out).toBe('before a middle\n```\n[keep](y)\n```\nafter b')
  })

  it('preserves inline code spans', () => {
    const input = 'see `[code](url)` and [link](u)'
    const out = replaceOutsideCode(input, /\[([^\]]*)\]\([^)]*\)/g, '$1')
    expect(out).toBe('see `[code](url)` and link')
  })
})

describe('applyOptions', () => {
  it('strips existing front-matter then prepends fresh one', () => {
    const raw = '---\nurl: "old"\ntitle: "old"\ndate: 2020-01-01\n---\n\nbody'
    const out = applyOptions(raw, 'New Title', 'https://new.com', allOn)
    expect(out.startsWith('---\n')).toBe(true)
    expect(out).toContain('title: "New Title"')
    expect(out).toContain('url: "https://new.com"')
    expect(out).toContain('body')
    expect(out).not.toContain('"old"')
  })

  it('omits front-matter when includeFrontMatter=false', () => {
    const out = applyOptions('body', 'T', 'https://x', noFrontMatter)
    expect(out).toBe('body')
  })

  it('strips links outside code blocks but keeps them inside', () => {
    const raw = 'see [docs](https://d) and:\n```md\n[example](https://e)\n```'
    const out = applyOptions(raw, 'T', 'https://x', linksOff)
    expect(out).toContain('see docs and:')
    expect(out).toContain('[example](https://e)')
  })

  it('strips images outside code blocks', () => {
    const raw = '![alt](img.png) text\n```\n![keep](k.png)\n```'
    const out = applyOptions(raw, 'T', 'https://x', imagesOff)
    expect(out).toContain(' text')
    expect(out).not.toMatch(/!\[alt\]\(img\.png\)/)
    expect(out).toContain('![keep](k.png)')
  })
})
