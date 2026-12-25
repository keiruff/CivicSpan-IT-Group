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

    for (const path of ['/', '/internships', '/workforce-development', '/partners', '/topics', '/quick-start', '/solutions/sharepoint-development', '/why-civicspan', '/year-in-review']) {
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

    const quickStart = await (await fetch(base + '/quick-start')).text()
    for (const heading of ['ProjectWise Datasource', 'Public-Sector IT Procurement Quotes', 'Microsoft 365']) {
      assert(quickStart.includes(heading), 'Quick Start offer missing: ' + heading)
    }
    for (const path of ['/solutions/projectwise-health-check', '/hardware-quote', '/contact']) {
      assert(quickStart.includes('href="' + path + '"'), 'Quick Start link missing: ' + path)
      const res = await fetch(base + path, { redirect: 'manual' })
      assert.equal(res.status, 200, 'Quick Start destination: ' + path)
      await res.body.cancel()
    }
    assert(!quickStart.includes('\u2014'), 'Quick Start includes an em dash')
    console.log('Quick Start offers, contact destinations and copy checks passed.')

    const sharePoint = await (await fetch(base + '/solutions/sharepoint-development')).text()
    for (const label of ['SharePoint packages', 'List Makeover', 'Intranet Starter', 'Illustrative demo', '$165', 'fictional data']) {
      assert(sharePoint.includes(label), 'SharePoint page missing: ' + label)
    }
    assert(sharePoint.includes('href="/contact"'), 'SharePoint contact link missing')
    const servicesPage = await (await fetch(base + '/services')).text()
    const solutionsPage = await (await fetch(base + '/solutions')).text()
    for (const html of [servicesPage, solutionsPage]) {
      assert(html.includes('href="/solutions/sharepoint-development"'), 'SharePoint discovery link missing')
    }
    console.log('SharePoint page, pricing, demo and discovery links passed.')

    const founder = await (await fetch(base + '/why-civicspan')).text()
    assert(founder.includes('The Year I Bet on Myself'), 'Founder story card missing')
    assert(founder.includes('https://app.joinhandshake.com/ai-showcase/projects/3970596'), 'Handshake showcase link missing')
    for (const asset of ['style.css', 'app.js', 'cover.jpg', 'tide.jpg']) {
      const res = await fetch(base + '/year-in-review/' + asset)
      assert.equal(res.status, 200, 'Year in review asset missing: ' + asset)
      await res.body.cancel()
    }

    const sitemap = await (await fetch(base + '/sitemap.xml')).text()
    for (const path of ['/internships', '/workforce-development', '/partners', '/topics', '/quick-start', '/solutions/sharepoint-development', '/year-in-review']) {
      assert(sitemap.includes('<loc>' + canonical + path + '</loc>'), 'Missing sitemap page: ' + path)
    }
    assert(!sitemap.includes('https://civicspanitgroup.com/'), 'Sitemap uses redirecting host')
    console.log('Public route and sitemap checks passed.')
  } finally {
    child.kill()
  }
}

main().catch(error => { console.error(error); process.exitCode = 1 })
