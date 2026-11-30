<script setup lang="ts">
import { ArrowUpRight, BookOpen, Github } from 'lucide-vue-next'
import projects from '../../data/projects.json'
import { projectSite } from '../utils/project-site'
const { locale, t } = useI18n()
const lang = computed(() => locale.value === 'en' ? 'en' : 'es')
const featured = projects.filter(project => 'featured' in project && project.featured)
const additional = projects.filter(project => !('featured' in project && project.featured))
</script>

<template>
  <div class="project-showcase">
    <div class="featured-grid">
      <article v-for="project in featured" :key="project.id" class="showcase-card" :class="{ 'showcase-card-wide': project.id === 'ob-auth' }" :id="'project-' + project.id" data-reveal>
        <a class="project-preview" :href="projectSite(project, lang) || project.repo || project.source" target="_blank" rel="noopener noreferrer" :aria-label="`${project.name}: ${lang === 'es' ? 'abrir proyecto' : 'open project'}`">
          <img :src="lang === 'es' && project.coverEs ? project.coverEs : project.image" :alt="project.imageAlt[lang]" width="1200" :height="project.id === 'ob-auth' ? 480 : 630" loading="lazy" decoding="async">
        </a>
        <div class="project-details">
          <div class="project-meta"><span>{{ project.impact[lang] }}</span><span class="project-status">{{ project.imageKind[lang] }}</span></div>
          <div class="project-title"><img v-if="project.mark" :src="project.mark" alt="" width="35" height="35" loading="lazy"><h3>{{ project.name }}</h3></div>
          <p>{{ project.description[lang] }}</p>
          <div v-if="project.proof" class="project-proof">{{ project.proof[lang] }}</div>
          <ul class="project-stack" :aria-label="lang === 'es' ? 'Tecnologías' : 'Technologies'"><li v-for="tech in project.stack" :key="tech">{{ tech }}</li></ul>
          <div class="project-links">
            <a v-if="project.demo" class="principal" :href="projectSite(project, lang)" target="_blank" rel="noopener noreferrer">{{ project.id === 'cauce' ? t('bench.projectSite') : lang === 'es' ? 'Abrir producto' : 'Open product' }} <ArrowUpRight :size="14" aria-hidden="true" /></a>
            <NuxtLink :class="{ principal: !project.demo }" :to="'/' + lang + '/projects/' + project.id">{{ lang === 'es' ? 'Ver caso' : 'View case' }} <ArrowUpRight :size="14" aria-hidden="true" /></NuxtLink>
            <a v-if="project.repo" :href="project.repo" target="_blank" rel="noopener noreferrer"><Github :size="15" aria-hidden="true" /> {{ 'repoPrivate' in project && project.repoPrivate ? t('career.privateRepo') : 'GitHub' }}</a>
            <a v-if="'dockerHub' in project && project.dockerHub" :href="project.dockerHub" target="_blank" rel="noopener noreferrer">Docker Hub <ArrowUpRight :size="14" aria-hidden="true" /></a>
            <a v-if="'article' in project && project.article" :href="project.article" target="_blank" rel="noopener noreferrer">{{ t('career.medium') }} <ArrowUpRight :size="14" aria-hidden="true" /></a>
            <a v-if="project.brochure" :href="project.brochure[lang]" target="_blank" rel="noopener noreferrer" :aria-label="`${lang === 'es' ? 'Folleto PDF' : 'Brochure PDF'} · ${project.name}`"><BookOpen :size="15" aria-hidden="true" /> {{ lang === 'es' ? 'Folleto' : 'Brochure' }} <span class="file-type">PDF</span></a>
          </div>
        </div>
      </article>
    </div>
    <details class="additional" data-reveal>
      <summary>{{ lang === 'es' ? 'Más proyectos de código abierto' : 'More open-source projects' }}</summary>
      <ul><li v-for="project in additional" :key="project.id"><a :href="project.repo || project.source" target="_blank" rel="noopener noreferrer">{{ project.name }} · GitHub <ArrowUpRight :size="14" aria-hidden="true" /></a><span>{{ project.description[lang] }} · {{ project.proof?.[lang] }}</span></li></ul>
    </details>
  </div>
</template>

<style scoped>
.featured-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:clamp(1rem,3vw,1.5rem)}
.showcase-card{display:flex;min-width:0;flex-direction:column;border:1px solid var(--border);border-radius:.6rem;overflow:hidden;background:var(--bg);transition:border-color .15s}
.showcase-card:hover{border-color:var(--accent)}
.project-preview{display:block;aspect-ratio:1200/630;overflow:hidden;background:#101923}
.project-preview img{display:block;width:100%;height:100%;object-fit:contain}
.project-details{display:flex;flex:1;flex-direction:column;padding:clamp(1rem,3vw,1.6rem)}
.project-meta{display:flex;flex-wrap:wrap;align-items:center;gap:.35rem .65rem;color:var(--muted);font-size:.73rem;font-weight:650}
.project-status,.file-type{display:inline-block;border:1px solid var(--border);border-radius:100px;padding:.2rem .55rem;background:var(--bg)}
.project-title{display:flex;align-items:center;gap:.64rem;margin:.85rem 0 .45rem}.project-title img{object-fit:contain}
.project-title h3{font-size:clamp(1.37rem,3vw,1.92rem);letter-spacing:-.045em;line-height:1.15;margin:0}
.project-details>p{font-size:1rem;line-height:1.6;margin:0;color:var(--muted)}
.project-proof{margin-top:.56rem;color:var(--accent);font-size:1rem;font-weight:700}
.project-stack{display:flex;flex-wrap:wrap;gap:.43rem;list-style:none;padding:0;margin:1rem 0 1.1rem}
.project-stack li{border:1px solid var(--border);border-radius:6px;padding:.27rem .5rem;font-size:.68rem}
.project-links{display:flex;flex-wrap:wrap;gap:.4rem 1rem;align-items:center;border-top:1px solid var(--border);padding-top:.7rem;margin-top:auto}
.project-links a,.additional a{display:inline-flex;align-items:center;gap:.35rem;color:var(--accent);font-size:.82rem;font-weight:700;min-height:44px}
.file-type{font-size:.59rem;padding:.13rem .33rem;color:var(--muted)}
.additional{margin-top:1.2rem;border:1px solid var(--border);border-radius:16px;background:var(--surface);padding:.95rem 1.1rem}
.additional summary{cursor:pointer;font-weight:700;font-size:.89rem}
.additional ul{list-style:none;padding:0;margin:.35rem 0 0}.additional li{display:flex;flex-wrap:wrap;gap:0 .6rem;align-items:center;color:var(--muted);font-size:.8rem}
a:focus-visible,summary:focus-visible{outline:3px solid var(--accent);outline-offset:3px}.project-preview:focus-visible{outline-offset:-4px}
@media(min-width:701px){.showcase-card-wide{grid-column:1/-1;display:grid;grid-template-columns:1fr 1fr}.showcase-card-wide .project-preview{align-self:stretch;aspect-ratio:auto;min-height:240px}}
@media(max-width:700px){.featured-grid{grid-template-columns:1fr}}
@media(prefers-reduced-motion:reduce){.showcase-card{transition:none}}
.project-links .principal{background:var(--ink);color:var(--bg);padding:0 .85rem;border-radius:.35rem}
.additional summary{min-height:44px;align-content:center}
</style>
