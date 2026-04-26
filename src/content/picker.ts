const OVERLAY_ID = 'snipsnapp-picker-overlay'
const HIGHLIGHT_ID = 'snipsnapp-picker-highlight'

let active = false
let highlightEl: HTMLDivElement | null = null
let previousCursor = ''

function createHighlight(): HTMLDivElement {
  const el = document.createElement('div')
  el.id = HIGHLIGHT_ID
  el.style.cssText = `
    position: fixed;
    pointer-events: none;
    border: 2px solid #3b82f6;
    background: rgba(59, 130, 246, 0.1);
    z-index: 2147483647;
    transition: all 0.05s ease;
    display: none;
  `
  document.body.appendChild(el)
  return el
}

function isPickerElement(el: Element): boolean {
  return el.id === OVERLAY_ID || el.id === HIGHLIGHT_ID
}

function handleMouseOver(e: MouseEvent) {
  const target = e.target as Element
  if (!target || isPickerElement(target) || !highlightEl) return

  const rect = target.getBoundingClientRect()
  highlightEl.style.top = `${rect.top}px`
  highlightEl.style.left = `${rect.left}px`
  highlightEl.style.width = `${rect.width}px`
  highlightEl.style.height = `${rect.height}px`
  highlightEl.style.display = 'block'
}

function handleClick(e: MouseEvent) {
  e.preventDefault()
  e.stopPropagation()
  const target = e.target as Element
  if (!target || isPickerElement(target)) return

  const html = target.outerHTML
  deactivate()
  chrome.runtime.sendMessage({ type: 'ELEMENT_SELECTED', html })
}

function handleKeyDown(e: KeyboardEvent) {
  if (e.key === 'Escape') {
    deactivate()
  }
}

function deactivate() {
  if (!active) return
  active = false
  document.removeEventListener('mouseover', handleMouseOver, true)
  document.removeEventListener('click', handleClick, true)
  document.removeEventListener('keydown', handleKeyDown, true)
  highlightEl?.remove()
  highlightEl = null
  document.body.style.cursor = previousCursor
}

export function activatePicker() {
  if (active) return
  active = true
  highlightEl = createHighlight()
  previousCursor = document.body.style.cursor
  document.body.style.cursor = 'crosshair'
  document.addEventListener('mouseover', handleMouseOver, true)
  document.addEventListener('click', handleClick, true)
  document.addEventListener('keydown', handleKeyDown, true)
}

export function cancelPicker() {
  deactivate()
}
