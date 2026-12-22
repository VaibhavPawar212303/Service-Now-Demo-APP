# Customer APP UI tests (Playwright)

Same two flows as the ATF tests, against an instance with the app installed.

    npm install
    copy config/admin.example.json to config/admin.json and fill in the password (gitignored)
    npm test   # add `-- --headed` to watch

Needs Google Chrome. Set SN_INSTANCE (and edit the login URL) for another instance.
The state test creates a real incident and deletes it afterwards (needs a role that can delete).

create-incidents.spec.ts adds three filled incidents on each run and keeps them.
