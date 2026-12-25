import { test, expect } from './fixtures'
import type { Browser, Page } from '@playwright/test'
import { readFileSync } from 'fs'
import { createBrowserContexts, selectFile, startUpload } from './helpers'

const CONTENT = 'a slice of pizza\n'.repeat(1000)

async function download(page: Page, url: string, savePath: string) {
  await page.goto(url)
  await expect(page.locator('#download-button')).toBeVisible({
    timeout: 15000,
  })
  const downloadPromise = page.waitForEvent('download')
  await page.locator('#download-button').click()
  const file = await downloadPromise
  await file.saveAs(savePath)
  return {
    name: file.suggestedFilename(),
    content: readFileSync(savePath, 'utf8'),
  }
}

function collectLogs(page: Page, prefix: string): string[] {
  const logs: string[] = []
  page.on('console', (message) =>
    logs.push(`${prefix} ${message.type()}: ${message.text()}`),
  )
  page.on('pageerror', (error) => logs.push(`${prefix} pageerror: ${error}`))
  return logs
}

async function newPage(browser: Browser, prefix = 'downloader') {
  const context = await browser.newContext()
  const page = await context.newPage()
  const logs = collectLogs(page, prefix)
  return { page, logs, close: () => context.close() }
}

// Waits for a downloader to connect. If it never does, the failure says what
// the page showed and what everyone logged, since a bare timeout doesn't say
// whether the handshake, signalling or the uploader was at fault.
async function expectDownloadButton(page: Page, logs: string[]) {
  try {
    await expect(page.locator('#download-button')).toBeVisible({
      timeout: 15000,
    })
  } catch (error) {
    const text = await page
      .locator('body')
      .innerText({ timeout: 1000 })
      .catch(() => '(page unavailable)')
    throw new Error(
      `The download button never appeared.\nPage text: ${text}\nConsole:\n${logs.join('\n')}`,
      { cause: error },
    )
  }
}

test.describe('share links', () => {
  test('offers one short link that leads to the file', async ({
    browser,
  }, testInfo) => {
    const { uploaderPage, downloaderPage, cleanup } =
      await createBrowserContexts(browser)
    try {
      await selectFile(uploaderPage, 'codes.txt', CONTENT)
      const url = await startUpload(uploaderPage)
      expect(url).toMatch(/\/download\/[a-z0-9]{8}$/)
      const result = await download(
        downloaderPage,
        url,
        testInfo.outputPath('short.txt'),
      )
      expect(result).toEqual({ name: 'codes.txt', content: CONTENT })
    } finally {
      await cleanup()
    }
  })

  test('each upload gets its own link', async ({ browser }) => {
    const first = await newPage(browser)
    const second = await newPage(browser)
    try {
      const urls: string[] = []
      for (const { page } of [first, second]) {
        await selectFile(page, 'same-name.txt', 'same content')
        urls.push(await startUpload(page))
      }
      expect(urls[0]).not.toBe(urls[1])
    } finally {
      await first.close()
      await second.close()
    }
  })

  test('copying a link says it was copied', async ({ browser }) => {
    const context = await browser.newContext()
    const page = await context.newPage()
    try {
      await selectFile(page, 'copy.txt', 'copy me')
      await startUpload(page)
      const copy = page.getByRole('button', { name: 'Copiar' }).first()
      await copy.click()
      await expect(page.getByRole('button', { name: 'Copiado' })).toBeVisible()
    } finally {
      await context.close()
    }
  })
})

test.describe('several downloaders', () => {
  test('one upload serves many downloaders at the same time', async ({
    browser,
  }, testInfo) => {
    const { uploaderPage, cleanup } = await createBrowserContexts(browser)
    const uploaderLogs = collectLogs(uploaderPage, 'uploader')
    const downloaders = await Promise.all(
      [1, 2, 3].map((n) => newPage(browser, `downloader ${n}`)),
    )
    try {
      await selectFile(uploaderPage, 'shared.txt', CONTENT)
      const shareUrl = await startUpload(uploaderPage)

      // All three connect before anyone downloads, then download together.
      await Promise.all(downloaders.map(({ page }) => page.goto(shareUrl)))
      for (const { page, logs } of downloaders) {
        await expectDownloadButton(page, [...logs, ...uploaderLogs])
      }
      await expect(
        uploaderPage.getByText('Listo para descargar', { exact: true }),
      ).toHaveCount(3)

      const results = await Promise.all(
        downloaders.map(async ({ page }, i) => {
          const downloadPromise = page.waitForEvent('download')
          await page.locator('#download-button').click()
          const file = await downloadPromise
          const path = testInfo.outputPath(`downloaded-${i}.txt`)
          await file.saveAs(path)
          return readFileSync(path, 'utf8')
        }),
      )
      for (const content of results) expect(content).toBe(CONTENT)

      for (const { page } of downloaders) {
        await expect(page.getByText(/Descargaste/i)).toBeVisible()
      }
      await expect(
        uploaderPage.getByText('Completado', { exact: true }),
      ).toHaveCount(3)
      await expect(uploaderPage.getByText('Completados: 1 de 1')).toHaveCount(3)
    } finally {
      await Promise.all(downloaders.map(({ close }) => close()))
      await cleanup()
    }
  })

  test('a downloader can arrive after others have finished', async ({
    browser,
  }, testInfo) => {
    const { uploaderPage, cleanup } = await createBrowserContexts(browser)
    const early = await newPage(browser)
    const late = await newPage(browser)
    try {
      await selectFile(uploaderPage, 'again.txt', CONTENT)
      const shareUrl = await startUpload(uploaderPage)

      const first = await download(
        early.page,
        shareUrl,
        testInfo.outputPath('1.txt'),
      )
      await expect(
        uploaderPage.getByText('Completado', { exact: true }),
      ).toHaveCount(1)
      const second = await download(
        late.page,
        shareUrl,
        testInfo.outputPath('2.txt'),
      )

      expect(first.content).toBe(CONTENT)
      expect(second.content).toBe(CONTENT)
      await expect(
        uploaderPage.getByText('Completado', { exact: true }),
      ).toHaveCount(2)
    } finally {
      await early.close()
      await late.close()
      await cleanup()
    }
  })

  test("one downloader leaving doesn't disturb another", async ({
    browser,
  }, testInfo) => {
    const { uploaderPage, cleanup } = await createBrowserContexts(browser)
    const leaver = await newPage(browser)
    const stayer = await newPage(browser)
    try {
      await selectFile(uploaderPage, 'steady.txt', CONTENT)
      const shareUrl = await startUpload(uploaderPage)

      await leaver.page.goto(shareUrl)
      await expect(leaver.page.locator('#download-button')).toBeVisible({
        timeout: 15000,
      })
      await stayer.page.goto(shareUrl)
      await expect(stayer.page.locator('#download-button')).toBeVisible({
        timeout: 15000,
      })

      // The first downloader stops and goes away...
      await leaver.close()
      // ...and the second still gets the whole file.
      const downloadPromise = stayer.page.waitForEvent('download')
      await stayer.page.locator('#download-button').click()
      const file = await downloadPromise
      const path = testInfo.outputPath('steady.txt')
      await file.saveAs(path)
      expect(readFileSync(path, 'utf8')).toBe(CONTENT)
      await expect(stayer.page.getByText(/Descargaste/i)).toBeVisible()
    } finally {
      await stayer.close()
      await cleanup()
    }
  })
})
