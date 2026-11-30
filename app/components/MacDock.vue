<script setup lang="ts">
import { House, UserRound, BriefcaseBusiness, Blocks, FolderCode, Award, MessageCircle, BookOpen } from 'lucide-vue-next'
const { t } = useI18n()
const localePath = useLocalePath()
const route = useRoute()
const items = [
  { id: 'home', icon: House }, { id: 'bio', icon: UserRound }, { id: 'experience', icon: BriefcaseBusiness },
  { id: 'skills', icon: Blocks }, { id: 'projects', icon: FolderCode },
  { id: 'certifications', icon: Award }, { id: 'contact', icon: MessageCircle }, { id: 'blog', icon: BookOpen }
]
const active = useState('active-section', () => 'home')
</script>
<template>
  <nav class="dock-wrap" :aria-label="t('nav.label')"><ul class="dock">
    <li v-for="item in items" :key="item.id" class="dock-item">
      <NuxtLink :to="`${localePath('/')}#${item.id}`" :aria-label="t(`nav.${item.id}`)" :aria-current="active === item.id && !route.params.slug ? 'location' : undefined" :class="['dock-link', `dock-${item.id}`]">
        <component :is="item.icon" :size="25" :stroke-width="1.7" aria-hidden="true" /><span class="dock-tooltip">{{ t(`nav.${item.id}`) }}</span>
      </NuxtLink><span class="dock-dot" :class="{ active: active === item.id }" aria-hidden="true" />
    </li>
  </ul></nav>
</template>
