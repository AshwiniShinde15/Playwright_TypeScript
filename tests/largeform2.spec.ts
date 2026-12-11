import {test , expect } from "@playwright/test";

test('Verify terms not present in row',async({page})=>{
    await page.goto("https://the-internet.herokuapp.com/large_form");
    await page.getByRole('textbox',{name: 'First name'}).fill("Bill");

    const emailText= page.locator("//input[@type='email' and @name='email']");
    await emailText.fill("bill.gates@microsoft.com");

    //await page.getByRole('checkbox',{name:"I accept the terms"});

    await page.getByRole('button',{name:"Submit"}).click();
    await expect(page.getByText('Form Submitted')).toBeVisible();


    const termsNotVisible=page.locator("//input[@id='terms']")
    await expect(termsNotVisible).not.toBeVisible();

})