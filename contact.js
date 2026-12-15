const encoded = {
  number: [122,109,88,78,188,167,167,152,137,244,228,211],
  email: [48,38,14,20,171,245,246,192,219,163,161,148,173,138,373,379,341,321,341,358,312,263]
}

// Obfuscation contre la collecte statique, sans secret côté client.
for (const button of document.querySelectorAll('[data-contact] button')) {
  const output = document.getElementById(button.getAttribute('aria-controls'))
  const container = button.closest('[data-contact]')
  container.hidden = false
  button.addEventListener('click', event => {
    if (!event.isTrusted) return
    const value = encoded[output.id].map((code, i) => String.fromCharCode(code ^ (81 + i * 13))).join('')
    const link = document.createElement('a')
    const phone = output.id === 'number'
    link.href = (phone ? 'tel:' : 'mailto:') + value
    link.textContent = phone ? value.replace(/^(\+33)(\d)(\d\d)(\d\d)(\d\d)(\d\d)$/, '$1 $2 $3 $4 $5 $6') : value
    output.replaceChildren(link)
    button.hidden = true
    link.focus({preventScroll:true})
  })
  window.addEventListener('pagehide', () => {
    output.replaceChildren()
    button.hidden = false
  })
}
