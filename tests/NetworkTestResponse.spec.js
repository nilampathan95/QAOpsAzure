const { test, expect, request } = require('@playwright/test');
const { APIutils } = require('../utils/APIutils');
const loginPayload = { userEmail: "nilampathan95@gmail.com", userPassword: "8DVXtc5Ck$6Vz*g" }
const orderPayload = { orders: [{ country: "Cuba", productOrderedId: "6960eac0c941646b7a8b3e68" }] }
const fakePayLoadOrders = { data: [], message: "No Orders" };
let response;
test.beforeAll(async () => {

  const apiContext = await request.newContext();
  const apiUtils = new APIutils(apiContext, loginPayload)
  response = await apiUtils.createOrderID(orderPayload)


})




test(`@API test place order`, async ({ page }) => {


  await page.addInitScript(value => {
    window.localStorage.setItem('token', value);
  }, response.token)

  await page.goto("https://rahulshettyacademy.com/client/")

  await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*",
    async route => {
      const response = await page.request.fetch(route.request())
      let body = JSON.stringify(fakePayLoadOrders)
      await route.fulfill({
        response,
        body,
      })
    }
  )
  // await page.pause()
  await page.locator("button[routerlink*='myorders']").click();
  await page.waitForResponse("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*") //beacuse to get actual response taking some delay

  console.log(await page.locator(".mt-4").textContent());


})


