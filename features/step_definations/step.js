const { Given, When, Then } = require('@cucumber/cucumber')
const { POManager } = require('../../Pageobjects/POManager')
const { test, expect} = require('@playwright/test');
// const { playwright } = require('@playwright/test');
const { chromium } = require('playwright');


Given('a login to Ecommerce application with {string} and {string}', {timeout:100*1000},async function (username, password) {

    const loginPage = this.poManager.getLoginPage();
    await loginPage.goTo();
    await loginPage.validlogin(username, password);
});

When('Add {string} to cart', async function (productName) {
    this.dashboardPage = this.poManager.getDashboardPage();
    await this.dashboardPage.searchProductAddtoCart(productName);
    await this.dashboardPage.navigateToCart();
});

Then('Verify {string} is displayed in the cart', async function (productName) {
    const cartPage = this.poManager.getCartPage();
    await cartPage.VerifyProductIsDisplayed(productName);
    await cartPage.Checkout()
});

When('Enter valid details and place the order', async function () {
    const ordersReviewPage = this.poManager.getOrdersReviewPage();
    await ordersReviewPage.searchCountryAndSelect("ind", "India");
    this.orderId = await ordersReviewPage.SubmitAndGetOrderId();
    console.log(this.orderId);
});

Then('Verify order present in the Orderhistory', async function () {
    await this.dashboardPage.navigateToOrders();
    const ordersHistoryPage = this.poManager.getOrdersHistoryPage();
    await ordersHistoryPage.searchOrderAndSelect(this.orderId);
    expect(this.orderId.includes(await ordersHistoryPage.getOrderId())).toBeTruthy();
});