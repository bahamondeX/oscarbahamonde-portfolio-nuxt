import { readFileSync } from 'node:fs'
import assert from 'node:assert/strict'
import test from 'node:test'

const root = new URL('../', import.meta.url)
const projects = JSON.parse(readFileSync(new URL('data/projects.json', root), 'utf8'))
const readBrochure = route => readFileSync(new URL('public' + route, root)).toString('latin1')

test('Cauce advertises the public Docker image and a single bilingual brief', () => {
  const cauce = projects.find(p => p.id === 'cauce')
  assert.equal(cauce.dockerHub, 'https://hub.docker.com/r/obahamondev/cauce/tags')
  assert.equal(cauce.brochure.es, cauce.brochure.en)
  const pdf = readBrochure(cauce.brochure.es)
  assert.ok(pdf.startsWith('%PDF-'))
  assert.equal([...pdf.matchAll(/\/Type \/Page\b/g)].length, 2)
  assert.equal(pdf.split(cauce.dockerHub).length - 1, 2)
  assert.match(cauce.proof.es, /v0\.10\.0.*ARM64 y AMD64/)
})

test('Voz preserves the public Studio and names its private repository', () => {
  const voz = projects.find(p => p.id === 'voz')
  assert.equal(voz.demo, 'https://voz.oscarbahamonde.com/panel/')
  assert.equal(voz.repo, "https://github.com/bahamondeX/voz-saas")
  assert.equal(voz.repoPrivate, true)
  assert.notEqual(voz.brochure.es, voz.brochure.en)
  for (const lang of ['es', 'en']) {
    const pdf = readBrochure(voz.brochure[lang])
    assert.ok(pdf.startsWith('%PDF-'))
    assert.equal([...pdf.matchAll(/\/Type \/Page\b/g)].length, 1)
    assert.ok(pdf.includes(voz.demo))
  }
})

test('OB Auth includes a public portal, source, and bilingual brochure', () => {
  const auth = projects.find(p => p.id === 'ob-auth')
  assert.equal(auth.featured, true)
  assert.equal(auth.demo, 'https://auth.oscarbahamonde.com/')
  assert.equal(auth.repo, 'https://github.com/bahamondeX/ob-auth')
  assert.equal(auth.brochure.es, auth.brochure.en)
  assert.ok(readFileSync(new URL('public' + auth.image, root)).length < 60_000)
  const pdf = readBrochure(auth.brochure.es)
  assert.equal([...pdf.matchAll(/\/Type \/Page\b/g)].length, 2)
  assert.equal(pdf.split(auth.demo).length - 1, 2)
})

test('Voz counts published catalog entries separately from upcoming integrations', () => {
  const voz = projects.find(p => p.id === 'voz')
  assert.match(voz.proof.es, /22 .*8 de Google Workspace y 14 de negocio.*6/)
  assert.match(voz.proof.en, /22 .*8 Google Workspace and 14 business apps.*6/)
})
