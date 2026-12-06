const Exceljs=require('exceljs')
const { test, expect } = require('@playwright/test');


async function writeExcelTest(searchtext,Replacetext,change,filepath)
{

    

const workbook=new Exceljs.Workbook()
await workbook.xlsx.readFile(filepath)

const worksheet=workbook.getWorksheet('Sheet1');
const output=await readExcel(worksheet,searchtext)


const cell=worksheet.getCell(output.row,output.column+change.colChange)
cell.value=Replacetext
await workbook.xlsx.writeFile(filepath)
}

async function readExcel(worksheet,searchtext){
    let output={row:-1,column:-1}
worksheet.eachRow((row,rowNumber)=>{
    row.eachCell((cell,colNumber)=>{

        if(cell.value===searchtext){
            output.row=rowNumber
            output.column=colNumber
        }

        
    })
})
return output;
}


//writeExcelTest("Rabbit",350,{rowChange:0,colChange:2},"/Users/nilampathan/downloads/download.xlsx")

test('upload download test validation',async({page})=>{

    const searchtext="Mango"
    const replacetext='350'

    await page.goto("https://rahulshettyacademy.com/upload-download-test/index.html")
    const downloadPromise=page.waitForEvent('download')
    await page.getByRole('button',{name:'Download'}).click()
    await downloadPromise;
    writeExcelTest(searchtext,replacetext,{rowChange:0,colChange:2},"/Users/nilampathan/downloads/download.xlsx")
    await page.locator("#fileinput").click()
    await page.locator("#fileinput").setInputFiles("/Users/nilampathan/downloads/download.xlsx")
    const textlocator=page.getByText(searchtext)
    const desiredLocator= await page.getByRole("row").filter({has:textlocator})
    await expect(desiredLocator.locator("#cell-4-undefined")).toContainText(replacetext)




})