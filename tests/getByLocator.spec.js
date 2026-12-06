import { test, expect } from '@playwright/test';
 
test('Playwright Special locators', async ({ page }) => {
  
    await page.goto("https://rahulshettyacademy.com/angularpractice/");
    await page.getByLabel("Check me out if you Love IceCreams!").click();
    await page.getByLabel("Employed").check();
    await page.getByLabel("Gender").selectOption("Female");
    await page.getByPlaceholder("Password").fill("abc123");
    await page.getByRole("button", {name: 'Submit'}).click();
    await page.getByText("Success! The Form has been submitted successfully!.").isVisible();
    await page.getByRole("link",{name : "Shop"}).click();

    const phonelist=page.locator("app-card-list app-card")
    const phonecount=await page.locator("app-card-list app-card").count()

    for(let i=0;i < phonecount; i++){

        const phonetext=await phonelist.nth(i).locator('h4 a').textContent()
        if(phonetext==='iphone X'){
                await phonelist.nth(i).locator('div div button').click()
                
        }
    }
    await page.pause()
    
  
 
});
 