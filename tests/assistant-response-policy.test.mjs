import assert from 'node:assert/strict'
import test from 'node:test'
import {assistantLocale,constrainAssistantReply,requestsCode} from '../app/utils/assistant-response-policy.mjs'
import {publicPortfolioReply} from '../app/utils/portfolio-faq.mjs'

test('answers use the question language, not the site locale', () => {
  assert.equal(assistantLocale('How would you connect voice calls to an existing CRM?', 'es'),'en')
  assert.equal(assistantLocale('¿Cómo integrarías un agente de voz con el CRM que ya tenemos?', 'en'),'es')
  assert.equal(assistantLocale('Explica RAG. Responde en inglés.', 'es'),'en')
  assert.match(publicPortfolioReply('¿Puede trabajar desde Perú con un equipo de EE. UU.?','en'), /Sí.*Lima.*equipos de EE/)
  assert.match(publicPortfolioReply('What roles is Oscar looking for?','es'),/first choice.*Forward Deployed Engineer/)
})

test('suppresses unsolicited code and caps prose, but preserves code explicitly requested', () => {
  const long = 'Use an event stream and monitor consumer lag. '.repeat(55)
  const raw = long + '\n\n```python\ndef dispatch():\n  return do_work()\n```'
  const answer = constrainAssistantReply(raw,'How would you design this architecture?','en')
  assert.ok(answer.split(/\s+/).length<120)
  assert.doesNotMatch(answer,/def dispatch|return do_work|```/)
  assert.equal(constrainAssistantReply(raw,'Show me an example in Python','en'),raw.trim())
  assert.equal(requestsCode('Explica el patrón sin código.'),false)
  assert.equal(requestsCode('¿Puedes dar un ejemplo en Python?'),true)
  assert.ok(constrainAssistantReply(long,'Compare tradeoffs in two scenarios','en').split(/\s+/).length<=180)
})
