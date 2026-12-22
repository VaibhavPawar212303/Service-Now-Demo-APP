// Mirrors src/fluent/atf/incident.now.ts. Difference: runs as the logged-in user, not a temporary itil user.
import { test, expect, type Page } from '@playwright/test'

declare const g_ck: string
declare const g_user: { userID: string }
declare const g_form: any
declare const gsftSubmit: (control: null, form: HTMLFormElement, action: string) => void

// by text: the business rule's message has no alert role, so getByRole('alert') misses it
const message = (page: Page, text: string) => page.getByText(text).filter({ visible: true }).first()

async function openForm(page: Page, query: string) {
    await page.goto(`/incident.do?${query}`)
    await expect(page.locator('#sys_readonly\\.incident\\.number, #incident\\.number'), 'login failed? check config/admin.json').toBeVisible()
}

test('Customer APP: incident form load message', async ({ page }) => {
    await openForm(page, 'sys_id=-1')
    await expect(message(page, 'Table loaded successfully!!')).toBeVisible()
})

test('Customer APP: incident state change message', async ({ page }) => {
    await openForm(page, 'sys_id=-1')
    const headers = { 'X-UserToken': await page.evaluate(() => g_ck), Accept: 'application/json' }
    const caller_id = await page.evaluate(() => g_user.userID)

    const created = await page.request.post('/api/now/table/incident', {
        headers,
        data: { short_description: 'Playwright state change', state: '1', caller_id },
    })
    expect(created.ok(), `insert failed: ${created.status()}`).toBeTruthy()
    const { sys_id } = (await created.json()).result
    const record = `/api/now/table/incident/${sys_id}`

    try {
        await openForm(page, `sys_id=${sys_id}`)
        await page.evaluate(() => g_form.setValue('state', '2'))
        // same submit the Save UI action performs
        await Promise.all([
            page.waitForEvent('load'),
            page.evaluate(() => {
                setTimeout(() => gsftSubmit(null, g_form.getFormElement(), 'sysverb_update_and_stay'))
            }),
        ])

        // soft: still check the stored state if the message is missing
        await expect.soft(message(page, 'state updated from "1" to "2"')).toBeVisible()
        const saved = await page.request.get(`${record}?sysparm_fields=state`, { headers })
        expect((await saved.json()).result.state).toBe('2')
    } finally {
        // ATF rolls back; here delete the record. itil cannot delete, admin can.
        const removed = await page.request.delete(record, { headers })
        if (!removed.ok()) console.warn(`Test incident ${sys_id} was not deleted (${removed.status()})`)
    }
})
