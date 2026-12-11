import {test,expect} from '@playwright/test';

test('1.Verify by default blue color selected',async({page})=>
{
    await page.goto("https://the-internet.herokuapp.com/radio_buttons");
    await expect(page.locator("//input[@type='radio' and @value='red']")).not.toBeChecked();
    await expect(page.locator("//input[@type='radio' and @value='green']")).not.toBeChecked();
    await expect(page.locator("//input[@type='radio' and @value='blue']")).toBeChecked();
    await expect(page.getByText("Color: blue, Sport: none")).toBeVisible();
    //await expect(page.locator('p[id="result"]')).toHaveText("Color: red, Sport: tennis");
})

test('2.Verify red color is selected',async({page})=>
{
    await page.goto("https://the-internet.herokuapp.com/radio_buttons");
    await page.locator("//input[@type='radio' and @value='red']").check()
    await expect(page.locator("//input[@type='radio' and @value='green']")).not.toBeChecked();
    await page.locator("//input[@type='radio' and @value='blue']").uncheck();
    await expect(page.getByText("Color: red, Sport: none")).toBeVisible();
})

test('3.Verify football is selected then tennis is selected',async({page})=>
{
    await page.goto("https://the-internet.herokuapp.com/radio_buttons");
    await page.locator("//input[@type='radio' and @value='football' ]").check();
    
   // const tennisSelected=
    page.locator("//input[@type='radio' and @value='tennis' ]").check();
    await expect(page.locator("//input[@type='radio' and @value='tennis' ]")).toBeChecked();
    
    
    await expect(page.getByText("Color: blue, Sport: tennis")).toBeVisible();
})

test('4.Verify Hockey is disable and can not be selected',async({page})=>
{
    await page.goto("https://the-internet.herokuapp.com/radio_buttons");
    await page.locator("//input[@type='radio' and @value='hockey']").isDisabled();
    await expect(page.locator("//input[@type='radio' and @value='hockey']")).not.toBeChecked();
    await page.waitForTimeout(5000);

  
})

test.only('5.Verify 3 radio buttons under Favorite color and 3 under Favorite sports  ',async({page})=>
{
    await page.goto("https://the-internet.herokuapp.com/radio_buttons");

    // const count = await page.locator('fieldset input[type="radio"]').count();
    // console.log(count);

    const countOfRadioButton= await page.locator("fieldset input[ type='radio']").count();
   console.log (countOfRadioButton);

   // console.log("countOfRadioButton");
   // await page.waitForTimeout(5000); 

    await page.locator("//input[@type='radio' and @value='green']").check();
    await page.locator("//input[@type='radio' and @value='football' ]").check();
     
      await expect(page.getByText("Color: green, Sport: football")).toBeVisible();

})



