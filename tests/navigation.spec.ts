import { test, expect } from '@playwright/test';

test('navigation to client details works directly from list', async ({ page }) => {
    // 1. Go to clients page
    await page.goto('http://localhost:3000/clients');

    // 2. Wait for cards
    await page.waitForSelector('h3', { state: 'visible' });

    // 3. Get the first 3 distinct client names from the grid
    // We look for the locator of the name inside the card.
    // Artist card: h3.text-3xl
    // Brand card: h4.text-lg

    // Let's target the links specifically to get their hrefs and text
    const clientLinks = page.locator('a[href^="/clients/"]');
    const count = await clientLinks.count();

    console.log(`Found ${count} client links`);
    expect(count).toBeGreaterThan(0);

    // Check first 3 distinct items
    for (let i = 0; i < Math.min(count, 3); i++) {
        const link = clientLinks.nth(i);
        const href = await link.getAttribute('href');
        const nameElement = link.locator('h3, h4').first(); // Try to find heading inside

        // Some cards wrapping might be different, let's just get text content of the whole link if heading not easy
        let nameText = "";
        if (await nameElement.isVisible()) {
            nameText = (await nameElement.innerText()).trim();
        } else {
            // Fallback for brand card where link wraps everything
            nameText = (await link.innerText()).split('\n')[0].trim();
        }

        console.log(`Testing Click ${i}: ${nameText} -> ${href}`);

        // Click
        await link.click();

        // Verify URL
        await expect(page).toHaveURL(`http://localhost:3000${href}`);

        // Verify H1 on detail page matches (roughly)
        // H1 might be uppercase or slightly different, so we check inclusion
        const h1 = page.locator('h1');
        await expect(h1).toContainText(nameText, { ignoreCase: true });

        // Go back
        await page.goBack();
    }
});
