import {test,expect} from '../src/fixtures/pagefixture'
import { CSVhelper } from '../src/utils/csvhelper';


test.beforeEach(async({loginpage})=>{
await loginpage.launchurl();
await loginpage.loginuser(process.env.USER_NAME!,process.env.USER_PASS!);
})

test('verify search functionality and product result count',async({homepage,searchresultpage})=>{
await homepage.dosearch('macbook')
expect(await searchresultpage.productcount()).toBe(3)
})

let searchdata=CSVhelper.csvdata('src/data/searchresultdata.csv');
for(let dataset of searchdata){
test(`data driven for verifying product result count -${dataset.searchname}`,async({homepage,searchresultpage})=>{
await homepage.dosearch(dataset.searchname);
expect(await searchresultpage.productcount()).toBe(Number(dataset.count))
})
}

test('select the product',async({homepage,searchresultpage})=>{
await homepage.dosearch('macbook');
expect(await searchresultpage.productcount()).toBe(3);
await searchresultpage.selectproduct('MacBook')

})

let productdata=CSVhelper.csvdata('src/data/selectproduct.csv');
for(let dataset of productdata){
    test(`product selection with data from csv ${dataset.productname}`,async({homepage,searchresultpage})=>{
   await homepage.dosearch(dataset.searchname);
   await searchresultpage.selectproduct(dataset.productname)
    })
}


