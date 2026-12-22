// no navigate: reads the form reloaded by Save
await waitFor(
    () => {
        const texts = screen.getAllByRole('alert').map((el) => el.textContent)
        expect(texts.join(' | ')).toContain('state updated from "1" to "2"')
    },
    { timeout: 20000 }
)
