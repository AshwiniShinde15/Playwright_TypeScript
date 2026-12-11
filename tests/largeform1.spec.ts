import { test , expect } from "@playwright/test";

test('Large form',async({page})=>{
    await page.goto("https://the-internet.herokuapp.com/large_form");

    await page.getByRole('textbox',{name: 'First name'}).fill("Bill");
    await page.getByRole('textbox',{name:'Last name'}).fill("Gates");
    
    const emailText= page.locator("//input[@type='email' and @name='email']");
    await emailText.fill("bill.gates@microsoft.com");

    const password=page.locator("//input[@type='password' and @name='password']");
    await password.fill("Secret@123");

    //await page.getByRole('textbox',{name:'Nikename (optional)'}).fill("Billy");
    await page.getByPlaceholder("Nickname (optional)").fill("Billy");



    //Details Section
    await page.locator('#birthday').fill('28-10-1955');
   // await page.locator("//input[@type='date' and @name='birthday']").fill("28-10-1955");

    //await page.getByText('Age').fill("70");
    await page.locator("//input[@type='number' and @name='age']").fill("70");

    await page.locator('#country').selectOption("India");

    // const language= page.getByLabel("Languages");
    // await language.fill("English");
    // await language.fill("Hindi");

    await page.locator("select[name='languages[]']").selectOption(["English", "Hindi"])
    
    await page.getByText('About you').fill("I love testing");

    const emailRadioButton=page.locator("//input[@type='radio' and @value='email']");
    await expect(emailRadioButton).toBeChecked();

    await page.locator("//input[@type ='checkbox' and @value='testing']").check();
    await page.locator("//input[@type ='checkbox' and @value='automation']").check();
    const Devopsuncheck= page.locator("//input[@type ='checkbox' and @value='devops']");
    await expect(Devopsuncheck).not.toBeChecked();

    await page.locator("//span[@id='experience-value' and text()='12']");

})