import { test, expect } from '@playwright/test';

test('Lgoin to STC Tourism website is successful',async ({ page }) => {
    await page.goto("https://nichethyself.com/tourism");


   await page.getByRole('textbox',{name:'Username'}).fill("stc123");
    await page.getByRole('textbox',{name:'Password'}).fill("12345");
    await page.getByRole('button',{name:'Submit'}).click();
    await expect(page).toHaveTitle("My account");
    await page.waitForTimeout(5000);
   
});

