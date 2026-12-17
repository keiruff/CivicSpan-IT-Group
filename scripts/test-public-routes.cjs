// Verify public routes and aliases against the built production server.
const assert = require('node:assert/strict')
const { spawn } = require('node:child_process')
const net = require('node:net')
const { once } = require('node:events')

async function getPort() {
  const server = net.createServer()
  server.listen(0, '127.0.0.1')
  await once(server, 'listening')
  const port = server.address().port
  await new Promise((resolve, reject) => server.close(error => error ? reject(error) : resolve()))
  return port
}

async function main() {
  const port = await getPort()
  const base = 'http://127.0.0.1:' + port
  const canonical = 'https://www.civicspanitgroup.com'
  const child = spawn(process.execPath, [require.resolve('next/dist/bin/next'), 'start', '--hostname', '127.0.0.1', '--port', String(port)], { stdio: 'inherit' })
  try {
    let ready = false
    for (let attempt = 0; attempt < 60; attempt++) {
      if (child.exitCode !== null) throw new Error('Production server exited')
      try {
        const res = await fetch(base, { redirect: 'manual' })
        if (res.status === 200) { ready = true; await res.body.cancel(); break }
      } catch {}
      await new Promise(resolve => setTimeout(resolve, 250))
    }
    assert(ready, 'Production server did not become ready')

    for (const path of ['/', '/internships', '/workforce-development', '/partners', '/topics']) {
      const res = await fetch(base + path, { redirect: 'manual' })
      assert.equal(res.status, 200, path)
      const html = await res.text()
      assert(html.includes('rel="canonical" href="' + canonical + path + '"') || (path === '/' && html.includes('rel="canonical" href="' + canonical + '"')), 'Canonical mismatch: ' + path)
      console.log('200 ' + path)
    }

    for (const [source, destination] of [['/internship', '/internships'], ['/resources', '/topics'], ['/workforce', '/workforce-development']]) {
      const res = await fetch(base + source + '?ref=route-test', { redirect: 'manual' })
      assert.equal(res.status, 308, source)
      const target = new URL(res.headers.get('location'), base)
      assert.equal(target.pathname, destination)
      assert.equal(target.searchParams.get('ref'), 'route-test')
      const final = await fetch(target)
      assert.equal(final.status, 200, destination)
      await final.body.cancel()
      console.log('308 ' + source + ' -> ' + destination + ' -> 200')
    }

    const sitemap = await (await fetch(base + '/sitemap.xml')).text()
    for (const path of ['/internships', '/workforce-development', '/partners', '/topics']) {
      assert(sitemap.includes('<loc>' + canonical + path + '</loc>'), 'Missing sitemap page: ' + path)
    }
    assert(!sitemap.includes('https://civicspanitgroup.com/'), 'Sitemap uses redirecting host')
    console.log('Public route and sitemap checks passed.')
  } finally {
    child.kill()
  }
}

main().catch(error => { console.error(error); process.exitCode = 1 })
