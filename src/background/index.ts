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

chrome.commands.onCommand.addListener(async (command) => {
  if (command !== 'smart-extract') return
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true })
  if (!tab?.id) return

  const response = await chrome.tabs.sendMessage(tab.id, { type: 'EXTRACT_SMART' })
  if (response?.markdown) {
    await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      func: (text: string) => navigator.clipboard.writeText(text),
      args: [response.markdown],
    })
  }
})

chrome.contextMenus.onClicked.addListener(async (info, tab) => {
  if (!tab?.id) return

  if (info.menuItemId === 'copy-page-md') {
    const response = await chrome.tabs.sendMessage(tab.id, { type: 'EXTRACT_SMART' })
    if (response?.markdown) {
      await chrome.scripting.executeScript({
        target: { tabId: tab.id },
        func: (text: string) => navigator.clipboard.writeText(text),
        args: [response.markdown],
      })
    }
  }

  if (info.menuItemId === 'copy-selection-md' && info.selectionText) {
    const results = await chrome.scripting.executeScript({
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

    const html = results?.[0]?.result
    if (html) {
      const response = await chrome.tabs.sendMessage(tab.id, {
        type: 'EXTRACT_SELECTION',
        html,
      })
      if (response?.markdown) {
        await chrome.scripting.executeScript({
          target: { tabId: tab.id },
          func: (text: string) => navigator.clipboard.writeText(text),
          args: [response.markdown],
        })
      }
    }
  }
})

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === 'ELEMENT_SELECTED' && sender.tab?.id) {
    chrome.tabs.sendMessage(sender.tab.id, {
      type: 'EXTRACT_SELECTION',
      html: message.html,
    }).then((response) => {
      chrome.runtime.sendMessage(response)
      sendResponse(response)
    })
    return true
  }
})
