export function generateFrontMatter(url: string, title: string): string {
  const date = new Date().toISOString().split('T')[0]
  return `---\nurl: ${url}\ntitle: ${title}\ndate: ${date}\n---\n\n`
}
