import projects from '../../data/projects.json'

export function projectSite(project: { id: string; demo: string | null }, lang: string) {
  if (!project.demo) return undefined
  return project.id === 'cauce' && lang === 'en' ? new URL('/en', project.demo).href : project.demo
}

const cauce = projects.find(project => project.id === 'cauce')
export function cauceProjectSite(lang: string) {
  return cauce && projectSite(cauce, lang)
}
