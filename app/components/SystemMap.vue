<script setup lang="ts">
const { t } = useI18n()
const localePath = useLocalePath()
const nodes = [
  { id: 'cauce', name: 'Cauce', x: 92, y: 120, path: 'M260 225 202 194 202 177 92 120' },
  { id: 'voz', name: 'Voz Studio', x: 418, y: 115, path: 'M260 225 325 191 325 164 418 115' },
  { id: 'connectivity', name: 'Connectivity', x: 102, y: 306, path: 'M260 225 197 258 161 258 102 289 102 306' },
  { id: 'aegis', name: 'Aegis', x: 419, y: 306, path: 'M260 225 324 259 354 259 419 293 419 306' }
]
</script>

<template>
  <figure class="system-map">
    <svg viewBox="0 0 520 390" role="group" :aria-label="t('map.title')">
      <defs>
        <pattern id="plane-grid" width="48" height="25" patternUnits="userSpaceOnUse">
          <path d="M0 0 48 25M48 0 0 25" fill="none" stroke="#7091be" stroke-opacity=".21" stroke-width=".85"/>
        </pattern>
        <clipPath id="face-mask"><path d="M206 123 260 92 314 123V188L260 219 206 188Z"/></clipPath>
      </defs>
      <g aria-hidden="true">
        <path d="m6 216 247-128 259 133-249 134Z" fill="#142540" stroke="#425b79"/>
        <path d="m6 216 247-128 259 133-249 134Z" fill="url(#plane-grid)"/>
        <path d="m6 222 257 139 249-134M6 228l257 139 249-134" fill="none" stroke="#354d70"/>
      </g>
      <a v-for="(node,i) in nodes" :key="node.id" :href="localePath('/projects/' + node.id)" class="map-node"
         :style="{ '--delay': (i * 0.95) + 's' }" :aria-label="node.name">
        <g aria-hidden="true">
          <path :d="node.path" class="trace"/>
          <path :d="node.path" class="pulse" pathLength="100"/>
          <g :transform="'translate(' + node.x + ' ' + node.y + ')'">
            <path d="m-20 0 20-11L20 0v8L0 19-20 8Z" fill="#2358ac" stroke="#8db5ff"/>
            <path d="M-20 0 0-11 20 0 0 11Z" fill="#75a7ff"/>
            <circle r="3.5" fill="#101f35"/>
            <rect x="-72" y="-60" width="144" height="86" fill="transparent"/>
            <rect class="label" x="-68" y="-56" width="136" height="38" rx="3"/>
            <text text-anchor="middle" y="-31">{{ node.name }}</text>
          </g>
        </g>
      </a>
      <g aria-hidden="true" pointer-events="none">
        <path d="m184 219 76-40 76 40v13l-76 41-76-41Z" fill="#204374" stroke="#77a9f9"/>
        <path d="m184 219 76-40 76 40-76 41Z" fill="#325d95" stroke="#83b1ff"/>
        <path d="m188 208 72-38 72 38v9l-72 39-72-39Z" fill="#172d4a" stroke="#6ea6ff"/>
        <path d="m188 208 72-38 72 38-72 39Z" fill="#244b75" stroke="#9ac8ff"/>
        <g transform="translate(260 230) scale(1.18) translate(-260 -230)">
        <path d="m196 119 64-37 64 37v76l-64 37-64-37Z" fill="#081524" stroke="#98f2da" stroke-width="2"/>
        <image href="/images/portrait-400.avif" x="206" y="92" width="108" height="127" preserveAspectRatio="xMidYMin slice" clip-path="url(#face-mask)"/>
        <path d="m206 123 54-31 54 31v65l-54 31-54-31Z" fill="none" stroke="#74baaf"/>
      </g>
      </g>
    </svg>
    <figcaption><span class="key-line"/> {{ t('map.title') }}</figcaption>
  </figure>
</template>

<style scoped>
.system-map{margin:0;min-width:0;align-self:center;color:#bed0e5}
svg{display:block;width:100%;overflow:visible}
figcaption{display:flex;align-items:center;justify-content:center;gap:.7rem;font: .75rem/1.5 var(--mono);margin:.2rem 0 0}
.key-line{width:2rem;height:1px;background:#91e6d1}
.map-node{outline:0;color:white}
.trace,.pulse{fill:none;stroke-linecap:round;pointer-events:none}
.trace{stroke:#86abdf;stroke-width:2}
.pulse{stroke:#a4ffe3;stroke-width:4;stroke-dasharray:7 100;opacity:0}
.label{fill:#13263e;stroke:#7793b5}
text{fill:#edf6ff;font:600 16px var(--mono)}
.map-node:is(:hover,:focus-visible) .trace{stroke:#a4ffe3;stroke-width:4}
.map-node:is(:hover,:focus-visible) .label{stroke:#a4ffe3;stroke-width:3;fill:#214659}
@media(min-width:701px) and (prefers-reduced-motion:no-preference){
  .pulse{animation:transmit .95s linear var(--delay) 1}
  .label{animation:receive .95s ease-out var(--delay) 1}
}
@media(max-width:700px){text{font:600 21px var(--display)} .label{stroke-width:1.5}}
.system-map:focus-within .pulse,.system-map:focus-within .label{animation:none}
@keyframes transmit{0%{stroke-dashoffset:7;opacity:0}12%,90%{opacity:1}100%{stroke-dashoffset:-100;opacity:0}}
@keyframes receive{70%,95%{stroke:#a4ffe3;fill:#214659}}
</style>
