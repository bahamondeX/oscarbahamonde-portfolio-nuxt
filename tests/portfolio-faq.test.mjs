import test from 'node:test'
import assert from 'node:assert/strict'
import { publicPortfolioReply } from '../app/utils/portfolio-faq.mjs'

test('direct answers separate hiring, hourly projects, and the short consultation', () => {
  assert.match(publicPortfolioReply("What's his expected salary?", 'es'), /US\$5,000–US\$8,000 per month/)
  assert.match(publicPortfolioReply('¿Cuál es la expectativa salarial?', 'en'), /US\$5\.000–US\$8\.000 al mes/)
  assert.match(publicPortfolioReply('How much does he charge per hour?', 'en'), /US\$75\/h.*quoted by scope/)
  assert.match(publicPortfolioReply('¿Cuál es tu tarifa por hora?', 'es'), /US\$75\/h.*cotizan por alcance/)
  assert.match(publicPortfolioReply('¿Qué incluye la consulta de S/20?', 'es'), /S\/20 por 30 minutos/)
  assert.match(publicPortfolioReply('¿Cuánto ganaba en Globant?', 'es'), /Globant.*US\$4\.000 al mes.*histórica/)
  assert.doesNotMatch(publicPortfolioReply('What exact salary did Oscar earn at every employer?', 'en'), /5,000|8,000|75/)
})

test('phone, location, CV, service overview have concise verified replies', () => {
  assert.match(publicPortfolioReply('His contact number?', 'en'), /tel:\+51931271761/)
  assert.match(publicPortfolioReply('¿En qué ciudad vive y cuál es su número?', 'es'), /Lima, Perú.*tel:\+51931271761/)
  assert.match(publicPortfolioReply('Where can I download his ATS CV?', 'en'), /_ATS_2026\.pdf/)
  const scope = publicPortfolioReply('What services do you offer?', 'en')
  assert.match(scope, /voice agents, RAG/)
  assert.doesNotMatch(scope, /S\/|US\$/)
  assert.equal((scope.match(/^-/gm) || []).length, 4)
})

test('technical, third-party, ambiguous or action questions retain the assistant flow', () => {
  for (const q of [
    '¿Puedes conectar un asistente a nuestro CRM sin dar acceso de escritura?',
    'How much per hour will AWS EC2 cost?',
    'What is the phone number of my recruiter?',
    '¿Cómo puedo calcular los números del benchmark?',
    'Agendar una reunión',
    'Qué precio tendría mi integración con HubSpot y Zendesk',
    '?',
  ]) assert.equal(publicPortfolioReply(q, 'es'), null, q)
})

test('natural variants keep prospective pay, historical pay and services separate', () => {
  assert.match(publicPortfolioReply("What's Oscar's expected salary for an FDE role?", 'en'), /US\$6,500 per month/)
  assert.match(publicPortfolioReply("What's Oscar's expected salary after Dynata?", 'en'), /US\$5,000–US\$8,000/)
  assert.match(publicPortfolioReply('How much did Oscar earn at Globant?', 'en'), /US\$4,000 per month.*historical/)
  assert.match(publicPortfolioReply("Where does he live and what's his phone number?", 'en'), /Lima, Peru.*tel:/)
  assert.match(publicPortfolioReply('What is the salary range and hourly rate?', 'en'), /US\$5,000[\s\S]*US\$75\/h/)
  assert.match(publicPortfolioReply('How much does a 30-minute consultation cost?', 'en'), /S\/20/)
  assert.match(publicPortfolioReply('¿Cuánto cobra por una consulta de 30 minutos?', 'es'), /S\/20/)
  assert.doesNotMatch(publicPortfolioReply('What salary did Oscar earn at Dynata?', 'en'), /4,000|6,500/)
})

test('explicit project pricing questions get a scoped answer without a price list', () => {
  for (const [query, locale] of [['¿Cuánto cuesta una landing?', 'es'], ['How much does an AI assistant cost?', 'en']]) {
    const a = publicPortfolioReply(query, locale)
    assert.match(a, /alcance|scope/)
    assert.doesNotMatch(a, /S\/|US\$/)
  }
})
