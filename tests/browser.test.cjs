const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const path = require('node:path');
const {pathToFileURL} = require('node:url');
const {chromium} = require('playwright');
(async () => {
  const b = await chromium.launch({headless:true});
  try {
    const page = await b.newPage({viewport:{width:1280,height:900},acceptDownloads:true});
    const errors=[];
    page.on('pageerror', e => errors.push(e.message));
    page.on('dialog', d=>d.accept());
    const root=path.join(__dirname,'..');
    await page.goto(pathToFileURL(path.join(root,'index.html')).href);
    await page.locator('#topic').fill('Тестовый выпуск');
    await page.locator('#seg0').fill('Тестовый текст.');
    await page.locator('#claim').fill('Тестовый источник');
    await page.locator('#sourceUrl').fill('https://example.org/article');
    await page.locator('#addSource').click();
    assert.match(await page.locator('#sources').innerText(),/Тестовый источник/);
    await page.locator('#checks input').first().check();
    assert.match(await page.locator('#checkCount').innerText(),/1 из 7/);
    const download=async(selector)=>{
      const result=page.waitForEvent('download');await page.locator(selector).click();
      return await (await result).path();
    };
    assert.match(await fs.readFile(await download('#exportSrt'),'utf8'),/00:00:00,000 --> 00:00:03,000/);
    assert.match(await fs.readFile(await download('#exportVtt'),'utf8'),/^WEBVTT/);
    const saved=await download('#save');
    assert.equal(JSON.parse(await fs.readFile(saved,'utf8')).topic,'Тестовый выпуск');
    await page.locator('#reset').click();
    assert.equal(await page.locator('#topic').inputValue(),'');
    await page.locator('#import').setInputFiles(saved);
    await page.waitForFunction(()=>document.querySelector('#topic').value==='Тестовый выпуск');
    assert.equal(await page.locator('#seg0').inputValue(),'Тестовый текст.');
    assert.equal(await page.locator('#checks input').first().isChecked(),true);
    await page.locator('#videoFile').setInputFiles(path.join(__dirname,'fixtures','blank.webm'));
    await page.waitForFunction(()=>document.querySelector('#videoResult').innerText.includes('160 × 284'));
    assert.equal(await page.locator('#videoPreview').isVisible(),true);
    assert.match(await page.locator('#previewCue').innerText(),/Тестовый текст/);
    await page.locator('#example').click();
    assert.match(await page.locator('#topic').inputValue(),/Как подготовить вопросы/);
    await page.setViewportSize({width:390,height:844});
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth <= innerWidth),true);
    assert.deepEqual(errors,[]);
    console.log('Browser smoke tests passed.');
  } finally {await b.close()}
})().catch(err=>{console.error(err);process.exitCode=1});
