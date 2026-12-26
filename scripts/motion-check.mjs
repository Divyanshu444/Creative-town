import assert from 'node:assert/strict'
import { chromium } from 'playwright-core'
import { mkdir } from 'node:fs/promises'

await mkdir('.qa', {recursive:true})
const browser = await chromium.launch({channel:'chrome',headless:true})
const base = process.env.PREVIEW_URL || 'http://127.0.0.1:3000'
try {
  const page = await browser.newPage({viewport:{width:1366,height:850}})
  page.setDefaultTimeout(10000)
  await page.goto(base + '/', {waitUntil:'domcontentloaded'})
  await page.evaluate(() => {
    for (const item of document.getAnimations()) {
      if (item.animationName === 'doors' || item.animationName === 'mark-in' || item.animationName === 'finish-open' || item.animationName === 'mark-away') {
        item.pause()
        item.currentTime = 360
      }
    }
  })
  await page.screenshot({path:'.qa/opening.jpg'})
  await page.evaluate(() => {
    for (const item of document.getAnimations()) if (item.playState === 'paused') item.play()
  })
  await page.locator('.opening').waitFor({state:'hidden'})
  const slider = page.getByRole('slider')
  const rect = await slider.boundingBox()
  await page.mouse.move(rect.x+7, rect.y+rect.height/2)
  await page.mouse.down()
  await page.mouse.move(rect.x+rect.width*.52, rect.y+rect.height/2, {steps:9})
  await page.mouse.up()
  const middle = Number(await slider.inputValue())
  assert.ok(middle >= 48 && middle <= 55)
  await page.getByRole('button',{name:'Evening',exact:true}).click()
  await page.getByRole('button',{name:'Daylight',exact:true}).click()
  await page.waitForFunction(() => document.querySelector('.hero').style.getPropertyValue('--evening') === '0')
  await page.evaluate(() => scrollTo({top:750,behavior:'instant'}))
  await page.locator('header.compact').waitFor()
  await page.waitForTimeout(450)
  await page.screenshot({path:'.qa/scrolled.jpg'})
  console.log('Native scroll effects', await page.evaluate(() => document.getAnimations().filter(a => a.timeline !== document.timeline).length))
  await page.getByRole('navigation', {name:'Main'}).getByText('3D studio').click()
  await page.locator('canvas').waitFor()
  await page.waitForTimeout(1250)
  const box = await page.locator('canvas').boundingBox()
  assert.ok(box.y>=50 && box.y < 160, String(box.y))
  const before = await page.locator('canvas').screenshot()
  await page.mouse.move(box.x+box.width*.45,box.y+box.height/2)
  await page.mouse.down()
  await page.mouse.move(box.x+box.width*.64,box.y+box.height*.6,{steps:10})
  await page.mouse.up()
  await page.waitForTimeout(700)
  assert.notDeepEqual(before,await page.locator('canvas').screenshot())
  for (const width of [320,375,430,768,844,981,1024,1440]) {
    await page.setViewportSize({width,height:width===844?390:810})
    await page.waitForTimeout(120)
    const offset = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)
    assert.equal(offset,0,'width '+width)
  }
  await page.setViewportSize({width:390,height:844})
  await page.evaluate(() => {
    document.documentElement.style.fontSize='125%'
    scrollTo({top:0, behavior:'instant'})
  })
  await page.waitForTimeout(500)
  await page.screenshot({path:'.qa/large-text.jpg'})
  console.log('Opening, slider, interruption, 3D drag and viewport checks passed')
} finally { await browser.close() }
