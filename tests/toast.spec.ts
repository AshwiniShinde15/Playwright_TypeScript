//https://the-internet.herokuapp.com/toasts

import {test,expect} from '@playwright/test';



test('1.Verify toasts on screen',async({page})=>{
   await page.goto("https://the-internet.herokuapp.com/toasts");
    
   await page.getByRole('spinbutton',{name:"Time on screen (milliseconds)"}).fill("1000");
    await page.waitForTimeout(5000);

    await page.getByRole('button',{name:"Show success toast"}).click();
    await expect(page.locator("//div[@class='toast toast-success']")).toBeVisible();
    await expect(page.locator("//div[@class='toast toast-success']")).not.toBeVisible();
})

test('2.Verify text Something went wrong for Show error toast',async({page})=>{
  await page.goto("https://the-internet.herokuapp.com/toasts");

  await page.getByRole('button',{name:"Show error toast"}).click();
  await expect(page.locator("//div[@class='toast toast-error']")).toBeVisible();
  await expect(page.locator("//div[@class='toast toast-error']")).not.toBeVisible();
  
})


test('3.Verify text Something went wrong for Show info toast',async({page})=>{
   await page.goto("https://the-internet.herokuapp.com/toasts");
  
   await page.getByRole('button',{name:"Show info toast"}).click();
   await expect(page.locator("//div[@class='toast toast-info']")).toBeVisible();
   await expect(page.locator("//div[@class='toast toast-info']")).not.toBeVisible();

})

test('4.Verify show success toast',async({page})=>{
   await page.goto("https://the-internet.herokuapp.com/toasts");

    const timeOnScreen= page.getByRole('spinbutton',{name:"Time on screen (milliseconds)"});
    await expect(timeOnScreen).toHaveValue("3000");
    
    await page.getByRole('button',{name:"Show success toast"}).click();

    const successMessage= page.locator("//div[@class='toast toast-success']");
    await expect(successMessage).toBeVisible();

    await page.clock.fastForward(2999);
    await expect(successMessage).toBeVisible();

    await page.clock.fastForward(3000);
    await expect(successMessage).toBeHidden();
})

test('5.Verify info toast',async({page})=>{
   await page.goto("https://the-internet.herokuapp.com/toasts");
  
   await page.getByRole('button',{name:"Show info toast"}).click();

    const infoMessage= page.locator("//div[@class='toast toast-info']");
    await expect(infoMessage).toBeVisible();

    await page.clock.fastForward(3000);
    const visible= expect(infoMessage);
    await visible.toBeVisible();

    const closeButton= page.locator("//div[@class='toast toast-info'] //button[@type='button']");
    await closeButton.click();
    await expect(closeButton).toBeHidden();  
})

test.only('6.Verif count of toast',async({page})=>{
   await page.goto("https://the-internet.herokuapp.com/toasts");

   await page.getByRole('spinbutton',{name:"Time on screen (milliseconds)"}).fill("0");
   //await page.waitForTimeout(5000);

   await page.getByRole('button',{name:"Show success toast"}).click();
   await page.getByRole('button',{name:"Show error toast"}).click();
   await page.getByRole('button',{name:"Show info toast"}).click();

//    await expect(page.locator("//div[@class='toast toast-success']")).toBeVisible();
//    await expect(page.locator("//div[@class='toast toast-error']")).toBeVisible();
//    await expect(page.locator("//div[@class='toast toast-info']")).toBeVisible();

     await expect(page.getByText('Toasts shown: 3')).toBeVisible();
     
     const closeButton= page.locator("//div[@class='toast toast-success'] //button[@type='button']");
    await closeButton.click();
    await expect(closeButton).toBeHidden();  

    await expect(page.locator("//div[@class='toast toast-error']")).toBeVisible();
    await expect(page.locator("//div[@class='toast toast-info']")).toBeVisible();
    await expect(page.getByText('Toasts shown: 3')).toBeVisible();


})
