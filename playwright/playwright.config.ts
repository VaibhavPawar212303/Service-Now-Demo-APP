import { defineConfig } from '@playwright/test'

export default defineConfig({
    testDir: './tests',
    globalSetup: './global-setup.ts',
    timeout: 90_000,
    expect: { timeout: 20_000 },
    workers: 1,
    reporter: [['list'], ['html', { open: 'never' }]],
    use: {
        baseURL: process.env.SN_INSTANCE ?? 'https://dev510501.service-now.com',
        channel: 'chrome', // installed Chrome, no browser download
        storageState: 'auth.json', // written by global-setup.ts
        screenshot: 'only-on-failure',
        trace: 'retain-on-failure',
    },
})
