const { test, expect } = require('@playwright/test');

test("get content practice",async({page})=>{

    await page.goto("https://rahulshettyacademy.com/client/#/auth/login")

    await page.locator("#userEmail").fill("nilampathan95@gmail.com")
    await page.locator("#userPassword").fill("8DVXtc5Ck$6Vz*g")
    await page.locator("#login").click()
    //console.log(await page.locator(".card-body b").first().textContent())
    // console.log(await page.locator(".card-body b").nth(1).textContent())
//     const IPHONE=page.locator(".card-body b").last()
//    console.log(await page.locator(".card-body b").last().textContent())
//    await expect(IPHONE).toContainText('iphone')
//await page.waitForLoadState('networkidle')
  //await page.locator(".card-body b").last().waitFor()

   //console.log(await page.locator(".card-body b").allTextContents())
   const blinktext=page.locator("[href*='accelerator']")
   await expect(blinktext).toHaveAttribute('class','blinkingText')
   await blinktext.click()

   await page.pause()
})



   test("handle child window",async({browser})=>{

    const context=await browser.newContext()
    const page=await context.newPage()

    await page.goto("https://rahulshettyacademy.com/client/#/auth/login")

    await page.locator("#userEmail").fill("nilampathan95@gmail.com")
    await page.locator("#userPassword").fill("8DVXtc5Ck$6Vz*g")
    await page.locator("#login").click()
    const documentLink=page.locator("[href*='accelerator']")
    await expect(documentLink).toHaveAttribute('class','blinkingText')
    
    const [newPage]=await Promise.all([
     context.waitForEvent('page'),
     documentLink.click(),
    ])

    const text=await newPage.locator(".text-4xl").textContent()
    console.log(text)

})