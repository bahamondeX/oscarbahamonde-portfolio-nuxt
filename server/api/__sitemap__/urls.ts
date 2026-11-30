import { defineSitemapEventHandler } from '#sitemap/server'
import projects from '../../../data/projects.json'
import { getMedium } from '../../utils/medium'
export default defineSitemapEventHandler(async()=>{
 const {posts}=await getMedium()
 return [
  ...projects.filter(p => 'featured' in p && p.featured).map(p => ({ loc: '/projects/' + p.id, _i18nTransform: true })),
  ...posts.map(p=>({loc:`/blog/${p.slug}`,lastmod:p.date,_i18nTransform:true}))
 ]
})
