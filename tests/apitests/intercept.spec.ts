import {test,expect} from "@playwright/test";

test('log all the urls and methods',async({page})=>{
  await page.route('**/*',async(route)=>{
   console.log(route.request().url(),route.request().method());
  await route.continue();
  })

  await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/login')
})


let fakedata=[
    {
        product:'macbook',
        price:100000
    },
    {
        product:'iphone',
        price:88888
    }
]

test('mock the response',async({page})=>{
await page.route('**/index.php?route=product/search&search=macbook',async(route)=>{
    route.fulfill({
        status:200,
        contentType:'application/json',
        body:JSON.stringify(fakedata)
    })
})

await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=product/search&search=macbook')
await page.pause();

let response=await page.evaluate(async()=>{
 let res= await fetch('https://naveenautomationlabs.com/opencart/index.php?route=product/search&search=macbook');
 return await res.json();
})

console.log(response)
expect(response[0].product).toBe(fakedata[0].product)
})