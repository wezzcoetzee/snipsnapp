chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id: 'copy-selection-md',
    title: 'Copy selection as Markdown',
    contexts: ['selection'],
  })
  chrome.contextMenus.create({
    id: 'copy-page-md',
    title: 'Copy page as Markdown',
    contexts: ['page'],
  })
})

chrome.action.onClicked.addListener(async (tab) => {
  if (tab.id) {
    await chrome.sidePanel.open({ tabId: tab.id })
  }
})

async function sendToTab(tabId: number, message: unknown): Promise<any | null> {
  try {
    return await chrome.tabs.sendMessage(tabId, message)
  } catch {
    return null
  }
}

async function writeToClipboard(tabId: number, text: string): Promise<void> {
  try {
    await chrome.scripting.executeScript({
      target: { tabId },
      func: (value: string) => navigator.clipboard.writeText(value),
      args: [text],
    })
  } catch {
    // page CSP, restricted URL, or permission denied — silently ignore
  }
}

chrome.commands.onCommand.addListener(async (command) => {
  if (command !== 'smart-extract') return
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true })
  if (!tab?.id) return

  const response = await sendToTab(tab.id, { type: 'EXTRACT_SMART' })
  if (response?.markdown) {
    await writeToClipboard(tab.id, response.markdown)
  }
})

chrome.contextMenus.onClicked.addListener(async (info, tab) => {
  if (!tab?.id) return

  if (info.menuItemId === 'copy-page-md') {
    const response = await sendToTab(tab.id, { type: 'EXTRACT_SMART' })
    if (response?.markdown) {
      await writeToClipboard(tab.id, response.markdown)
    }
  }

  if (info.menuItemId === 'copy-selection-md' && info.selectionText) {
    let results: chrome.scripting.InjectionResult<string>[] | undefined
    try {
      results = await chrome.scripting.executeScript({
        target: { tabId: tab.id },
        func: () => {
          const selection = window.getSelection()
          if (!selection || selection.rangeCount === 0) return ''
          const range = selection.getRangeAt(0)
          const div = document.createElement('div')
          div.appendChild(range.cloneContents())
          return div.innerHTML
        },
      })
    } catch {
      return
    }

    const html = results?.[0]?.result
    if (html) {
      const response = await sendToTab(tab.id, { type: 'EXTRACT_SELECTION', html })
      if (response?.markdown) {
        await writeToClipboard(tab.id, response.markdown)
      }
    }
  }
})

chrome.runtime.onMessage.addListener((message, sender) => {
  if (message.type === 'ELEMENT_SELECTED' && sender.tab?.id) {
    const tabId = sender.tab.id
    sendToTab(tabId, { type: 'EXTRACT_SELECTION', html: message.html }).then((response) => {
      if (response) {
        chrome.runtime.sendMessage(response).catch(() => {})
      }
    })
  }
})
