const motion = matchMedia('(prefers-reduced-motion: no-preference)')
const photo = document.querySelector('.portrait img')
const brand = document.querySelector('.brand span')
const root = document.documentElement
if ('IntersectionObserver' in window && motion.matches) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue
      entry.target.classList.remove('waiting')
      observer.unobserve(entry.target)
    }
  })
  document.querySelectorAll('[data-in]').forEach(item => {
    if (item.getBoundingClientRect().top >= innerHeight) {
      item.classList.add('waiting')
      observer.observe(item)
    }
  })
}
let queued = false
function update() {
  queued = false
  const y = motion.matches ? Math.max(scrollY, 0) : 0
  root.style.setProperty('--read', Math.min(1, y / Math.max(1, root.scrollHeight - innerHeight)))
  photo.style.setProperty('--shift', Math.min(3, y / 150) + '%')
  photo.style.setProperty('--zoom', 1 + Math.min(.09, y / 5000))
  brand.style.rotate = y * .32 + 'deg'
}
function schedule() {
  if (queued) return
  queued = true
  requestAnimationFrame(update)
}
motion.addEventListener('change', update)
addEventListener('scroll', schedule, {passive:true})
addEventListener('resize', schedule)
update()

