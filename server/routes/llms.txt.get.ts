import { getMedium } from '../utils/medium'
import projects from '../../data/projects.json'
export default defineCachedEventHandler(async event=>{
 setHeader(event,'content-type','text/plain; charset=utf-8')
 const {posts}=await getMedium()
 const sections=['home','bio','experience','skills','projects','certifications','contact','blog']
 return ['# Oscar Bahamonde','> Software, data and AI engineer based in Peru. Applied AI, data platforms, backend systems and cloud reliability.','', '## Portfolio',...['es','en'].flatMap(lang=>sections.map(s=>`- [${s} (${lang})](https://oscarbahamonde.com/${lang}#${s})`)),'','## Projects',...projects.filter(p => 'featured' in p && p.featured).flatMap(p => [
    '- [' + p.name + '](https://oscarbahamonde.com/es/projects/' + p.id + '): ' + p.description.es,
    '  - English: https://oscarbahamonde.com/en/projects/' + p.id,
    ...('dockerHub' in p && p.dockerHub ? ['  - Docker Hub: ' + p.dockerHub] : [])
  ]),'','## Résumés and video','- https://oscarbahamonde.com/es#cv','- https://oscarbahamonde.com/en#cv','- https://www.youtube.com/watch?v=oLf1mgsvFYA','','## Profiles','- https://github.com/bahamondex','- https://github.com/obahamonde','- https://linkedin.com/in/obahamondem/','- https://medium.com/@obahamonde','- mailto:oscar.bahamonde.dev@gmail.com','','## Articles (excerpts on this site, originals on Medium)',...posts.flatMap(p=>[`- [${p.title}](https://oscarbahamonde.com/es/blog/${p.slug})`,`  - Medium: ${p.mediumUrl}`,`  - Original: ${p.url}`,`  - English route: https://oscarbahamonde.com/en/blog/${p.slug}`]),'','## Complete guide','- https://oscarbahamonde.com/llms-full.txt','','## Privacy','- https://oscarbahamonde.com/es/privacy','- API routes, payment state and Calendar connection are private and should not be indexed.',''].join('\n')
},{maxAge:1800,swr:true})
