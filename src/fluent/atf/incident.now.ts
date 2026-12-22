import { Test } from '@servicenow/sdk/core'
import '@servicenow/sdk/global'

const ITIL_ROLE = '282bf1fac6112285017366cb5f867469'
const SAVE_UI_ACTION = '47fd7f4dc0a8000600a552278b5232ab'

Test(
    {
        $id: Now.ID['atf_incident_load_message'],
        name: 'Customer APP: incident form load message',
        description:
            'Opens a new incident form as an itil user and asserts the onLoad client script shows "Table loaded successfully!!".',
        active: true,
        failOnServerError: true,
    },
    (atf) => {
        atf.server.createUser({ $id: Now.ID['atf_load_user'], firstName: 'ATF', lastName: 'Load', roles: [ITIL_ROLE] })
        atf.form.openNewForm({ $id: Now.ID['atf_load_open'], table: 'incident', formUI: 'standard_ui' })
        atf.uiTestScript.runTest({
            $id: Now.ID['atf_load_assert'],
            script: Now.include('./load_message.script.js'),
        })
    }
)

Test(
    {
        $id: Now.ID['atf_incident_state_message'],
        name: 'Customer APP: incident state change message',
        description:
            'Changes a new incident from state 1 to 2, saves it, and asserts the business rule message and the stored state.',
        active: true,
        failOnServerError: true,
    },
    (atf) => {
        const user = atf.server.createUser({
            $id: Now.ID['atf_state_user'],
            firstName: 'ATF',
            lastName: 'State',
            roles: [ITIL_ROLE],
        })
        const incident = atf.server.recordInsert({
            $id: Now.ID['atf_state_insert'],
            table: 'incident',
            fieldValues: { short_description: 'ATF state change', caller_id: user.user },
            assert: 'record_successfully_inserted',
        })
        atf.form.openExistingRecord({
            $id: Now.ID['atf_state_open'],
            table: 'incident',
            recordId: incident.record_id,
            formUI: 'standard_ui',
        })
        atf.form.setFieldValue({
            $id: Now.ID['atf_state_set'],
            table: 'incident',
            fieldValues: { state: '2' },
            formUI: 'standard_ui',
        })
        atf.form.clickUIAction({
            $id: Now.ID['atf_state_save'],
            table: 'incident',
            uiAction: SAVE_UI_ACTION,
            assert: 'form_submitted_to_server',
            formUI: 'standard_ui',
        })
        atf.uiTestScript.runTest({
            $id: Now.ID['atf_state_assert_message'],
            script: Now.include('./state_message.script.js'),
        })
        atf.server.recordValidation({
            $id: Now.ID['atf_state_validate'],
            table: 'incident',
            recordId: incident.record_id,
            fieldValues: 'state=2',
            assert: 'record_validated',
        })
    }
)
