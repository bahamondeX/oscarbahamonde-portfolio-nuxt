import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const read = (path) => readFileSync(new URL('../' + path, import.meta.url))
const json = (path) => JSON.parse(read(path))

test('the bilingual career timeline starts with the independent Voz Studio role', () => {
  const [voz, dynata] = json('data/experience.json')
  assert.equal(voz.company, 'Voz Studio')
  assert.equal(voz.start, '2026-04')
  assert.equal(voz.current, true)
  assert.equal(voz.end, null)
  for (const locale of ['es', 'en']) {
    assert.match(voz.description[locale], /Y Combinator Co-Founder Matching/)
    assert.match(voz.description[locale], /ManageEngine ServiceDesk Plus/)
    assert.ok(json('i18n/locales/' + locale + '.json').career.cvIntro)
  }
  assert.equal(dynata.company, 'Dynata')
  assert.equal(dynata.end, '2026-03')
})

test('both résumé downloads are distinct PDFs at their existing public URLs', () => {
  const ats = json('data/public-contact.json').atsPath
  const professional = '/cv/Oscar_Bahamonde_Professional_2026.pdf'
  const files = [ats, professional].map((path) => read('public' + path))
  for (const file of files) assert.equal(file.subarray(0, 5).toString(), '%PDF-')
  assert.notDeepEqual(...files)
  assert.ok(read('app/pages/index.vue').includes(professional))
})
