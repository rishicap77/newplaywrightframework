import {test,expect} from '../src/fixtures/pagefixture'

test.beforeEach(async({loginpage})=>{
await loginpage.launchurl();
await loginpage.loginuser(process.env.USER_NAME!,process.env.USER_PASS!);
})


test('verify product is added to the cart',async({homepage,searchresultpage,productdetailspage,page})=>{
await homepage.dosearch('Macbook');
await searchresultpage.selectproduct('MacBook Air');
let productname=await productdetailspage.getproductname();
console.log(productname);
await productdetailspage.setQuantity(3);
await productdetailspage.clickaddtocart();
await productdetailspage.clickshoppingcart();
await productdetailspage.clickviewcart()
await page.pause()
})
