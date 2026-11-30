<script setup lang="ts">
import { Github, Linkedin, Mail, Bot, Sun, Moon, Languages, BookOpen } from 'lucide-vue-next'
const { t, locale, locales, setLocale } = useI18n()
const localePath = useLocalePath()
const assistant = useAssistantPanel()
const colorMode = useColorMode()
const nextLocale = computed(() => locales.value[(locales.value.findIndex(l => l.code === locale.value) + 1) % locales.value.length]!)
const switchLocalePath = useSwitchLocalePath()
function changeTheme() {
  const apply = () => { colorMode.preference = colorMode.value === 'dark' ? 'light' : 'dark' }
  const doc = document as Document & { startViewTransition?: (update: () => void) => { finished: Promise<void> } }
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches && doc.startViewTransition) {
    try { void doc.startViewTransition(apply).finished.catch(() => {}) } catch { apply() }
  } else apply()
}
</script>
<template>
  <a class="skip" href="#content">{{ t('nav.skip') }}</a>
  <header class="topbar"><nav class="shell topbar-inner" :aria-label="t('nav.label')">
    <NuxtLink :to="localePath('/')" class="brand"><img src="/images/logo.webp" width="44" height="44" alt="ob Dev"><span>Oscar Bahamonde<span class="brand-sub">Software · Data · AI</span></span></NuxtLink>
    <div class="header-socials">
      <a class="icon-button" href="https://github.com/bahamondex" aria-label="GitHub bahamondex" title="GitHub bahamondex"><Github :size="18" /></a>
      <a class="icon-button alternate-github" href="https://github.com/obahamonde" aria-label="GitHub obahamonde" title="GitHub obahamonde"><Github :size="18" /><span aria-hidden="true" /></a>
      <a class="icon-button" href="https://linkedin.com/in/obahamondem/" aria-label="LinkedIn" title="LinkedIn"><Linkedin :size="18" /></a>
      <a class="icon-button" href="mailto:oscar.bahamonde.dev@gmail.com" :aria-label="locale === 'es' ? 'Correo de Oscar' : 'Email Oscar'" :title="locale === 'es' ? 'Correo' : 'Email'"><Mail :size="18" /></a>
      <a class="icon-button" href="https://medium.com/@obahamonde" aria-label="Medium" title="Medium"><BookOpen :size="18" /></a>
      <button class="icon-button header-chat" :aria-label="locale === 'es' ? 'Hablar con el asistente' : 'Talk to the assistant'" aria-controls="oscar-assistant-panel" :aria-expanded="assistant.isOpen.value" @click="assistant.open()"><Bot :size="19"/></button>
    </div>
    <div class="header-actions">
      <a class="icon-button language-button" :href="switchLocalePath(nextLocale.code)" :hreflang="nextLocale.code" :aria-label="`${t('nav.language')} · ${locale.toUpperCase()}`" @click.prevent="setLocale(nextLocale.code)"><Languages :size="16" /><span>{{ locale.toUpperCase() }}</span></a>
      <button class="icon-button theme-button" :aria-label="t('nav.theme')" @click="changeTheme"><Sun class="sun-icon" :size="18" /><Moon class="moon-icon" :size="18" /></button>
    </div>
  </nav></header>
</template>
