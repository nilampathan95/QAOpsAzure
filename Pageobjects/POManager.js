const {LoginPage} = require('../Pageobjects/LoginPage');
const {DashboardPage} = require('../Pageobjects/DashboardPage');
const {OrdersHistoryPage} = require('../Pageobjects/OrdersHistoryPage');
const {OrdersReviewPage} = require('../Pageobjects/OrdersReviewPage');
const {CartPage} = require('../Pageobjects/CartPage');
class POManager
{
constructor(page)
{
    this.page = page;
    this.loginPage = new LoginPage(this.page);
    this.dashboardPage = new DashboardPage(this.page);
    this.ordersHistoryPage = new OrdersHistoryPage(this.page);
    this.ordersReviewPage = new OrdersReviewPage(this.page);
    this.cartPage = new CartPage(this.page);


}

getLoginPage()
{
 
    return this.loginPage;
}

getCartPage()
{
    return this.cartPage;
}

getDashboardPage()
{
    return this.dashboardPage;
}
getOrdersHistoryPage()
{
    return this.ordersHistoryPage;
}

getOrdersReviewPage()
{
    return this.ordersReviewPage;
}
}
module.exports = {POManager};