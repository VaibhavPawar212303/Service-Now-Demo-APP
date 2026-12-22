// no navigate: reads the form reloaded by Save
// by text: the business rule's message has no alert role
await screen.findAllByText(/state updated from "1" to "2"/, { timeout: 20000 })
