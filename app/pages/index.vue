<script setup lang="ts">
import { ArrowUpRight, Mic2, Trophy, GraduationCap, CalendarDays, Bot, FileText, Play } from 'lucide-vue-next'
import publicContact from '../../data/public-contact.json'
import { freelanceRate, salaryRange, serviceScope } from '../utils/portfolio-faq.mjs'
const { t, locale } = useI18n()
const head = useLocaleHead()
const assistant = useAssistantPanel()
useHead(() => ({ htmlAttrs: head.value.htmlAttrs, link: head.value.link, meta: head.value.meta }))
useSeoMeta({ title: () => t('seo.title'), description: () => t('seo.description'), ogTitle: () => t('seo.title'), ogDescription: () => t('seo.description'), ogType: 'website', ogImage: 'https://oscarbahamonde.com/images/og.png', twitterImage: 'https://oscarbahamonde.com/images/og.png', twitterCard: 'summary_large_image' })
useHead({ script: [{ type: 'application/ld+json', innerHTML: JSON.stringify({ '@context': 'https://schema.org', '@graph': [
  { '@type': 'Person', '@id': 'https://oscarbahamonde.com/#oscar', name: 'Oscar Bahamonde', jobTitle: 'AI Engineer', url: 'https://oscarbahamonde.com', image: 'https://oscarbahamonde.com/images/oscar-portrait.jpg', sameAs: ['https://github.com/bahamondex', 'https://github.com/obahamonde', 'https://linkedin.com/in/obahamondem/', 'https://medium.com/@obahamonde'] }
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
            <a class="button primary" href="#projects">{{ t('hero.work') }}</a>
            <a class="text-link" href="#cv"><FileText :size="16" aria-hidden="true" /> {{ t('career.cv') }}</a>
          </div>
          <a class="atlas-index" href="mailto:oscar.bahamonde.dev@gmail.com">{{ t('career.email') }} <ArrowUpRight :size="14" aria-hidden="true" /></a>
        </div>
        <SystemMap />
      </div>
    </section>
    <section class="shell career-proof" :aria-label="t('career.proof')">
      <p><strong>−80%</strong><span>{{ t('career.onboarding') }}</span></p>
      <p><strong>30+</strong><span>{{ t('career.eks') }}</span></p>
      <p><strong>{{ t('career.presales') }}</strong><span>Huawei · Telefónica</span></p>
    </section>
    <CauceCase />
    <div class="trust-strip"><div class="shell"><span>{{ t('experience.trust') }}</span><strong>Globant</strong><strong>Dynata</strong><strong>Pronti AI</strong><strong>Huawei</strong><strong>Telefónica</strong></div></div>
    <section id="bio" data-section class="section shell bio-section">
      <div data-reveal class="numbered-heading" data-number="01"><p class="eyebrow">{{ t('bio.eyebrow') }}</p><h2>{{ t('bio.title') }}<br><span>{{ t('bio.accent') }}</span></h2><p class="body-copy">{{ t('bio.body') }}</p><p class="body-copy muted">{{ t('bio.body2') }}</p><a class="text-link" href="https://linkedin.com/in/obahamondem/">{{ t('bio.profile') }}<ArrowUpRight :size="17" /></a></div>
      <div class="bio-aside spotlight-card" data-reveal><div class="bio-profile-row"><div class="bio-photo"><NuxtImg src="/images/oscar-portrait.jpg" :alt="t('hero.photo')" width="128" height="128" format="webp" loading="lazy" /></div><span class="bio-monogram" aria-hidden="true">ob<span>↗</span></span></div><article class="achievement"><GraduationCap :size="24" /><div><h3>{{ t('bio.achievement1') }}</h3><p>{{ t('bio.detail1') }}</p></div></article><article class="achievement"><Trophy :size="24" /><div><h3>{{ t('bio.achievement2') }}</h3><p>{{ t('bio.detail2') }}</p></div></article><div class="achievement-metric" aria-hidden="true"><strong><span data-counter="50">50</span>+</strong><span>{{ locale === 'es' ? 'equipos · hackathon 2023' : 'teams · hackathon 2023' }}</span></div><div class="speaker"><Mic2 :size="18" />{{ t('bio.speaker') }}</div></div>
    </section>
    <section id="experience" data-section class="section section-tint"><div class="shell"><div class="section-heading numbered-heading" data-number="02" data-reveal><div><p class="eyebrow">{{ t('experience.eyebrow') }}</p><h2>{{ t('experience.title') }}<br><span>{{ t('experience.accent') }}</span></h2></div><p>{{ t('experience.intro') }}</p></div><LazyExperienceTimeline hydrate-on-visible /><a class="text-link" href="https://linkedin.com/in/obahamondem/">{{ t('experience.more') }}<ArrowUpRight :size="17" /></a></div></section>
    <section id="cv" class="shell career-cv" aria-labelledby="cv-heading">
      <div class="cv-copy"><h2 id="cv-heading">{{ t('career.heading') }}</h2><p>{{ t('career.cvIntro') }}</p></div>
      <div class="cv-links">
        <a class="button" href="/cv/Oscar_Bahamonde_Professional_2026.pdf" download><FileText :size="16" aria-hidden="true" /> {{ t('career.professional') }} <small>PDF</small></a>
        <a class="button" :href="publicContact.atsPath" download><FileText :size="16" aria-hidden="true" /> {{ t('career.ats') }} <small>PDF</small></a>
      </div>
    </section>
    <section id="skills" data-section class="section shell"><div class="section-heading numbered-heading" data-number="03" data-reveal><div><p class="eyebrow">{{ t('skills.eyebrow') }}</p><h2>{{ t('skills.title') }}<br><span>{{ t('skills.accent') }}</span></h2></div><p>{{ t('skills.intro') }}</p></div><LazySkillsGrid hydrate-on-visible /></section>
    <section id="projects" data-section class="section section-projects"><div class="shell"><div class="section-heading numbered-heading" data-number="04" data-reveal><div><p class="eyebrow">{{ t('projects.eyebrow') }}</p><h2>{{ t('projects.title') }}<br><span>{{ t('projects.accent') }}</span></h2></div></div><LazyProjectShowcase hydrate-on-visible /></div></section>
    <section id="certifications" data-section class="section shell credential-section"><div class="section-heading numbered-heading" data-number="05" data-reveal><div><p class="eyebrow">{{ t('certifications.eyebrow') }}</p><h2>{{ t('certifications.title') }}<br><span>{{ t('certifications.accent') }}</span></h2></div><p>{{ t('certifications.body') }}</p></div><LazyCredentialsGrid hydrate-on-visible /><a class="text-link" href="https://linkedin.com/in/obahamondem/details/certifications/">{{ t('certifications.cta') }}<ArrowUpRight :size="17" /></a></section>
    <section id="blog" data-section class="section shell"><div class="section-heading numbered-heading" data-number="06" data-reveal><div><p class="eyebrow">{{ t('blog.eyebrow') }}</p><h2>{{ t('blog.title') }}<br><span>{{ t('blog.accent') }}</span></h2></div><p>{{ t('blog.intro') }}</p></div><article class="career-video">
      <div class="career-thumbnail"><img src="/images/media/engineering-youtube.webp" srcset="/images/media/engineering-youtube-small.webp 480w, /images/media/engineering-youtube.webp 800w" sizes="(max-width: 640px) 90vw, 360px" alt="" width="800" height="450" loading="lazy" decoding="async"><span aria-hidden="true"><Play :size="22" /></span></div>
      <div class="career-video-copy"><p class="eyebrow">{{ t('career.media') }}</p><h3 lang="es">Más herramientas, ¿mejor ingeniería? Lo que la IA no debería hacernos olvidar</h3><p>{{ t('career.videoSummary') }}</p><a class="text-link" href="https://www.youtube.com/watch?v=oLf1mgsvFYA">{{ t('career.video') }} <ArrowUpRight :size="16" aria-hidden="true" /></a></div>
    </article><LazyBlogFeed hydrate-on-visible /></section>
    <section id="contact" data-section class="section section-tint contact-section"><div class="shell"><div class="section-heading numbered-heading" data-number="07" data-reveal><div><p class="eyebrow">{{ t('contact.eyebrow') }}</p><h2>{{ t('contact.title') }}<br><span>{{ t('contact.accent') }}</span></h2></div><div><p>{{ t('contact.intro') }}</p><a class="text-link" href="mailto:oscar.bahamonde.dev@gmail.com">{{ t('career.email') }} <ArrowUpRight :size="16" aria-hidden="true" /></a></div></div><div class="contact-grid"><div class="assistant-invitation spotlight-card"><div class="invitation-orbit" aria-hidden="true"><Bot :size="58" :stroke-width="1.3" /><span>AI</span></div><p class="eyebrow">{{ locale === 'es' ? 'UNA IDEA ES UN BUEN COMIENZO' : 'AN IDEA IS A GOOD START' }}</p><h3>{{ locale === 'es' ? 'Conversemos sobre lo que viene.' : 'Let’s talk about what’s next.' }}</h3><p>{{ locale === 'es' ? 'Explora servicios, tecnologías y posibilidades con mi asistente de IA. A tu ritmo, en tu idioma.' : 'Explore services, technologies and possibilities with my AI assistant. At your pace, in your language.' }}</p><button class="button primary magnetic" type="button" @click="openChat()">{{ locale === 'es' ? 'Hablar con el asistente' : 'Talk to the assistant' }}<ArrowUpRight :size="18" /></button><span class="fineprint">{{ locale === 'es' ? 'O reserva una conversación conmigo.' : 'Or book a conversation with me.' }}</span></div><article class="booking-card"><div class="booking-heading"><CalendarDays :size="24" /><span class="mono">1:1 / CONSULTING</span></div><h3>{{ t('contact.meeting') }}</h3><div class="booking-price">S/20<span>{{ t('contact.duration') }}</span></div><p class="fineprint">{{ t('contact.schedule') }}</p><LazyBookingFlow hydrate-on-visible /></article></div><div class="engagement-info">
      <article><h3>{{ locale === 'es' ? 'Contratación' : 'Hiring' }}</h3><p>AI Engineer / Forward Deployed Engineer</p><p>{{ locale === 'es' ? 'Expectativa salarial:' : 'Salary expectation:' }} <strong>{{ salaryRange(locale === 'es') }}</strong> {{ locale === 'es' ? 'al mes, según el alcance y las responsabilidades.' : 'per month, depending on scope and responsibilities.' }}</p></article>
      <article><h3>{{ locale === 'es' ? 'Servicios freelance' : 'Freelance services' }}</h3><ul><li v-for="item in serviceScope[locale === 'es' ? 'es' : 'en']" :key="item">{{ item }}</li></ul><p>{{ locale === 'es' ? 'Tarifa orientativa:' : 'Indicative rate:' }} <strong>{{ freelanceRate(locale === 'es') }}/h</strong>. {{ locale === 'es' ? 'Cotización por alcance para proyectos definidos.' : 'Defined projects are quoted by scope.' }}</p></article>
    </div><div class="contact-social"><span>{{ t('contact.email') }}</span><a href="mailto:oscar.bahamonde.dev@gmail.com">oscar.bahamonde.dev@gmail.com <ArrowUpRight :size="16" /></a><a :href="'tel:' + publicContact.phone">{{ publicContact.phoneLabel }}</a><a href="https://github.com/bahamondex">GitHub bahamondex</a><a href="https://github.com/obahamonde">GitHub obahamonde</a><a href="https://linkedin.com/in/obahamondem/">LinkedIn</a><a href="https://medium.com/@obahamonde">Medium</a></div></div></section>
  </main>
  <SiteFooter />
</template>

<style scoped>
.career-proof{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));border-block-end:1px solid var(--border);gap:.75rem;padding-block:1rem 1.25rem}
.career-proof p{margin:0;display:grid;gap:.15rem}
.career-proof strong{font-size:clamp(1rem,2.5vw,1.5rem);color:var(--accent)}
.career-proof span,.career-video-copy>p:not(.eyebrow){color:var(--muted);font-size:.92rem}
.career-cv{display:flex;align-items:center;justify-content:space-between;gap:1rem;flex-wrap:wrap;border-block-end:1px solid var(--border);padding-block:1.5rem}
.career-cv h2{font-size:1.4rem;margin:0}.cv-copy p{margin:.3rem 0 0;color:var(--muted);font-size:.9rem}.cv-links{display:flex;gap:.65rem;flex-wrap:wrap}.cv-links a{min-height:44px}.cv-links small{color:var(--muted)}
.career-video{position:relative;display:grid;grid-template-columns:minmax(0,360px) 1fr;gap:clamp(.75rem,3vw,2rem);align-items:center;border:1px solid var(--border);border-radius:.7rem;overflow:hidden;margin-bottom:2rem;background:var(--surface)}
.career-thumbnail{position:relative;align-self:stretch;aspect-ratio:16/9;background:#111827}
.career-thumbnail img{display:block;width:100%;height:100%;object-fit:cover}.career-thumbnail span{display:grid;place-items:center;position:absolute;inset:auto auto 12px 12px;width:46px;height:46px;background:#111827;color:#fff;border-radius:50%}
.career-video-copy{padding:.85rem 1.15rem .85rem 0}.career-video-copy h3{font-size:clamp(1.05rem,2vw,1.4rem);margin:.35rem 0}.career-video-copy a{min-height:44px}.career-video-copy a::after{content:"";position:absolute;inset:0}.career-video:focus-within{outline:3px solid var(--blue);outline-offset:3px}.contact-section .section-heading>div:last-child p{max-width:42ch;color:var(--muted)}
.engagement-info{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:1rem;margin-top:1.35rem}
.engagement-info article{border:1px solid var(--border);border-radius:.8rem;padding:1rem 1.25rem;background:var(--surface)}
.engagement-info h3{font-size:1.05rem;margin:0 0 .55rem}.engagement-info p,.engagement-info ul{font-size:.89rem;color:var(--muted);margin:.35rem 0}.engagement-info ul{padding-left:1.1rem}.engagement-info strong{color:var(--ink)}
@media(max-width:640px){.engagement-info{grid-template-columns:1fr}.career-proof{grid-template-columns:repeat(2,minmax(0,1fr))}.career-video{grid-template-columns:1fr;gap:0}.career-video-copy{padding:1rem}}
</style>
