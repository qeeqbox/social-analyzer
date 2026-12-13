import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import test from 'node:test'

const projectRoot = fileURLToPath(new URL('../..', import.meta.url))

test('CLI renders help under the supported Node runtime', () => {
  const result = spawnSync(process.execPath, ['app.js', '--help'], {
    cwd: projectRoot,
    encoding: 'utf8'
  })

  assert.equal(result.status, 0, result.stderr)
  assert.match(result.stdout, /Usage: app\.js/)
  assert.match(result.stdout, /--username/)
})
