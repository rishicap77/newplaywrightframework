import test, { expect } from "@playwright/test";
import { Loginpage } from "../src/pages/LoginPage";
import { Homepage } from "../src/pages/HomePage";
import { JSONhelper } from "../src/utils/jsonhelper";

let loginpage:Loginpage;
let homepage:Homepage;

test.beforeEach(async({page})=>{
 loginpage=new Loginpage(page);
  homepage=new Homepage(page);
  await loginpage.launchurl();
})


test('verify page title',async()=>{
 let title= await loginpage.getpagetitle();
 expect(title).toBe('Account Login')
})

test('verify forgottenpassword link exists',async()=>{
 let status= await loginpage.forgotpasswordexist();
 expect(status).toBeTruthy()
})

test('login with valid credentials',async()=>{
  await loginpage.loginuser('knife2@use.com','knife@123')
let status=await homepage.myaccountexist();
expect(status).toBeTruthy();
})

