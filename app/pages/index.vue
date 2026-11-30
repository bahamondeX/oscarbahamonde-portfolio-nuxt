<script setup lang="ts">
import { ArrowUpRight, Mic2, Trophy, GraduationCap, CalendarDays, Bot } from 'lucide-vue-next'
const { t, locale } = useI18n()
const head = useLocaleHead()
const assistant = useAssistantPanel()
useHead(() => ({ htmlAttrs: head.value.htmlAttrs, link: head.value.link, meta: head.value.meta }))
useSeoMeta({ title: () => t('seo.title'), description: () => t('seo.description'), ogTitle: () => t('seo.title'), ogDescription: () => t('seo.description'), ogType: 'website', ogImage: 'https://oscarbahamonde.com/images/og.png', twitterImage: 'https://oscarbahamonde.com/images/og.png', twitterCard: 'summary_large_image' })
useHead({ script: [{ type: 'application/ld+json', innerHTML: JSON.stringify({ '@context': 'https://schema.org', '@graph': [
  { '@type': 'Person', '@id': 'https://oscarbahamonde.com/#oscar', name: 'Oscar Bahamonde', jobTitle: 'AI Systems Engineer', url: 'https://oscarbahamonde.com', image: 'https://oscarbahamonde.com/images/oscar-portrait.jpg', sameAs: ['https://github.com/bahamondex', 'https://github.com/obahamonde', 'https://linkedin.com/in/obahamondem/', 'https://medium.com/@obahamonde'] }
] }) }] })
useSectionMotion()
function openChat(service?: string) { assistant.open(service) }
</script>
<template>
  <SiteHeader />
  <MacDock />
  <main id="content">
    <section id="home" data-section class="atlas-hero">
      <div class="shell atlas-layout">
        <div class="atlas-copy">
          <p class="atlas-role">{{ t('map.role') }}</p>
          <h1>Oscar<br>Bahamonde<span>.</span></h1>
          <p class="atlas-intro">{{ t('map.intro') }}</p>
          <div class="atlas-actions">
            <a class="button primary" href="#cauce-case">{{ t('map.case') }}</a>
            <a class="text-link" href="#contact">{{ t('hero.cta') }} <ArrowUpRight :size="16"/></a>
          </div>
          <a class="atlas-index" href="#projects">{{ t('hero.work') }}</a>
        </div>
        <SystemMap />
      </div>
    </section>
    <CauceCase />
    <div class="trust-strip"><div class="shell"><span>{{ t('experience.trust') }}</span><strong>Globant</strong><strong>Dynata</strong><strong>Pronti AI</strong><strong>Huawei</strong><strong>Telefónica</strong></div></div>
    <section id="bio" data-section class="section shell bio-section">
      <div data-reveal class="numbered-heading" data-number="01"><p class="eyebrow">{{ t('bio.eyebrow') }}</p><h2>{{ t('bio.title') }}<br><span>{{ t('bio.accent') }}</span></h2><p class="body-copy">{{ t('bio.body') }}</p><p class="body-copy muted">{{ t('bio.body2') }}</p><a class="text-link" href="https://linkedin.com/in/obahamondem/">{{ t('bio.profile') }}<ArrowUpRight :size="17" /></a></div>
      <div class="bio-aside spotlight-card" data-reveal><div class="bio-profile-row"><div class="bio-photo"><NuxtImg src="/images/oscar-portrait.jpg" :alt="t('hero.photo')" width="128" height="128" format="webp" loading="lazy" /></div><span class="bio-monogram" aria-hidden="true">ob<span>↗</span></span></div><article class="achievement"><GraduationCap :size="24" /><div><h3>{{ t('bio.achievement1') }}</h3><p>{{ t('bio.detail1') }}</p></div></article><article class="achievement"><Trophy :size="24" /><div><h3>{{ t('bio.achievement2') }}</h3><p>{{ t('bio.detail2') }}</p></div></article><div class="achievement-metric" aria-hidden="true"><strong><span data-counter="50">50</span>+</strong><span>{{ locale === 'es' ? 'equipos · hackathon 2023' : 'teams · hackathon 2023' }}</span></div><div class="speaker"><Mic2 :size="18" />{{ t('bio.speaker') }}</div></div>
    </section>
    <section id="experience" data-section class="section section-tint"><div class="shell"><div class="section-heading numbered-heading" data-number="02" data-reveal><div><p class="eyebrow">{{ t('experience.eyebrow') }}</p><h2>{{ t('experience.title') }}<br><span>{{ t('experience.accent') }}</span></h2></div><p>{{ t('experience.intro') }}</p></div><LazyExperienceTimeline hydrate-on-visible /><a class="text-link" href="https://linkedin.com/in/obahamondem/">{{ t('experience.more') }}<ArrowUpRight :size="17" /></a></div></section>
    <section id="skills" data-section class="section shell"><div class="section-heading numbered-heading" data-number="03" data-reveal><div><p class="eyebrow">{{ t('skills.eyebrow') }}</p><h2>{{ t('skills.title') }}<br><span>{{ t('skills.accent') }}</span></h2></div><p>{{ t('skills.intro') }}</p></div><LazySkillsGrid hydrate-on-visible /></section>
    <section id="projects" data-section class="section section-projects"><div class="shell"><div class="section-heading numbered-heading" data-number="04" data-reveal><div><p class="eyebrow">{{ t('projects.eyebrow') }}</p><h2>{{ t('projects.title') }}<br><span>{{ t('projects.accent') }}</span></h2></div></div><LazyProjectShowcase hydrate-on-visible /></div></section>
    <section id="certifications" data-section class="section shell credential-section"><div class="section-heading numbered-heading" data-number="05" data-reveal><div><p class="eyebrow">{{ t('certifications.eyebrow') }}</p><h2>{{ t('certifications.title') }}<br><span>{{ t('certifications.accent') }}</span></h2></div><p>{{ t('certifications.body') }}</p></div><LazyCredentialsGrid hydrate-on-visible /><a class="text-link" href="https://linkedin.com/in/obahamondem/details/certifications/">{{ t('certifications.cta') }}<ArrowUpRight :size="17" /></a></section>
    <section id="blog" data-section class="section shell"><div class="section-heading numbered-heading" data-number="06" data-reveal><div><p class="eyebrow">{{ t('blog.eyebrow') }}</p><h2>{{ t('blog.title') }}<br><span>{{ t('blog.accent') }}</span></h2></div><p>{{ t('blog.intro') }}</p></div><LazyBlogFeed hydrate-on-visible /></section>
    <section id="contact" data-section class="section section-tint contact-section"><div class="shell"><div class="section-heading numbered-heading" data-number="07" data-reveal><div><p class="eyebrow">{{ t('contact.eyebrow') }}</p><h2>{{ t('contact.title') }}<br><span>{{ t('contact.accent') }}</span></h2></div><p>{{ t('contact.intro') }}</p></div><div class="contact-grid"><div class="assistant-invitation spotlight-card"><div class="invitation-orbit" aria-hidden="true"><Bot :size="58" :stroke-width="1.3" /><span>AI</span></div><p class="eyebrow">{{ locale === 'es' ? 'UNA IDEA ES UN BUEN COMIENZO' : 'AN IDEA IS A GOOD START' }}</p><h3>{{ locale === 'es' ? 'Conversemos sobre lo que viene.' : 'Let’s talk about what’s next.' }}</h3><p>{{ locale === 'es' ? 'Explora servicios, tecnologías y posibilidades con mi asistente de IA. A tu ritmo, en tu idioma.' : 'Explore services, technologies and possibilities with my AI assistant. At your pace, in your language.' }}</p><button class="button primary magnetic" type="button" @click="openChat()">{{ locale === 'es' ? 'Hablar con el asistente' : 'Talk to the assistant' }}<ArrowUpRight :size="18" /></button><span class="fineprint">{{ locale === 'es' ? 'O reserva una conversación conmigo.' : 'Or book a conversation with me.' }}</span></div><article class="booking-card"><div class="booking-heading"><CalendarDays :size="24" /><span class="mono">1:1 / CONSULTING</span></div><h3>{{ t('contact.meeting') }}</h3><div class="booking-price">S/20<span>{{ t('contact.duration') }}</span></div><p class="fineprint">{{ t('contact.schedule') }}</p><LazyBookingFlow hydrate-on-visible /></article></div><div class="contact-social"><span>{{ t('contact.email') }}</span><a href="mailto:oscar.bahamonde.dev@gmail.com">oscar.bahamonde.dev@gmail.com <ArrowUpRight :size="16" /></a><a href="https://github.com/bahamondex">GitHub bahamondex</a><a href="https://github.com/obahamonde">GitHub obahamonde</a><a href="https://linkedin.com/in/obahamondem/">LinkedIn</a><a href="https://medium.com/@obahamonde">Medium</a></div></div></section>
  </main>
  <SiteFooter />
</template>
