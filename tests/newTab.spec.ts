import {test,expect} from '@playwright/test';

test('Verify new window open',async({page,context})=>{

    await page.goto("https://the-internet.herokuapp.com/windows");
    const pagewindowPromises=context.waitForEvent("page");
    await page.getByRole('link',{name:"Click Here"}).click();
    const newWindow=await(pagewindowPromises);
   await expect(newWindow.getByRole('heading',{name:"New Window"})).toBeVisible();
   await page.waitForTimeout(5000);


})

test('To Verify Customized tour page is oipening in new tab',async({page,context})=>{
    await page.goto("https://nichethyself.com/tourism/");
    
    const customizedTourLister=context.waitForEvent("page");

    await page.getByRole('link',{name:'Customized tours'}).click();
    const customizedPage=await(customizedTourLister);
    await expect(customizedPage).toHaveTitle("Customised tour");
})