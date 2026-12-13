import assert from 'node:assert/strict'
import test from 'node:test'

import slowScan from '../../modules/slow-scan.js'

test('slow scan starts a local Firefox session through geckodriver', {
  skip: process.env.RUN_BROWSER_TESTS !== '1',
  timeout: 120000
}, async () => {
  const driver = await slowScan.create_local_driver()

  try {
    await driver.get('data:text/html,<title>Social Analyzer browser test</title>')
    assert.equal(await driver.getTitle(), 'Social Analyzer browser test')
  } finally {
    await driver.quit()
  }
})
