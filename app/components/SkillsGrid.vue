<script setup lang="ts">
import { Bot, CodeXml, GitPullRequest, Layers3, Orbit, ScanLine, Workflow } from 'lucide-vue-next'
import groups from '../../data/skills.json'
const { locale } = useI18n()
const lang = computed(() => locale.value === 'en' ? 'en' : 'es')
const groupIcons = { agents: Workflow, evaluation: ScanLine, data: Layers3, delivery: Orbit }
const tools = [
  { name: 'Visual Studio Code', icon: CodeXml, es: 'Desarrollo y depuración', en: 'Development and debugging' },
  { name: 'ChatGPT', icon: Bot, es: 'Diseño, investigación y evaluación', en: 'Design, research, and evaluation' },
  { name: 'Codex', icon: GitPullRequest, es: 'Implementación y revisión de código', en: 'Implementation and code review' },
]
</script>

<template>
  <div class="skill-categories">
    <section v-for="group in groups" :key="group.id" class="skill-category" data-reveal>
      <div class="skill-heading">
        <span class="skill-symbol"><component :is="groupIcons[group.id as keyof typeof groupIcons]" :size="20" aria-hidden="true" /></span>
        <h3>{{ group.title[lang] }}</h3>
      </div>
      <ul><li v-for="skill in group.skills" :key="skill.name" class="skill-badge">{{ skill.name }}</li></ul>
    </section>
    <section class="tools-panel" data-reveal>
      <div><p class="eyebrow">{{ lang === 'es' ? 'Flujo de trabajo' : 'Workflow' }}</p><h3>{{ lang === 'es' ? 'Herramientas que uso' : 'Tools I use' }}</h3></div>
      <ul class="tools-list">
        <li v-for="tool in tools" :key="tool.name"><component :is="tool.icon" :size="22" aria-hidden="true" /><div><strong>{{ tool.name }}</strong><small>{{ tool[lang] }}</small></div></li>
      </ul>
    </section>
  </div>
</template>

<style scoped>
.skill-categories{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:1rem;margin-top:2.6rem}
.skill-category{padding:clamp(1.2rem,3vw,1.7rem);border:1px solid var(--border);border-radius:23px;background:var(--surface)}
.skill-heading{display:flex;align-items:center;gap:.75rem;margin-bottom:1.1rem}
.skill-heading h3,.tools-panel h3{font-size:1.07rem;letter-spacing:-.02em;margin:0}
.skill-symbol{display:grid;place-items:center;width:38px;height:38px;border:1px solid var(--border);border-radius:10px;color:var(--accent);background:var(--bg)}
ul{padding:0;margin:0;list-style:none}.skill-category ul{display:flex;flex-wrap:wrap;gap:.55rem}
.skill-badge{border:1px solid var(--border);background:var(--bg);padding:.42rem .72rem;border-radius:8px;font-size:.79rem}
.tools-panel{grid-column:1/-1;display:grid;gap:1.25rem;padding:clamp(1.2rem,3vw,1.7rem);border:1px solid var(--border);border-radius:23px;background:var(--surface)}
.tools-panel .eyebrow{margin:0 0 .4rem}
.tools-list{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:.6rem}
.tools-list li{display:flex;gap:.7rem;align-items:flex-start;border:1px solid var(--border);background:var(--bg);padding:.85rem;border-radius:12px}
.tools-list svg{color:var(--accent);flex:none}
.tools-list strong,.tools-list small{display:block}.tools-list strong{font-size:.86rem}.tools-list small{color:var(--muted);font-size:.72rem;line-height:1.4;margin-top:.22rem}
@media(max-width:670px){.skill-categories,.tools-list{grid-template-columns:1fr}}
</style>
