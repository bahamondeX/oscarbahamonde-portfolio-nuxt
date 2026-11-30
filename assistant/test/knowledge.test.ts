import { test } from 'node:test'
import assert from 'node:assert/strict'
import { projectKnowledge, knowledgeContexts } from '../src/knowledge.js'
import { groundingRules, systemBlocks } from '../src/agent.js'
import source from '../../knowledge/experience.json' with { type: 'json' }
import catalog from '../../knowledge/services.json' with { type: 'json' }

test('conversational knowledge keeps source facts and only the requested language without UI/RSS payloads', () => {
  for (const locale of ['es', 'en'] as const) {
    const data = projectKnowledge(locale)
    assert.equal(data.experience.length, source.entries.length)
    for (const [index, entry] of data.experience.entries()) {
      assert.equal(entry.description, source.entries[index]!.description[locale])
      assert.equal(entry.role, source.entries[index]!.role[locale])
    }
    assert.equal(typeof data.profile.bio, 'string')
    assert.ok(data.posts.every(p => Object.keys(p).sort().join() === 'language,title,url'))
    assert.doesNotMatch(knowledgeContexts[locale], /"logoTone"|"imageAlt"|"excerpt"/)
    assert.ok(Buffer.byteLength(knowledgeContexts[locale]) < 25000)
  }
})

test('closed employment cannot become current during context projection and service capabilities keep their scope without prices', () => {
  const data = projectKnowledge('en')
  const dynata = data.experience.find(e => e.company === 'Dynata')!
  assert.equal(dynata.end, '2026-03')
  assert.equal(dynata.employmentStatus, 'ended')
  assert.equal(data.profile.currentEmployer, null)
  assert.equal(data.services.length, 9)
  for (const service of catalog.services) {
    assert.deepEqual(data.services.find(s => s.id === service.id), {
      id: service.id, title: service.en.title, scope: service.en.scope, delivery: service.en.delivery,
    })
  }
  for (const locale of ['es', 'en'] as const) {
    const blocks = JSON.stringify(systemBlocks(locale, false, 'Give me a project price list'))
    assert.doesNotMatch(blocks, /startingPricePEN|starting-price scope|S\/(?:500|1,?500|3,?500|4,?500|5,?000|1,?800|1,?200)\b/)
    assert.match(blocks, /S\/20/)
  }
})

test('identity, job dates and commercial grounding follow the knowledge and stay in the last uncached block', () => {
  for (const locale of ['es', 'en'] as const) {
    const blocks = systemBlocks(locale, false)
    assert.ok(blocks[0].text.endsWith(groundingRules(locale)))
    assert.ok(blocks.at(-1).text.includes(groundingRules(locale)))
    assert.equal(systemBlocks(locale, true)[0].text, blocks[0].text)
  }
  assert.notEqual(systemBlocks('es', false)[0].text, systemBlocks('en', false)[0].text)
  assert.ok(systemBlocks('en', false, 'Dynata').at(-1).text.includes('employment:dynata'))
})
