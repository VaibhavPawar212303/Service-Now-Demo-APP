// Logs in with config/admin.json and saves the session for the tests.
import { chromium, type FullConfig } from '@playwright/test'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'

export default async function globalSetup(config: FullConfig) {
    const { user, password } = JSON.parse(readFileSync(join(__dirname, 'config/admin.json'), 'utf8'))
    const browser = await chromium.launch({ channel: 'chrome' })
    try {
        const page = await browser.newPage({ baseURL: config.projects[0].use.baseURL })
        await page.goto('/login.do')
        await page.locator('#user_name').fill(user)
        await page.locator('#user_password').fill(password)
        await page.locator('#sysverb_login').click()
        await page.waitForURL((url) => !url.pathname.includes('login'), { timeout: 60_000 })
        await page.context().storageState({ path: join(__dirname, 'auth.json') })
    } finally {
        await browser.close()
    }
}
