// Fills the whole new-incident form and submits it. These records are kept on the instance.
import { test, expect } from '@playwright/test'

declare const g_form: any
declare const g_ck: string

const incidents = [
    { caller: 'Abel Tuter', category: 'Software', subcategory: 'Application Error', channel: 'Email', impact: '2', urgency: '2', group: 'Software',
      short: 'Outlook not syncing new mail', description: 'Mailbox stopped syncing this morning. Webmail works.' },
    { caller: 'Beth Anglin', category: 'Hardware', subcategory: 'Storage', channel: 'Phone', impact: '1', urgency: '2', group: 'Hardware',
      short: 'Laptop disk almost full', description: 'System drive has less than 1 GB free and updates fail.' },
    { caller: 'David Miller', category: 'Network', subcategory: 'VPN', channel: 'Self-service', impact: '3', urgency: '1', group: 'Network',
      short: 'VPN disconnects every few minutes', description: 'VPN drops repeatedly when working from home.' },
]

for (const data of incidents) {
    test(`Customer APP: create incident - ${data.short}`, async ({ page }) => {
        await page.goto('/incident.do?sys_id=-1')
        const field = (name: string) => page.locator(`[id="incident.${name}"]`)
        const reference = async (name: string, value: string) => {
            await page.locator(`[id="sys_display.incident.${name}"]`).fill(value)
            await page.keyboard.press('Tab')
            await expect.poll(() => page.evaluate((n) => g_form.getValue(n), name), { message: `${name} "${value}" not resolved` }).not.toBe('')
        }

        await expect(page.getByRole('alert').filter({ hasText: 'Table loaded successfully!!' })).toBeVisible()
        const number = await field('number').inputValue()

        await reference('caller_id', data.caller)
        await field('category').selectOption({ label: data.category })
        await field('subcategory').selectOption({ label: data.subcategory })
        await field('contact_type').selectOption({ label: data.channel })
        await field('impact').selectOption(data.impact)
        await field('urgency').selectOption(data.urgency)
        await reference('assignment_group', data.group)
        await field('short_description').fill(data.short)
        await field('description').fill(data.description)
        await Promise.all([page.waitForEvent('load'), page.locator('#sysverb_insert').click()])

        // check what was stored, not what was typed
        const headers = { 'X-UserToken': await page.evaluate(() => g_ck), Accept: 'application/json' }
        const fields = 'short_description,description,category,impact,urgency,caller_id,assignment_group'
        const response = await page.request.get(
            `/api/now/table/incident?sysparm_query=number=${number}&sysparm_display_value=true&sysparm_fields=${fields}`,
            { headers },
        )
        const [saved] = (await response.json()).result
        expect(saved).toMatchObject({
            short_description: data.short,
            description: data.description,
            category: data.category,
            caller_id: { display_value: data.caller },
            assignment_group: { display_value: data.group },
        })
        expect(saved.impact).toContain(data.impact)
        expect(saved.urgency).toContain(data.urgency)
        console.log(`Created ${number}: ${data.short}`)
    })
}
