import test, { expect } from "@playwright/test";
import { Homepage } from "../src/pages/HomePage";
import { Loginpage } from "../src/pages/LoginPage"

let loginpage:Loginpage;
let homepage:Homepage;

test.beforeEach(async({page})=>{
    loginpage=new Loginpage(page);
    await loginpage.launchurl();
    await loginpage.loginuser('knife2@use.com','knife@123');
    homepage=new Homepage(page);
})

test('@smoke homepage title verfication',async()=>{
   let title=await  homepage.homepagetitle();
   expect(title).toBe('My Account');
})

test('@smoke logout link verification',async()=>{
   expect(await homepage.logoutlinkexist()).toBeTruthy();
})

test('@smoke homepage headers verfication',async()=>{
   let headers=await homepage.homeheaderstext();
   expect(headers).toHaveLength(4);
   expect(headers).toEqual([
    'My Account',
    'My Orders',
    'My Affiliate Account',
    'Newsletter'
   ])
})