const { test, expect } = require('@playwright/test');

test("get content practice",async({page})=>{


    const products=page.locator(".card-body")
    const productname='ZARA COAT 3'

    await page.goto("https://rahulshettyacademy.com/client/#/auth/login")

    await page.getByPlaceholder("email@example.com").fill("nilampathan95@gmail.com")
    await page.getByPlaceholder("enter your passsword").fill("8DVXtc5Ck$6Vz*g")
    await page.getByRole("button",{name:"login"}).click()
    await page.waitForLoadState('networkidle')
    //console.log(await page.locator(".card-body b").allTextContents())

  await page.locator(".card-body b").first().waitFor();
  await page.locator(".card-body").filter({hasText:"ZARA COAT 3"}).getByRole("button",{name:' Add To Cart'}).click()

   await page.getByRole("listitem").getByRole("button",{name:"Cart"}).click()

   await page.locator("div li").first().waitFor()
   await expect(page.getByText("ZARA COAT 3")).toBeVisible();
    await page.getByRole("button",{name:"Checkout"}).click()
   await page.getByPlaceholder("Select Country").pressSequentially('ind')

   await page.getByRole("button",{name:'India'}).nth(1).click()
   
   await page.getByText("PLACE ORDER").click();

   await expect(page.getByText(" Thankyou for the order. ")).toBeVisible()

   await page.getByRole("button",{name:"ORDERS"}).click()
   
   
   const orderID=await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
   console.log(orderID)
   await page.locator('tbody').waitFor()
   
   await page.locator("tbody tr").filter({hasText:orderID}).getByRole("button",{name:"View"}).click()

   //expect(page.getByText(orderID)).toBe()
    


   
})