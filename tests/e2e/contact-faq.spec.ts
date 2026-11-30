import { expect, test } from '@playwright/test'

for (const locale of ['es', 'en']) {
  test(`${locale}: public contact, terms, Zsh, and local FAQ without a model call`, async ({ page }) => {
    const es = locale === 'es'
    await page.goto('/' + locale)
    const contact = page.locator('#contact')
    await expect(contact.locator('a[href="tel:+51931271761"]')).toHaveText('+51 931 271 761')
    await expect(contact.locator('.engagement-info')).toContainText(es ? 'US$5.000–US$8.000' : 'US$5,000–US$8,000')
    await expect(contact.locator('.engagement-info')).toContainText('US$75/h')
    await expect(contact.locator('.booking-price')).toContainText('S/20')
    await page.locator('#skills').scrollIntoViewIfNeeded()
    await expect(page.locator('.tools-panel')).toContainText('Zsh')
    await expect(page.locator('.tools-panel')).not.toContainText('Linux')

    await page.locator('.assistant-launcher').waitFor({ state: 'attached' })
    const modelCalls: string[] = []
    await page.route('**/messages', route => { modelCalls.push(route.request().url()); return route.abort() })
    await page.locator('.assistant-launcher:visible, .header-chat:visible').click()
    const dialog = page.getByRole('dialog')
    const input = dialog.getByRole('textbox', { name: es ? 'Escribe tu mensaje' : 'Type your message' })
    const cases = es ? ['¿Qué servicios ofreces?', '¿Cuál es la expectativa salarial?', '¿Cuál es tu tarifa por hora?', '¿Cuál es su teléfono?'] :
      ['What services do you offer?', "What's his expected salary?", 'How much does he charge per hour?', 'His contact number?']
    for (const [i, q] of cases.entries()) {
      await input.fill(q)
      await input.press('Enter')
      await expect(dialog.locator('.bubble-row.assistant')).toHaveCount(i + 1)
    }
    const replies = dialog.locator('.bubble-row.assistant')
    await expect(replies.nth(0)).toContainText('RAG')
    await expect(replies.nth(0)).not.toContainText('S/')
    await expect(replies.nth(1)).toContainText(es ? 'al mes' : 'per month')
    await expect(replies.nth(2)).toContainText('US$75/h')
    await expect(replies.nth(3).locator('a[href="tel:+51931271761"]')).toHaveText('+51 931 271 761')
    const specific = es ? [
      ['¿Cuál es la expectativa salarial para un rol FDE?', 'US$6.500'],
      ['¿Cuánto ganaba en Globant?', 'US$4.000'],
      ['¿Cuánto cobra por una consulta de 30 minutos?', 'S/20'],
    ] : [
      ["What's Oscar's expected salary for an FDE role?", 'US$6,500'],
      ['How much did Oscar earn at Globant?', 'US$4,000'],
      ['How much does a 30-minute consultation cost?', 'S/20'],
    ]
    for (const [question, expected] of specific) {
      await input.fill(question!)
      await input.press('Enter')
      await expect(replies.last()).toContainText(expected!)
    }
    await input.fill(es ? '¿Cuánto cuesta una landing?' : 'How much does a website cost?')
    await input.press('Enter')
    await expect(replies.last()).toContainText(es ? 'cotiza según el alcance' : 'quotes based on scope')
    await expect(replies.last()).not.toContainText(/S\/|US\$/)
    await expect(dialog.locator('.action-card')).toHaveCount(0)
    expect(modelCalls).toEqual([])
  })
}
