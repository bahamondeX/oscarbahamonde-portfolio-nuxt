<script setup lang="ts">
import { ArrowUpRight, ArrowLeft, BookOpen, Github } from 'lucide-vue-next'
import projects from '../../../data/projects.json'
import { projectSite } from '../../utils/project-site'

const route = useRoute()
const { locale, t } = useI18n()
const head = useLocaleHead()
const lang = computed(() => locale.value === 'en' ? 'en' : 'es')
const project = computed(() => projects.find(p => p.id === route.params.slug && 'featured' in p && p.featured))
if (!project.value) throw createError({ statusCode: 404, statusMessage: 'Project not found' })
const card = computed(() => project.value!)
const cover = computed(() => lang.value === 'es' && card.value.coverEs ? card.value.coverEs : card.value.image)
const absoluteCover = computed(() => new URL(cover.value, 'https://oscarbahamonde.com').href)

useHead(() => ({ htmlAttrs: head.value.htmlAttrs, link: head.value.link, meta: head.value.meta }))
useSeoMeta({
  title: () => card.value.name + ' · Oscar Bahamonde',
  description: () => card.value.description[lang.value],
  ogTitle: () => card.value.name + ' · Oscar Bahamonde',
  ogDescription: () => card.value.description[lang.value],
  ogType: 'website',
  ogImage: () => absoluteCover.value,
  twitterImage: () => absoluteCover.value
})
</script>

<template>
  <SiteHeader />
  <main id="content" class="shell section project-page">
    <NuxtLink class="text-link" :to="'/' + lang + '#projects'"><ArrowLeft :size="16" aria-hidden="true" /> {{ lang === 'es' ? 'Todos los proyectos' : 'All projects' }}</NuxtLink>
    <p class="eyebrow">{{ card.impact[lang] }} · {{ card.imageKind[lang] }}</p>
    <h1>{{ card.name }}</h1>
    <p class="lead-copy">{{ card.description[lang] }}</p>
    <p v-if="card.proof" class="scope">{{ card.proof[lang] }}</p>
    <div class="links">
      <a v-if="card.demo" :href="projectSite(card, lang)" class="button primary">{{ card.id === 'cauce' ? t('bench.projectSite') : lang === 'es' ? 'Abrir proyecto' : 'Open project' }} <ArrowUpRight :size="16" aria-hidden="true" /></a>
      <a v-if="card.repo" :href="card.repo" class="button"><Github :size="16" aria-hidden="true" /> {{ 'repoPrivate' in card && card.repoPrivate ? t('career.privateRepo') : 'GitHub' }}</a>
      <a v-if="'dockerHub' in card && card.dockerHub" :href="card.dockerHub" class="button">Docker Hub <ArrowUpRight :size="16" aria-hidden="true" /></a>
      <a v-if="'article' in card && card.article" :href="card.article" class="button">{{ t('career.medium') }} <ArrowUpRight :size="16" aria-hidden="true" /></a>
      <a v-if="card.brochure" :href="card.brochure[lang]" class="button"><BookOpen :size="16" aria-hidden="true" /> {{ lang === 'es' ? 'Folleto PDF' : 'PDF brochure' }}</a>
    </div>
    <img :src="cover" :alt="card.imageAlt[lang]" class="project-cover" width="1200" :height="card.id === 'ob-auth' ? 480 : 630" loading="eager" decoding="async">
    <h2>{{ lang === 'es' ? 'Tecnologías' : 'Technologies' }}</h2>
    <ul class="stack"><li v-for="item in card.stack" :key="item">{{ item }}</li></ul>
  </main>
  <CauceCase v-if="card.id === 'cauce'" />
  <SiteFooter />
</template>

<style scoped>
.project-page{max-width:1050px}.eyebrow{margin-top:2rem}.project-page h1{font-size:clamp(2.5rem,7vw,5.25rem);line-height:1.05;margin:.25rem 0 .9rem;letter-spacing:-.06em}
.lead-copy{font-size:clamp(1.12rem,2vw,1.42rem);max-width:65ch}.scope{max-width:70ch;color:var(--muted)}
.links,.stack{display:flex;gap:.65rem;flex-wrap:wrap}.links{margin:1.5rem 0}.links a{min-height:44px}
.project-cover{width:100%;height:auto;border-radius:1.25rem;border:1px solid var(--border);background:#101923;object-fit:contain}
.project-page h2{margin:1.5rem 0 .5rem;font-size:1.22rem}.stack{padding:0;list-style:none}
.stack li{border:1px solid var(--border);padding:.35rem .68rem;border-radius:8px}
</style>
