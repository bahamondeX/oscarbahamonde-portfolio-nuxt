export function useSectionMotion() {
  const active = useState('active-section', () => 'home')
  let observer: IntersectionObserver | undefined
  onMounted(() => {
    observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) active.value = entry.target.id
    }, { rootMargin: '-20% 0px -60% 0px' })
    document.querySelectorAll('section[data-section]').forEach(section => observer?.observe(section))
    const aliases: Record<string, string> = { inicio: 'home', proyectos: 'projects', 'sobre-mi': 'bio', servicios: 'contact', services: 'contact', reservar: 'contact' }
    const id = aliases[location.hash.slice(1)]
    if (id) document.getElementById(id)?.scrollIntoView()
  })
  onBeforeUnmount(() => observer?.disconnect())
}
