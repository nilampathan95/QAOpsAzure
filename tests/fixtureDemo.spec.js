const{expect}=require('@playwright/test')
const{customtest}=require('../utils/Fixture')


customtest(`@Web test fixture demo`,async({authenticatedPage,createOrder})=>{

    await authenticatedPage.goto("https://rahulshettyacademy.com/client/")
    await authenticatedPage.locator("button[routerlink='/dashboard/myorders']").click()
    await authenticatedPage.locator('tbody').waitFor()
    await expect(authenticatedPage.getByText(createOrder.orderID)).toBeVisible();

})