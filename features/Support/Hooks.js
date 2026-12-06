const { POManager } = require('../../Pageobjects/POManager')
const { chromium } = require('playwright');
const { Before, After, BeforeStep, AfterStep, Status } = require('@cucumber/cucumber')


Before(async function () {
    this.browser = await chromium.launch({ headless: false })

    const context = await this.browser.newContext()
    this.page = await context.newPage()
    this.poManager = new POManager(this.page)
})

After(async function () {

    await this.browser.close();

})

BeforeStep(function () {



})
AfterStep(async function ({ result }) {

    if (result.status === Status.FAILED){
        await this.page.screenshot({ path: 'Screenshot1.png' })
    }

})


