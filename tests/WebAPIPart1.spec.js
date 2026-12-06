const { test, expect,request } = require('@playwright/test');
const {APIutils}=require('../utils/APIutils');
const loginPayload={userEmail: "nilampathan95@gmail.com", userPassword: "8DVXtc5Ck$6Vz*g"}
const orderPayload={orders: [{country: "Cuba", productOrderedId: "6960eae1c941646b7a8b3ed3"}]}

let response;
test.beforeAll(async()=>{

    const apiContext=await request.newContext();
     const apiUtils=new APIutils(apiContext,loginPayload)
     response=await apiUtils.createOrderID(orderPayload)
    

})
        



test("test place order",async({page})=>{


    await page.addInitScript(value=>{
        window.localStorage.setItem('token',value);
    },response.token)
   
    await page.goto("https://rahulshettyacademy.com/client/")


   await page.locator("button[routerlink='/dashboard/myorders']").click()

   await page.locator('tbody').waitFor()
    const list=page.locator("tbody tr")
    const ordercount=await list.count()

    for(let i=0; i<ordercount;i++){

        const roworderID=await list.nth(i).locator('th').textContent()
        if(response.orderID.includes(roworderID)){
            await list.nth(i).locator('button').first().click()
            break;

        }
    }
     const orderIDcheck=await page.locator(".col-md-6 .col-text").textContent()
     await page.pause()
     expect(response.orderID.includes(orderIDcheck)).toBeTruthy()

   
})


