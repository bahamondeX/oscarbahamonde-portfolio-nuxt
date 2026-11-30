<script setup lang="ts">
import { cauceProjectSite } from '../utils/project-site'

const { t, locale } = useI18n()
</script>

<template>
  <section id="cauce-case" class="case-study">
    <div class="shell case-layout">
      <div>
        <p class="case-kicker">{{ t('bench.kicker') }}</p>
        <h2>Cauce <em>vs.</em> NGINX</h2>
        <p>{{ t('bench.problem') }}</p>
        <p>{{ t('bench.decision') }}</p>
        <nav class="case-links" :aria-label="t('bench.sources')">
          <a :href="cauceProjectSite(locale)">{{ t('bench.explore') }}</a>
          <a href="https://medium.com/@obahamonde/el-future-de-11-kb-que-encontramos-al-medir-cauce-contra-nginx-177810c52110">{{ t('career.medium') }}</a><a href="https://github.com/bahamondeX/cauce">GitHub</a><a href="https://hub.docker.com/r/obahamondev/cauce/tags">Docker Hub</a>
        </nav>
      </div>
      <div class="case-results">
        <table>
          <caption>{{ t('bench.metric') }}</caption>
          <thead><tr><th scope="col">TLS</th><th scope="col">Cauce</th><th scope="col">NGINX</th></tr></thead>
          <tbody><tr><th scope="row">40</th><td>{{ t('bench.cpu40') }}</td><td>{{ t('bench.nginx40') }}</td></tr>
          <tr><th scope="row">100</th><td>{{ t('bench.cpu100') }}</td><td>{{ t('bench.nginx100') }}</td></tr></tbody>
        </table>
        <p>{{ t('bench.result100') }}</p>
        <p>{{ t('bench.method') }}</p>
        <p class="release"><strong>{{ t('bench.releaseLabel') }}</strong> {{ t('bench.release') }}</p>
      </div>
    </div>
  </section>
</template>
