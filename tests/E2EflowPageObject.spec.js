const { test, expect } = require('@playwright/test');
const { POManager } = require('../Pageobjects/POManager')
const dataset=JSON.parse(JSON.stringify(require('../utils/PlaceOrderData.json')))

for(const data of dataset){
test(`End to end flow of product shopping of ${data.productName}`, async ({ page }) => {

    const poManager = new POManager(page)

    const loginPage = poManager.getLoginPage();
    await loginPage.goTo();
    await loginPage.validlogin(data.username, data.password);

    const dashboardPage = poManager.getDashboardPage();
    await dashboardPage.searchProductAddtoCart(data.productName);
    await dashboardPage.navigateToCart();

    const cartPage = poManager.getCartPage();
    await cartPage.VerifyProductIsDisplayed(data.productName);
    await cartPage.Checkout();

    const ordersReviewPage = poManager.getOrdersReviewPage();
    await ordersReviewPage.searchCountryAndSelect("ind", "India");
    const orderId = await ordersReviewPage.SubmitAndGetOrderId();
    console.log(orderId);

    await dashboardPage.navigateToOrders();
    const ordersHistoryPage = poManager.getOrdersHistoryPage();
    await ordersHistoryPage.searchOrderAndSelect(orderId);
    expect(orderId.includes(await ordersHistoryPage.getOrderId())).toBeTruthy();

})
}