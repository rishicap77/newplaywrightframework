import {test,expect} from '../src/fixtures/pagefixture'
import { CSVhelper } from '../src/utils/csvhelper';
import { Excelhelper } from '../src/utils/excelhelper';
import { JSONhelper } from '../src/utils/jsonhelper';

test.beforeEach(async({loginpage})=>{
await loginpage.launchurl();
})

test('@smoke verify page title',async({loginpage})=>{
 let title= await loginpage.getpagetitle();
 expect(title).toBe('Account Login')
})

test('@smoke verify forgottenpassword link exists',async({loginpage})=>{
 let status= await loginpage.forgotpasswordexist();
 expect(status).toBeTruthy()
})

test('@smoke login with valid credentials',async({loginpage,homepage})=>{
  await loginpage.loginuser(process.env.USER_NAME!,process.env.USER_PASS!)
let status=await homepage.myaccountexist();
expect(status).toBeTruthy();
})


test('@smoke fixtures using data driven login with invalid credentials',async({loginpage,testdatacsv})=>{
  for(let data of testdatacsv){
    await loginpage.loginuser(data.username,data.password);
  expect(await loginpage.loginerrorexiist()).toBeTruthy()
  }
})

let testdatalogin=CSVhelper.csvdata('src/data/Logindata.csv');

for(let dataset of testdatalogin){
  test(`without fixtures data driven login -${dataset.username}-${dataset.password}`,async({loginpage})=>{
  await loginpage.loginuser(dataset.username,dataset.password);
  expect(await loginpage.loginerrorexiist()).toBeTruthy()
  })
}

let exceldata=Excelhelper.readdata('src/data/logincredentials.xlsx','data1');

for(let dataset of exceldata){
  test(`excel  data login test -${dataset.username}`,async({loginpage})=>{
   await loginpage.loginuser(dataset.username,dataset.password);
   expect(await loginpage.loginerrorexiist()).toBeTruthy()
  })
}

let jsondata=JSONhelper.readjsondata('src/data/loginvalues.json');

for(let dataset of jsondata){
  test(`json with data login test -${dataset.username}`,async({loginpage})=>{
   await loginpage.loginuser(dataset.username,dataset.password);
   expect(await loginpage.loginerrorexiist()).toBeTruthy()
  })
}