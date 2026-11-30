<script setup lang="ts">
import { Braces, Cloud, CodeXml, Database, Search, DatabaseZap, Fingerprint, Layers3, Radar, ScanLine, ShieldCheck, Terminal, Workflow } from 'lucide-vue-next'
import type { Component } from 'vue'
import groups from '../../data/skills.json'

const { locale } = useI18n()
const lang = computed(() => locale.value === 'en' ? 'en' : 'es')
const groupIcons = { agents: Workflow, evaluation: ScanLine, storage: Database, data: Layers3, delivery: CodeXml, cloud: Cloud }
const conceptIcons: Record<string, Component> = {
  RAG: Search,
  'LLM evaluations': Radar,
  Guardrails: ShieldCheck,
  Pinecone: DatabaseZap,
  SQL: Braces,
  'OAuth 2.0': Fingerprint,
}
const conceptNames: Record<string, { en: string, es: string }> = {
  'LLM evaluations': { en: 'LLM evaluations', es: 'Evaluación de LLM' },
}
const tools: Array<{ name: string, brand?: string, glyph?: Component, es: string, en: string }> = [
  { name: 'Visual Studio Code', brand: 'vscode', es: 'Desarrollo y depuración', en: 'Development and debugging' },
  { name: 'ChatGPT', brand: 'openai', es: 'Diseño, investigación y evaluación', en: 'Design, research, and evaluation' },
  { name: 'Codex', glyph: Terminal, es: 'Implementación y revisión de código', en: 'Implementation and code review' },
  { name: 'Zsh', glyph: Terminal, es: 'Shell, automatización y flujos de terminal', en: 'Shell, automation, and terminal workflows' },
  { name: 'GitHub', brand: 'github', es: 'Control de versiones y colaboración', en: 'Version control and collaboration' },
  { name: 'Docker', brand: 'docker', es: 'Contenedores y entornos reproducibles', en: 'Containers and reproducible environments' },
]
</script>

<template>
  <div class="skill-categories">
    <section v-for="group in groups" :key="group.id" class="skill-category" data-reveal>
      <div class="skill-heading">
        <span class="skill-symbol"><component :is="groupIcons[group.id as keyof typeof groupIcons]" :size="20" aria-hidden="true" /></span>
        <h3>{{ group.title[lang] }}</h3>
      </div>
      <ul>
        <li v-for="skill in group.skills" :key="skill.name" class="skill-badge">
          <component :is="conceptIcons[skill.name]" v-if="conceptIcons[skill.name]" :size="15" class="concept-glyph" aria-hidden="true" />
          <span v-else class="brand-mark" aria-hidden="true"><img :src="skill.icon" alt="" width="15" height="15" loading="lazy" decoding="async"></span>
          {{ conceptNames[skill.name]?.[lang] ?? skill.name }}
        </li>
      </ul>
    </section>
    <section class="tools-panel" data-reveal>
      <div><p class="eyebrow">{{ lang === 'es' ? 'Flujo de trabajo' : 'Workflow' }}</p><h3>{{ lang === 'es' ? 'Herramientas que uso' : 'Tools I use' }}</h3></div>
      <ul class="tools-list">
        <li v-for="tool in tools" :key="tool.name">
          <span class="tool-symbol" :class="{ 'tool-symbol-brand': tool.brand }" aria-hidden="true">
            <img v-if="tool.brand" :src="`/icons/${tool.brand}.svg`" alt="" width="22" height="22" loading="lazy" decoding="async">
            <component :is="tool.glyph" v-else :size="22" />
          </span>
          <div><strong>{{ tool.name }}</strong><small>{{ tool[lang] }}</small></div>
        </li>
      </ul>
    </section>
  </div>
</template>

<style scoped>
.skill-categories{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:1rem;margin-top:2.6rem}
.skill-category{padding:clamp(1.2rem,3vw,1.7rem);border:1px solid var(--line);border-radius:23px;background:var(--surface)}
.skill-heading{display:flex;align-items:center;gap:.75rem;margin-bottom:1.1rem}
.skill-heading h3,.tools-panel h3{font-size:1.07rem;letter-spacing:-.02em;margin:0}
.skill-symbol{display:grid;place-items:center;width:38px;height:38px;border:1px solid var(--line);border-radius:10px;color:var(--accent);background:var(--bg)}
ul{padding:0;margin:0;list-style:none}.skill-category ul{display:flex;flex-wrap:wrap;gap:.55rem}
.skill-badge{display:inline-flex;align-items:center;gap:.42rem;border:1px solid var(--line);background:var(--bg);padding:.34rem .58rem .34rem .36rem;border-radius:8px;font-size:.79rem}
.tools-panel{grid-column:1/-1;display:grid;gap:1.25rem;padding:clamp(1.2rem,3vw,1.7rem);border:1px solid var(--line);border-radius:23px;background:var(--surface)}
.tools-panel .eyebrow{margin:0 0 .4rem}
.tools-list{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:.6rem}
.tools-list li{display:flex;gap:.7rem;align-items:flex-start;border:1px solid var(--line);background:var(--bg);padding:.85rem;border-radius:12px}
.brand-mark,.tool-symbol{display:grid;place-items:center;flex:none}
.brand-mark{width:24px;height:24px;border-radius:5px;background:#fff;border:1px solid #e3e7ee}
.brand-mark img,.tool-symbol img{display:block;object-fit:contain}
.concept-glyph{flex:none;margin:0 4px;color:var(--accent)}
.tool-symbol{width:38px;height:38px;border:1px solid var(--line);border-radius:9px;color:var(--accent);background:var(--surface)}
.tool-symbol-brand{background:#fff;border-color:#e3e7ee}

.tools-list strong,.tools-list small{display:block}.tools-list strong{font-size:.86rem}.tools-list small{color:var(--muted);font-size:.72rem;line-height:1.4;margin-top:.22rem}
@media(max-width:760px){.tools-list{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:580px){.skill-categories{grid-template-columns:1fr}}
@media(max-width:400px){.tools-list{grid-template-columns:1fr}}
</style>
