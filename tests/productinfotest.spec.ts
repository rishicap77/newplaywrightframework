import { log } from 'node:console';
import {test,expect} from '../src/fixtures/pagefixture'

test.beforeEach(async({loginpage,homepage})=>{
await loginpage.launchurl();
await loginpage.loginuser(process.env.USER_NAME!,process.env.USER_PASS!);
})


test('verify product image count and name',async({homepage,searchresultpage,productdetailspage})=>{
    await homepage.dosearch('macbook');
    await searchresultpage.selectproduct('MacBook');
   let count= await productdetailspage.getproductimagescount();
   expect(count).toBe(5);
   expect(await productdetailspage.getproductname()).toBe('MacBook')
})

test('product full info verification',async({homepage,searchresultpage,productdetailspage})=>{
await homepage.dosearch('macbook');
    await searchresultpage.selectproduct('MacBook');
   let map=await productdetailspage.productinfo();
   console.log(map)
   expect.soft(map.get('imagecount')).toBe(5);
   expect.soft(map.get('productname')).toBe('MacBook');
   expect.soft(map.get('Brand')).toBe('Apple');
   expect.soft(map.get('Product Code')).toBe('Product 16');
   expect.soft(map.get('Reward Points')).toBe('600');
   expect.soft(map.get('Availability')).toBe('Out Of Stock');
   expect.soft(map.get('pricevalue')).toBe('$602.00');
   expect.soft(map.get('Ex Tax')).toBe('$500.00');

})