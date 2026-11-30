import career from '../../data/public-career.json' with { type: 'json' }
import topics from '../../knowledge/portfolio-context.json' with { type: 'json' }
import contact from '../../data/public-contact.json' with { type: 'json' }
import type { Locale } from './knowledge.js'

const normalize = (text: string) => text.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase()
  .replace(/[^a-z0-9]+/g, ' ').trim()
const historicalGlobantQuery = (text: string) => /\bglobant\b/.test(text) &&
  /\b(?:ganaba|gano|ganabas|pagaban|earn|earned|paid|historical|historico|prior salary|sueldo anterior|salario anterior)\b/.test(text) &&
  !/\b(?:expected|expectation|expectativas?|esperado|pretension)\b/.test(text)
const historicalQuestion = (text: string) => /\b(?:ganaba|pagaban|earn|earned|paid|salary history|historial salarial|previous salary|salario anterior)\b/.test(text) &&
  /\b(?:salary|salario|compensation|compensacion|sueldo|ganaba|pagaban|earnings)\b/.test(text)
const hiringQuestion = (text: string) => /\b(?:salary|salario|salarial(?:es)?|sueldo|compensation|compensacion|recruiter|reclutador|hiring|contratacion)\b/.test(text)
const hourlyQuestion = (text: string) => /\b(?:hourly|per hour|por hora|freelance rate|tarifa freelance)\b/.test(text)
const fdeQuestion = (text: string) => /\b(?:fde|forward deployed(?: engineer)?|senior (?:ai engineer|role|roles)|puesto senior)\b/.test(text)

export function referenceContext(query: string, locale: Locale) {
  const normalized = normalize(query.slice(0, 12000)), phrase = ` ${normalized} `
  const guidance = topics.map(topic => ({
    topic, score: topic.match.reduce((n, label) => n + (phrase.includes(` ${normalize(label)} `) ? normalize(label).split(' ').length ** 2 : 0), 0),
  })).filter(x => x.score).sort((a,b) => b.score - a.score).slice(0, 3)
    .map(({topic}) => ({ id: topic.id, notes: topic[locale], source: topic.source }))
  const facts: Record<string, unknown> = {}
  if (/\b(?:fde|forward deployed|roles?|recruiter|reclutador|remot[eo]|remote|ee uu|united states|estados unidos|us team)\b/.test(normalized)) {
    Object.assign(facts, career)
  }
  if (/\b(?:contact|contacto|telefono|phone|whatsapp|celular|lima|ubicacion|based|live)\b/.test(normalized)) {
    Object.assign(facts, { city: 'Lima, Peru', timezone: 'America/Lima', phone: contact.phone, email: contact.email })
  }
  if (/\b(?:resume|cv|ats|curriculum)\b/.test(normalized))
    facts.atsResumeUrl = new URL(contact.atsPath, 'https://oscarbahamonde.com').href
  if (historicalGlobantQuery(normalized)) {
    facts.globantHistoricalApproxUsdMonthly = contact.globantUsdMonthlyApproxHistorical
  } else if (hiringQuestion(normalized) && !historicalQuestion(normalized)) {
    facts.generalHiringExpectationUsdMonthly = contact.salaryUsdMonthly
    if (fdeQuestion(normalized)) facts.fdeStartingReferenceUsdMonthly = contact.fdeUsdMonthlyStartingReference
  }
  if (hourlyQuestion(normalized)) facts.indicativeFreelanceUsdPerHour = contact.freelanceUsdHourlyReference
  return { guidance, facts }
}

export function allowedPublicUsd(claim: string, sentence: string, query: string): boolean {
  const nums = [...claim.matchAll(/\d+(?:[.,]\d+)*/g)].map(x => Number(x[0].replace(/[.,](?=\d{3}(?:\D|$))/g, '').replace(',', '.')))
  const text = normalize(sentence), raw = sentence.toLowerCase(), q = normalize(query)
  // A product cost, quote, or payment status must not be expressed using these personal reference values.
  if (/\b(?:aws|ec2|lambda|token|cost to build|coste del proyecto|precio final|project quote|fixed price)\b/.test(text)) return false
  const monthly = /\b(?:per month|a month|monthly|al mes|por mes|mensual(?:es)?)\b/.test(text) || /\/\s*(?:mo(?:nth)?|mes)\b/.test(raw)
  if (nums.length === 1 && nums[0] === contact.freelanceUsdHourlyReference)
    return hourlyQuestion(q) && (hourlyQuestion(text) || /\/\s*h(?:r|our)?\b/.test(raw)) && !monthly && !historicalQuestion(text)
  if (!monthly) return false
  if (nums.length === 1 && nums[0] === contact.globantUsdMonthlyApproxHistorical)
    return historicalGlobantQuery(q) && /\bglobant\b/.test(text) && /\b(?:previous|historical|past|earned|previously|before|trabajaba|ganaba|historico|anterior)\b/.test(text)
  if (!hiringQuestion(q) || historicalQuestion(q) && !/\b(?:expected|expectation|expectativas?|esperado)\b/.test(q) || !hiringQuestion(text)) return false
  if (nums.length === 1 && nums[0] === contact.fdeUsdMonthlyStartingReference) return fdeQuestion(q) && fdeQuestion(text)
  return nums.length === 2 && nums[0] === contact.salaryUsdMonthly.min && nums[1] === contact.salaryUsdMonthly.max
}
