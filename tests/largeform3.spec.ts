import {test,expect} from '@playwright/test';


test('Verify reset button functionality', async({page})=>{
    await page.goto("https://the-internet.herokuapp.com/large_form");

   const firstName= page.getByRole('textbox',{name:"First name"})
    await firstName.fill("Bill");
    //await page.getByRole('combobox',{name:"County"}).selectOption("India");

    //Here we used css selector as country selection is drop down and we are selecting from list 
    const selectCounty= page.locator("//select[@id='country']");
    await selectCounty.selectOption("India");

    const aboutTextbox=page.getByRole('textbox',{name:"About you"})
    await aboutTextbox.fill("Hello my name is Bill");

    const testingSelect=page.locator("//input[@type='checkbox' and @value='testing']");
    await testingSelect.click();

    await page.waitForTimeout(5000);
    await page.getByRole('button',{name:"Reset"}).click();
    await page.waitForTimeout(5000);
    
    await expect(firstName).toBeEmpty();
    await expect(selectCounty.selectOption("Choose a country"));
    await expect(aboutTextbox).toBeEmpty();
    await expect(testingSelect).not.toBeChecked();
    await page.waitForTimeout(5000);



})