import { readFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { test } from 'node:test'
import assert from 'node:assert'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const specialScanPath = path.join(__dirname, '../modules/special-scan.js')

const hasFirefoxImport = (src) =>
  /import\s+firefox\s+from\s+['"]selenium-webdriver\/firefox\.js['"]/.test(src)

test('special-scan.js imports firefox (prevents ReferenceError at driver setup)', () => {
  const src = readFileSync(specialScanPath, 'utf8')
  assert.equal(
    hasFirefoxImport(src),
    true,
    'missing import firefox from selenium-webdriver/firefox.js'
  )
})

test('firefox.Options() bootstrap used by special-scan does not throw ReferenceError', async () => {
  const src = readFileSync(specialScanPath, 'utf8')
  const { Builder } = await import('selenium-webdriver')

  if (!hasFirefoxImport(src)) {
    assert.throws(
      () => {
        new Builder()
          .forBrowser('firefox')
          .setFirefoxOptions(new firefox.Options().headless().windowSize({
            width: 640,
            height: 480
          }))
      },
      (err) => err instanceof ReferenceError && /firefox/.test(err.message)
    )
    assert.fail(
      'special-scan.js must import firefox; without it special scans throw ReferenceError'
    )
  }

  const firefox = (await import('selenium-webdriver/firefox.js')).default
  assert.doesNotThrow(() => {
    new Builder()
      .forBrowser('firefox')
      .setFirefoxOptions(new firefox.Options().headless().windowSize({
        width: 640,
        height: 480
      }))
  })
})