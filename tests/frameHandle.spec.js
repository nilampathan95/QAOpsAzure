import { test, expect } from '@playwright/test';

test('handle frames',async({page})=>{


    await page.goto("https://rahulshettyacademy.com/AutomationPractice/")


    page.on('dialog',dialog=>dialog.accept())
    await page.getByRole('button',{name:'Confirm'}).click()
    await page.locator("#mousehover").hover()

    const framepage=page.locator('#courses-iframe')
    const framelink= framepage.locator("li a[href*='lifetime-access']")
    await expect(framelink).toBeVisible()
//     const textcheck=await framepage.locator(".text h2").textContent()
//     console.log(textcheck.split(" ")[1])
 })