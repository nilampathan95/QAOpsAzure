const { test, expect } = require('@playwright/test');

let webContext;

test.beforeAll(async({browser})=>{


    const context=await browser.newContext()
    const page=await context.newPage()
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login")

    await page.locator("#userEmail").fill("nilampathan95@gmail.com")
    await page.locator("#userPassword").fill("8DVXtc5Ck$6Vz*g")
    await page.locator("#login").click()
    await page.waitForLoadState('networkidle')
    await context.storageState({path:'State.json'})
    webContext=await browser.newContext({storageState:'state.json'})


})
test("get content practice",async({})=>{


    
    const productname='ZARA COAT 3'

    const page=await webContext.newPage()


    await page.goto("https://rahulshettyacademy.com/client/#/auth/login")
    const products=page.locator(".card-body")

   
    console.log(await page.locator(".card-body b").allTextContents())

   const count=await products.count()
   console.log(count)

   for(let i=0;i < count; i++){
    if(await products.nth(i).locator("b").textContent()===productname){
        await products.nth(i).locator("text= Add To Cart").click()
        break;
    }
   }

   await page.locator("[routerlink*='cart']").click()

   await page.locator("div li").first().waitFor()

   const boole=await page.locator("h3:has-text('ZARA COAT 3')").isVisible()
   expect(boole).toBeTruthy();

   await page.locator("li[class='totalRow'] button[type='button']").click()
   await page.locator('[placeholder="Select Country"]').pressSequentially('ind')
   const dropdown= page.locator('.ta-results')
   await dropdown.waitFor()
   const optionCount=await dropdown.locator("button").count()
   
   for(let i=0; i<optionCount; i++){
        const text=await dropdown.locator("button").nth(i).textContent()
        if(text===' India'){
            await dropdown.locator('button').nth(i).click()
            break;
        }
   }
   
   await page.locator(".action__submit ").click()
   await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ")
   const orderID=await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
   console.log(orderID)

   await page.locator("button[routerlink='/dashboard/myorders']").click()

   await page.locator('tbody').waitFor()
    const list=page.locator("tbody tr")
    const ordercount=await list.count()

    for(let i=0; i<ordercount;i++){

        const roworderID=await list.nth(i).locator('th').textContent()
        if(orderID.includes(roworderID)){
            await list.nth(i).locator('button').first().click()
            break;

        }
    }

   

     const orderIDcheck=await page.locator(".col-md-6 .col-text").textContent()
     expect(orderID.includes(orderIDcheck)).toBeTruthy()

   
})

