import assert from 'node:assert/strict'
import test from 'node:test'

import engine from '../../modules/engine.js'

test('detect marks a matching normal detection as found', async () => {
  const site = {
    detections: [{
      type: 'normal',
      string: 'profile {username}',
      return: 'true'
    }]
  }

  const [profile, detected, count] = await engine.detect(
    'fast',
    'test-run',
    'alice',
    [],
    site,
    'profile alice'
  )

  assert.equal(count, 1)
  assert.equal(profile.found, 1)
  assert.equal(detected.normal, 1)
  assert.equal(detected.true, 1)
})

test('detect does not mark a non-matching normal detection as found', async () => {
  const site = {
    detections: [{
      type: 'normal',
      string: 'profile {username}',
      return: 'true'
    }]
  }

  const [profile, detected, count] = await engine.detect(
    'fast',
    'test-run',
    'alice',
    [],
    site,
    'profile bob'
  )

  assert.equal(count, 1)
  assert.equal(profile.found, 0)
  assert.equal(detected.normal, 0)
})
