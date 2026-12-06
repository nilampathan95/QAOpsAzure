const { test, expect } = require('@playwright/test');


test(`@API intercept network request`,async({page})=>{


    await page.goto("https://rahulshettyacademy.com/client/#/auth/login")

    await page.locator("#userEmail").fill("nilampathan95@gmail.com")
    await page.locator("#userPassword").fill("8DVXtc5Ck$6Vz*g")
    await page.locator("#login").click()
    await page.waitForLoadState('networkidle')

    await page.locator("button[routerlink='/dashboard/myorders']").click()

    await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=*",
        route=>route.continue({url:'https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=6b0592c4f1e24e33a3c68b15'})
    )

    await page.getByRole('button',{name:'View'}).first().click()
    await expect(page.locator("p").last()).toHaveText("You are not authorize to view this order");



})