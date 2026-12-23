;(function () {
  let theme = matchMedia('(prefers-color-scheme: dark)').matches ? 'night' : 'day'
  try {
    const choice = localStorage.getItem('observer-light')
    if (choice === 'night' || choice === 'day') theme = choice
  } catch {}
  document.documentElement.dataset.theme = theme
  if (location.pathname !== '/') return
  const preload = document.createElement('link')
  preload.rel = 'preload'
  preload.as = 'image'
  preload.href = '/sequence/' + (theme === 'night' ? '1' : '0') + '-0.webp'
  document.head.append(preload)
})()
if (location.pathname === '/' && (!location.hash || location.hash === '#home')) {
  const kind = performance.getEntriesByType('navigation')[0]?.type
  if (kind !== 'back_forward')
    document.documentElement.dataset.entry = kind === 'reload' ? 'again' : 'first'
}
document.addEventListener('animationend', function clear(e) {
  if (e.target.id !== 'wake') return
  e.target.remove()
  document.removeEventListener('animationend', clear)
})
