/** @param {string} input */
const folded = input => input.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase()
const esWords = new Set('que como cuanto cual donde puede puedes desde tengo quiero experiencia disena disenarias integrarias harias para segun trabaja trabajar ofrecemos tiene haria dame muestra explicame mejorar diseña trabajo puedo necesitamos español'.split(' '))
const enWords = new Set('what which how can would from with does whose have where why when could tell show give explain design build your hire english need'.split(' '))

/** @param {string} input @param {string} fallback @returns {'es'|'en'} */
export function assistantLocale(input, fallback) {
  const s = folded(input)
  if (/\b(?:responde|respond|answer|reply)\s+(?:solo |only )?(?:en|in)\s+(?:ingles|english)\b/i.test(s)) return 'en'
  if (/\b(?:responde|respond|answer|reply)\s+(?:solo |only )?(?:en|in)\s+(?:espanol|spanish)\b/i.test(s)) return 'es'
  const words = s.match(/[a-z]+/g) ?? []
  const es = words.filter(w=>esWords.has(w)).length + (/¿|¡/.test(input) ? 2 : 0)
  const en = words.filter(w=>enWords.has(w)).length
  return es>en ? 'es' : en>es ? 'en' : fallback==='en' ? 'en' : 'es'
}

/** @param {string} input */
export function requestsCode(input) {
  const s = folded(input)
  if (/\b(?:sin|no|without|don't|do not|no pongas|no incluyas)\s+(?:incluir\s+|include\s+|write\s+|mostrar\s+)?(?:code|codigo|snippets?|fragmentos de codigo)\b/.test(s)) return false
  return /\b(?:code|coding|codigo|snippet|script|pseudocodigo|pseudocode|implementacion en (?:python|typescript|rust|javascript|sql)|implementation in (?:python|typescript|rust|javascript|sql))\b/.test(s)
    && /\b(?:show|give|provide|generate|write|implement|example|sample|dame|muestrame|muestra|escribe|genera|implementa|ejemplo|comparte|puedes dar)\b/.test(s)
    || /\b(?:example|ejemplo) (?:in|en) (?:python|typescript|rust|javascript|sql|go|bash|yaml|java)\b/.test(s)
}

/** @param {string} input @param {string} query @param {string} locale */
export function constrainAssistantReply(input, query, locale) {
  if (requestsCode(query)) return input.trim()
  let fence = ''
  const parts = []
  for (const row of input.split('\n')) {
    const marker = row.match(/^\s*(```+|~~~+)/)?.[1]
    if (marker) {
      if (!fence) fence=marker[0] ?? ''
      else if (marker.startsWith(fence)) fence=''
      continue
    }
    if (fence || /^(?: {4}|\t)\S/.test(row) ||
       /^\s*(?:async\s+)?(?:def \w+\(|class \w+[(:{]|function\s+\w+\(|import \w+|from \S+ import |(?:const|let|var) \w+\s*=|SELECT .+ FROM |CREATE TABLE\b|#include\b|package main\b|fn \w+\(|@[\w.]+\(|(?:return|yield)\s+\S*\(|[{}]\s*[,]?\s*$)/i.test(row)) continue
    parts.push(row)
  }
  let text = parts.join('\n').replace(/\n{3,}/g,'\n\n').trim()
  const multi = (query.match(/\?/g) ?? []).length >= 2 || /\b(?:trade.?offs|pros and cons|compara|compare|multi.?part|varios escenarios)\b/i.test(query)
  const max = multi ? 180 : 119
  if (!multi) {
    let count = 0
    const lines = text.split('\n')
    const extra = lines.findIndex(line => /^\s*(?:[-*]\s+|[1-9][0-9]*[.)]\s+)/.test(line) && ++count > 4)
    if (extra >= 0) text = lines.slice(0,extra).join('\n').replace(/(?:^|\n)\s*(?:#{1,6} .+|\*\*[^\n]+\*\*)\s*$/,'').trimEnd()
  }
  const words = [...text.matchAll(/\S+/g)]
  if (words.length > max) {
    const last = words[max-1]
    const prefix = text.slice(0, (last?.index ?? 0) + (last?.[0].length ?? 0))
    const stops = [...prefix.matchAll(/[.!?](?=\s|$)/g)]
    const end = stops.at(-1)?.index
    text = end !== undefined && end > prefix.length * .45 ? prefix.slice(0,end+1) : prefix.replace(/[,;:\s]+$/,'')+'…'
  }
  return text || (locale === 'es'
    ? 'Puedo explicarte el diseño sin código. ¿Qué parte te interesa más: el flujo de datos, la confiabilidad o la operación?'
    : 'I can explain the design without code. Which matters most to you: data flow, reliability, or operations?')
}
