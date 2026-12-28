import assert from 'node:assert/strict'
import { mkdir } from 'node:fs/promises'
import { chromium } from 'playwright-core'

const base = process.env.PREVIEW_URL || 'http://127.0.0.1:3000'
await mkdir('.qa', { recursive: true })
const browser = await chromium.launch({ channel: 'chrome', headless: true })
const page = await browser.newPage({ viewport: { width: 1440, height: 960 } })
page.setDefaultTimeout(10000)
const errors = []
const media = []
page.on('pageerror', e => errors.push(e.message))
page.on('request', req => { if (req.url().endsWith('.mp4')) media.push(req.url()) })
page.on('response', res => { if (!res.ok() && res.status() >= 400) errors.push(res.url()) })
const dialog = page.locator('.film-dialog[open]')
const button = name => page.getByRole('button', { name, exact: true })
const shot = async (name, locator = page) => locator.screenshot({ type: 'jpeg', quality: 92, path: '.qa/' + name + '.jpg' })
const playing = async slug => {
  await page.waitForFunction(slug => {
    const v = document.querySelector('.film-dialog video')
    return v?.currentSrc.endsWith('/' + slug + '.mp4') && !v.paused && v.currentTime > .15 && v.videoWidth > 0
  }, slug)
  assert.equal(await page.locator('video').count(), 1)
  const info = await dialog.locator('video').evaluate(v => ({
    duration: Math.round(v.duration), controls: v.controls, muted: v.muted, inline: v.playsInline,
    clipped: v.getBoundingClientRect().bottom > v.parentElement.getBoundingClientRect().bottom + 1,
  }))
  assert.equal(info.clipped, false, slug + ' player cut off')
  assert.ok(info.controls && info.muted && info.inline)
  assert.ok((await page.locator('.film-card[aria-label*="' + await dialog.locator('h2').textContent() + '"]').getAttribute('aria-label')).includes(info.duration + ' seconds'))
}
const visit = async path => {
  await page.goto(base + path, { waitUntil: 'load' })
  await page.evaluate(() => document.fonts.ready)
  await page.waitForTimeout(1100)
}
const fit = async label => {
  const result = await dialog.evaluate(d => ({
    x: d.scrollWidth - d.clientWidth, y: d.scrollHeight - d.clientHeight,
    pageX: document.documentElement.scrollWidth - innerWidth,
  }))
  console.log(label, 'overflow', result)
  assert.equal(result.x + result.y + result.pageX, 0)
}
try {
  await visit('/')
  await page.locator('#projects').evaluate(s => s.scrollIntoView({ behavior: 'instant', block: 'center' }))
  await page.waitForFunction(() => document.querySelector('.film-card img').naturalWidth)
  await shot('home-films', page.locator('#projects'))
  assert.deepEqual(media, [])
  await page.locator('.film-card').first().click()
  await playing('taupe-kitchen')
  await page.keyboard.press('Escape')
  await page.locator('video').waitFor({ state: 'detached' })
  assert.ok(await page.locator('.film-card').first().evaluate(b => b === document.activeElement))
  media.length = 0
  await visit('/projects')
  await page.evaluate(() => Promise.all([...document.querySelectorAll('.film-grid img')].map(img => {img.loading='eager';return img.decode()})))
  await shot('project-page')
  await shot('portfolio', page.locator('.film-grid'))
  assert.deepEqual(media, [])
  await page.locator('.feature-film').click()
  const slugs = ['apartment','taupe-kitchen','dining-room','glass-lights','graphite-kitchen','salon','media-room']
  for (const slug of slugs) {
    await playing(slug)
    await fit(slug)
    if (slug === 'apartment' || slug === 'taupe-kitchen') {
      await page.waitForTimeout(400)
      await shot('player-' + slug)
    }
    await dialog.locator('video').evaluate(v => { v.pause(); v.currentTime = v.duration - .3 })
    await page.waitForFunction(() => { const v = document.querySelector('video'); return v.paused && !v.seeking && v.currentTime > 6 })
    await button('Next film').click()
  }
  await playing('apartment')
  await page.keyboard.press('ArrowLeft')
  await playing('media-room')
  await page.keyboard.press('ArrowRight')
  await playing('apartment')
  await page.mouse.click(5, 5)
  await page.locator('video').waitFor({state:'detached'})
  await page.setViewportSize({width:390,height:844})
  await page.emulateMedia({ reducedMotion:'reduce' })
  await visit('/projects')
  await shot('portfolio-mobile',page.locator('.film-grid'))
  await page.locator('.feature-film').click()
  await playing('apartment')
  await fit('mobile wide')
  await shot('player-mobile-wide')
  await button('Next film').click()
  await playing('taupe-kitchen')
  await fit('mobile')
  await shot('player-mobile')
  for (const [width,height] of [[320,568],[844,390],[768,1024],[1024,640]]) {
    await page.setViewportSize({width,height})
    await fit(width+' portrait film')
    await button('Previous film').click()
    await playing('apartment')
    await fit(width+' wide film')
    await button('Next film').click()
    await playing('taupe-kitchen')
  }
  await page.setViewportSize({ width:390, height:844 })
  await button('Close film').click()
  await page.locator('video').waitFor({ state:'detached' })
  await button('Play Styling salon, 15 seconds').click()
  await playing('salon')
  await dialog.getByRole('link').click()
  await page.waitForURL(base + '/contact?work=salon')
  await page.waitForFunction(() => document.querySelector('textarea')?.value.includes('Styling salon'))
  assert.equal(await page.locator('select').inputValue(), 'Commercial interior design')
  assert.deepEqual(errors, [])
  console.log('All seven films, playback, seeking, keyboard, sizing, deferred downloads and consultation checks passed.')
} finally {
  await browser.close()
}
