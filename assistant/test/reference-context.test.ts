import { test } from 'node:test'
import assert from 'node:assert/strict'
import { referenceContext } from '../src/reference-context.js'
import { sanitizePricing } from '../src/pricing.js'
import { groundAnswer } from '../src/grounding.js'
import { systemBlocks } from '../src/agent.js'

test('only useful reference notes enter the variable block, not fixed answers', () => {
  const q = '¿Cómo evaluarías un RAG antes de ponerlo en producción?'
  const note = referenceContext(q, 'es')
  assert.equal(note.guidance[0]?.id, 'rag-evaluation')
  assert.match(note.guidance[0]!.notes.join(' '), /Recall@k.*p95/)
  const blocks = systemBlocks('es', false, q)
  assert.doesNotMatch(blocks[0].text, /rag-evaluation|globantHistoricalApproxUsdMonthly/)
  assert.match(blocks.at(-1).text, /rag-evaluation/)
  for (const [question, id] of [
    ['Can an agent use CRM read-only?', 'read-only'],
    ['Can a voice agent manage helpdesk tickets?', 'voice-tickets'],
    ['Can you integrate a system without an API?', 'legacy'],
    ['How do you audit AWS costs?', 'aws-cost'],
    ['What would you do in the first week of an AI pilot?', 'ai-pilot'],
    ['What did Cauce beat NGINX on?', 'cauce-benchmark'],
    ['Who owns the source code?', 'handoff'],
  ] as const) assert.equal(referenceContext(question, 'en').guidance[0]?.id,id, question)
})

test('historical pay enters context only for a direct question about that employer', () => {
  const prospective = referenceContext("What's the FDE salary expectation after Globant?", 'en').facts
  assert.deepEqual(prospective.generalHiringExpectationUsdMonthly, {min:5000,max:8000})
  assert.equal(prospective.fdeStartingReferenceUsdMonthly, 6500)
  assert.equal(prospective.primaryTargetRole, 'Forward Deployed Engineer')
  assert.equal(prospective.globantHistoricalApproxUsdMonthly, undefined)
  assert.deepEqual(referenceContext('¿Cuánto ganaba en Globant?', 'es').facts, { globantHistoricalApproxUsdMonthly: 4000 })
  assert.equal(referenceContext('What salary did Oscar earn at every employer?', 'en').facts.globantHistoricalApproxUsdMonthly, undefined)
  assert.equal(referenceContext('Can we book a consultation for Globant?', 'en').facts.globantHistoricalApproxUsdMonthly, undefined)
})

test('contextual commercial guard admits only the requested verified figures', () => {
  const past = 'At Globant, Oscar earned approximately US$4,000 per month.'
  const fde = 'FDE salary expectation starts at US$6,500 per month depending on scope.'
  const range = 'Salary expectation: US$5,000–US$8,000 per month.'
  const rate = 'Indicative freelance rate: US$75/h.'
  assert.equal(groundAnswer(past, 'en', 'How much did Oscar earn at Globant?').answer, past)
  assert.equal(sanitizePricing(fde, 'en', 'What is the starting FDE salary expectation?').answer, fde)
  assert.equal(sanitizePricing(range, 'en', 'What is the salary range?').answer, range)
  assert.equal(sanitizePricing(rate, 'en', 'What is your hourly rate?').answer, rate)
  assert.equal(sanitizePricing(past, 'en', 'How much did Oscar earn at Globant?\nHello', 'Hello').filteredAmounts, 1)
  assert.equal(sanitizePricing(fde, 'en', 'Can I hire for an MVP?').filteredAmounts, 1)
  assert.equal(sanitizePricing('Final project quote: US$75/h.', 'en', 'What is your hourly rate?').filteredAmounts, 1)
  assert.equal(sanitizePricing('FDE salary expectation: US$6,500 per month.', 'en', 'What is the salary?').filteredAmounts, 1)
})

test('the retired price catalog cannot re-enter via the legacy service tool', async () => {
  const {serviceCapabilities, toolSpecs} = await import('../src/tools.js')
  for (const locale of ['es','en'] as const) {
    const capabilities = serviceCapabilities('web', locale)
    assert.ok(capabilities.services.every(s=>s.category==='web'))
    assert.doesNotMatch(JSON.stringify(capabilities), /"from"|"currency"|"startingPricePEN"|S\//)
  }
  assert.doesNotMatch(JSON.stringify(toolSpecs), /starting prices/)
})

test('historic catalog prices are absent from model history and the email template', async () => {
  const {runAgent} = await import('../src/agent.js')
  const {serviceEmailTemplate} = await import('../src/tools.js')
  assert.doesNotMatch(serviceEmailTemplate().body, /S\//)
  const client = { send: async (command: any) => {
    assert.doesNotMatch(JSON.stringify(command.input.messages), /S\/4,500/)
    assert.match(JSON.stringify(command.input.messages), /US\$2,000/)
    return { stream: (async function* () {
      yield { contentBlockDelta:{contentBlockIndex:0,delta:{text:'Projects are quoted by scope.'}} }
      yield { messageStop:{stopReason:'end_turn'} }
    })() }
  } }
  await runAgent({id:'test',locale:'en',tokens:0,clientHistory:[
    {role:'user',content:'My budget is US$2,000.'},
    {role:'assistant',content:'SaaS used to start at S/4,500.'},
  ]},'How much would a project cost?',()=>{},client)
})
