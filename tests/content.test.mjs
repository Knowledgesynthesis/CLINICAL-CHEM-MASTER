import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { cases } from '../src/data/cases.ts'
import { clinicalSources } from '../src/data/clinicalSources.ts'
import { moduleCatalog } from '../src/data/modules.ts'
import { questions } from '../src/data/questions.ts'

const moduleIds = moduleCatalog.map(module => module.id)

function checkIds(items) {
  const ids = items.map(item => item.id)
  assert.ok(ids.length > 0)
  for (const id of ids) assert.match(id, /^[a-z0-9][a-z0-9_-]*$/)
  assert.deepEqual(ids, [...new Set(ids)], 'IDs must be unique')
}

function checkSource(source) {
  assert.ok(source.title.trim(), source.url)
  assert.equal(new URL(source.url).protocol, 'https:', source.title)
}

function checkChoices(labels, correct, prompt) {
  assert.ok(prompt.trim())
  assert.ok(labels.length >= 2 && labels.every(label => label.trim()), prompt)
  assert.equal(new Set(labels.map(label => label.trim())).size, labels.length, prompt)
  assert.ok(Number.isInteger(correct) && correct >= 0 && correct < labels.length, prompt)
}

test('each lesson has a route and assessment coverage', () => {
  checkIds(moduleCatalog)
  const app = readFileSync(new URL('../src/App.tsx', import.meta.url), 'utf8')
  const routes = new Set([...app.matchAll(/<Route\s+path=["']([^"']+)["']/g)].map(match => match[1]))
  for (const id of moduleIds) assert.ok(routes.has(id), 'Missing route for ' + id)
  assert.deepEqual([...new Set(questions.map(question => question.module))].sort(), [...moduleIds].sort())
})

test('question keys, answer indexes, feedback and citations are valid', () => {
  checkIds(questions)
  for (const { question, options, correctIndex, rationale, source } of questions) {
    checkChoices(options.map(option => option.text), correctIndex, question)
    assert.ok(rationale.trim(), question)
    options.forEach((option, index) => {
      if (index !== correctIndex) assert.ok(option.feedback?.trim(), question + ' / ' + option.text)
    })
    checkSource(source)
  }
})

test('case decisions have explanations, evidence and a matching lesson', () => {
  checkIds(cases)
  const lessonPaths = new Set(moduleIds.map(id => '/' + id))
  for (const example of cases) {
    assert.ok(lessonPaths.has(example.lesson), example.title + ' / ' + example.lesson)
    assert.ok(example.findings.length && example.decisions.length >= 2, example.title)
    for (const { question, choices, correct } of example.decisions) {
      checkChoices(choices.map(choice => choice.label), correct, question)
      for (const choice of choices) assert.ok(choice.feedback.trim(), question)
    }
    assert.ok(example.sources.length, example.title)
    example.sources.forEach(checkSource)
  }
})

test('clinical references name the source and link over HTTPS', () => {
  const sources = Object.values(clinicalSources)
  assert.ok(sources.length)
  sources.forEach(checkSource)
})
