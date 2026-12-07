import { test, expect } from '@playwright/test';


test('Lgoin to Orange HRM website is successful',async ({ page }) => {

  
    await page.goto("https://opensource-demo.orangehrmlive.com/");
   // await page.waitForTimeout(5000);
    await page.getByRole('textbox',{name:'Username'}).fill("Admin");
    await page.getByRole('textbox',{name:'Password'}).fill("admin123");
  
    await page.getByRole('button',{name:'Login'}).click();
    await expect(page).toHaveTitle("OrangeHRM");
    await page.waitForTimeout(5000);
   
});
