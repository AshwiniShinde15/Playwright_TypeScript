import { test , expect } from "@playwright/test"


test('Login to heroku app', async ({page}) => {
    await page.goto("https://the-internet.herokuapp.com/login");
    let username= page.getByRole('textbox',{name:"Username"});
    await username.fill("tomsmith");
    let password = page.getByRole('textbox',{name:"Password"});
    await password.fill("SuperSecretPassword!");
    let login= page.getByRole('button',{name:" Login"});
    await login.click();
    await expect(page).toHaveTitle("The Internet");
    await page.waitForTimeout(5000);
    let logout= page.getByRole('link',{name:"Logout"});
    await logout.click();
    await expect(page.getByText('Login Page')).toBeVisible();
});

// test('Verification for entring Invalid Username',async({page})=>{

//     await page.goto("https://the-internet.herokuapp.com/login");
//     let username=page.getByRole('textbox',{name:"Username"});
//     username.fill("ABC");
//     let password = page.getByRole('textbox',{name:"Password"});
//     await password.fill("SuperSecretPassword!");
//     let login= page.getByRole('button',{name:" Login"});
//     await login.click();
//     let msgerror= page.ge
//     ('StaticText', {name: "Your username is invalid"});
   

// });