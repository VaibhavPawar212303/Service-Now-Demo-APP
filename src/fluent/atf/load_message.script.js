// no navigate: reads the form the previous step left open
await waitFor(
    () => {
        const texts = screen.getAllByRole('alert').map((el) => el.textContent)
        expect(texts.join(' | ')).toContain('Table loaded successfully!!')
    },
    { timeout: 10000 }
)
