class DashboardPage {


    constructor(page) {

        this.products = page.locator(".card-body")
        this.productText = page.locator(".card-body b")
        this.AddtoCartBtn=page.locator("[routerlink*='cart']")
        this.orders = page.locator("button[routerlink*='myorders']");

    }


    async searchProductAddtoCart(productname) {

        const titles=await this.productText.allTextContents()
        console.log(titles)
        const count = await this.products.count()
    
        for (let i = 0; i < count; i++) {
            if (await this.products.nth(i).locator("b").textContent() === productname) {
                await this.products.nth(i).locator("text= Add To Cart").click()
                break;
            }
        }

    }

    async navigateToOrders()
{
    await this.orders.click();
}

    async navigateToCart(){
        await this.AddtoCartBtn.click()
    }

}
module.exports={DashboardPage}