import { test , expect } from "@playwright/test"


test('Login to heroku app', async ({page}) => {
    await page.goto("https://the-internet.herokuapp.com/login");
    let username= page.getByRole('textbox',{name:"Username"});
    await username.fill("tomsmith");

    let password = page.getByRole('textbox',{name:"Password"});
    await password.fill("SuperSecretPassword!");

    let login= page.getByRole('button',{name:" Login"});
    await login.click();
    await page.waitForTimeout(5000);

    let logout= page.getByRole('link',{name:"Logout"});
    await logout.click();
    await expect(page.getByText('Login Page')).toBeVisible();
});

// drop down multi select 

test('Verify multiple options are selected from drop down list',async({page})=>{
    await page.goto("https://demoqa.com/select-menu");
    const multiple = page.locator("#cars");
    await multiple.selectOption(["Saab","Audi"]);
   // await page.waitForTimeout(5000);
    await expect(multiple).toHaveValues(["saab","audi"]);
    await page.waitForTimeout(5000);


});
///Ask for submit button and not selecting multiple values like saab and audi



//select option 2 from drop down and verify that option 2 is selected
test('select value from drop down list',async({page})=>{
await page.goto("https://the-internet.herokuapp.com/dropdown");

const dropdown=page.locator("#dropdown");
await dropdown.selectOption({index:2});
await expect(dropdown).toHaveValue("2");
await page.waitForTimeout(5000);


});


//check box 

test.only("Verify check box is checked and unchcked",async({page})=>{
    await page.goto("https://the-internet.herokuapp.com/checkboxes");

    await page.locator("#checkboxes input").nth(0).check();
    await page.waitForTimeout(5000);
    await page.locator("#checkboxes input").nth(0).uncheck();
    await page.waitForTimeout(5000);

  

})