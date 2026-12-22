# Customer APP UI tests (Playwright)

Same two flows as the ATF tests, against an instance with the app installed.

    npm install
    npm run login   # log in in the window, then close it; saves auth.json (session cookies, do not share)
    npm test

Needs Google Chrome. Set SN_INSTANCE (and edit the login URL) for another instance.
The state test creates a real incident and deletes it afterwards (needs a role that can delete).
