// Browser smoke test on a disposable Pages build. Never use real credentials in CI.
const assert = require('node:assert/strict')
const { mkdtemp, rm, readFile, writeFile, readdir } = require('node:fs/promises')
const { join } = require('node:path')
const { tmpdir } = require('node:os')
const { randomBytes, pbkdf2Sync, createHash } = require('node:crypto')

module.exports = async function webLockQA(browser) {
  const { buildPublicTest } = await import('./build-public-test.ts')
  const { preview } = await import('vite')
  const base = '/CPH-INFORMATION-PROGRAM/'
  const dir = await mkdtemp(join(tmpdir(), 'cph-lock-'))
  const outDir = join(dir, 'web')
  let server, page
  try {
    await buildPublicTest({ base, outDir })
    // Replace only verifier digests in the temp copy with test-specific values.
    const gate = await readFile('src/services/demoAdminGate.ts', 'utf8')
    const passwords = {}
    for (const [, role, salt, digest] of gate.matchAll(/(staff|admin): \{ salt: '([a-f0-9]+)', digest: '([a-f0-9]+)'/g)) {
      passwords[role] = randomBytes(16).toString('hex')
      const key = pbkdf2Sync(passwords[role], salt, 600000, 32, 'sha256')
      const testDigest = createHash('sha256').update(key).digest('hex')
      for (const folder of ['assets', 'admin/assets']) {
        const assets = join(outDir, folder)
        for (const file of await readdir(assets)) {
          if (!file.endsWith('.js')) continue
          const path = join(assets, file)
          const js = await readFile(path, 'utf8')
          if (js.includes(digest)) await writeFile(path, js.replaceAll(digest, testDigest))
        }
      }
    }
    assert.equal(Object.keys(passwords).length, 2)
    server = await preview({ configFile:false, base, build:{outDir}, preview:{ host:'127.0.0.1', port:4187 } })
    const url = 'http://127.0.0.1:' + server.httpServer.address().port + base
    page = await browser.newPage({viewport:{width:390,height:844}})
    page.setDefaultTimeout(10000)
    const errors = []
    page.on('pageerror', error => errors.push(error.message))
    for (const path of ['', '#/guest', 'guest/']) {
      await page.goto(url + path)
      await page.locator('.concierge-essentials').waitFor()
      assert.equal(await page.locator('.web-lock').count(), 0)
    }
    for (const path of ['staff/', '#/staff/help', '#/staff/email', '#/staff/work', '#/staff-essentials', '#/staff']) {
      await page.goto(url + path)
      await page.waitForURL(url + (path === 'staff/' || path === '#/staff-essentials' ? '#/staff' : path))
      await page.locator('#web-password:enabled').waitFor()
      assert.equal(await page.locator('.staff-header-actions').count(), 0)
    }
    async function enter(value) {
      await page.fill('#web-password',value)
      await page.click('.web-lock button')
    }
    await enter('incorrect')
    await page.locator('.web-lock [role=alert]').waitFor()
    await enter(passwords.staff)
    await page.locator('#staff-hub-input').waitFor()
    await page.reload()
    await page.locator('#staff-hub-input').waitFor()
    await page.goto(url + 'admin/')
    await enter(passwords.staff)
    await page.locator('.web-lock [role=alert]').waitFor()
    await enter(passwords.admin)
    await page.locator('[data-public-demo-admin]').waitFor()
    await page.click('.web-lock-bar button')
    await page.locator('#web-password:enabled').waitFor()
    await page.goto(url + '#/staff')
    await page.click('.web-lock-bar button')
    await page.reload()
    await page.locator('#web-password:enabled').waitFor()
    assert.deepEqual(errors, [])
    console.log('PASS: Pages guest QR, staff routes, separate credentials, reload and lock')
  } finally {
    await page?.close()
    await server?.close()
    await rm(dir, {recursive:true, force:true})
  }
}
