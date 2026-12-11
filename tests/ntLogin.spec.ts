import { test, expect } from '@playwright/test';

// test('Lgoin to STC Tourism website is successful',async ({ page }) => {
//     await page.goto("https://nichethyself.com/tourism");


//     await page.getByRole('textbox',{name:'Username'}).fill("stc123");
//     await page.getByRole('textbox',{name:'Password'}).fill("12345");
//     await page.getByRole('button',{name:'Submit'}).click();
//     await expect(page).toHaveTitle("My account");
//     await page.waitForTimeout(5000);
   
// });


test('Lgoin to STC Tourism website is successful',async ({ page }) => {
   await page.goto("https://nichethyself.com/tourism/customised.html");

   await page.getByRole('textbox',{name:'Full name'}).fill("Ashwini Shinde");
   await page.getByRole('textbox',{name:'Email address'}).fill("ashwinimarne.15@gmail.com");
   await page.getByRole('radio',{name:'No'}).click();
   await page.locator("#days").selectOption("Home Stay");
   await page.getByRole('checkbox',{name:'England'}).click();
   await expect(page.getByRole('checkbox',{name:'Switzerland'})).not.toBeChecked();
   await page.getByRole('button',{name:'Submit'}).click();


    await page.getByRole('button',{name:'Submit'}).click();
   // await expect(page).toHaveTitle("My account");
    await page.waitForTimeout(5000);
   
});

