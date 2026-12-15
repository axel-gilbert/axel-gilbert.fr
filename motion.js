const projects = [...document.querySelectorAll('.project')]
const dialog = document.querySelector('dialog')
function select(project) {
  projects.forEach(item => item.classList.toggle('active', item === project))
}
select(projects[0])
for (const project of projects) {
  const button = project.querySelector('button')
  for (const event of ['pointerenter','focus']) {
    button.addEventListener(event, () => select(project))
  }
  button.addEventListener('click', () => {
    const logo = project.querySelector('img').cloneNode()
    const detail = project.querySelector('template').content.cloneNode(true)
    dialog.querySelector('div').replaceChildren(logo, detail)
    dialog.showModal()
  })
}
if ('IntersectionObserver' in window) {
  const reveal = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue
      entry.target.classList.remove('waiting')
      reveal.unobserve(entry.target)
    }
  })
  document.querySelectorAll('[data-in]').forEach(item => {
    item.classList.add('waiting')
    reveal.observe(item)
  })
  const touch = new IntersectionObserver(entries => {
    if (matchMedia('(hover: none)').matches) {
      for (const entry of entries) if (entry.isIntersecting) select(entry.target)
    }
  }, {rootMargin:'-40% 0px -40% 0px'})
  projects.forEach(item => touch.observe(item))
}
