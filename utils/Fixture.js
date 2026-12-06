const base = require('@playwright/test');
const {request}=require('@playwright/test')
const {APIutils}=require('./APIutils')
const loginPayload={userEmail: "nilampathan95@gmail.com", userPassword: "8DVXtc5Ck$6Vz*g"}
const orderPayload={orders: [{country: "Cuba", productOrderedId: "6960eae1c941646b7a8b3ed3"}]}


exports.customtest = base.test.extend({

    authenticatedPage: async ({ page }, use) => {

        await page.goto("https://rahulshettyacademy.com/client/#/auth/login")

        await page.locator("#userEmail").fill("nilampathan95@gmail.com")
        await page.locator("#userPassword").fill("8DVXtc5Ck$6Vz*g")
        await page.locator("#login").click()
        await page.waitForLoadState('networkidle')
        await use(page)

    },

    createOrder: async ({ }, use) => {

        const apiContext = await request.newContext();
        const apiUtils = new APIutils(apiContext, loginPayload)
        const response = await apiUtils.createOrderID(orderPayload)
        await use(response)

    }

})