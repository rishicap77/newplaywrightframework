

import {test as mytest} from '@playwright/test'
import { Homepage } from '../pages/HomePage'
import { Loginpage } from '../pages/LoginPage'
import { CSVhelper } from '../utils/csvhelper'
import { Searchresultpage } from '../pages/SearchresultPage'
import { Productdetailspage } from '../pages/ProductdetailsPage'

type pagefixtures={
    loginpage:Loginpage,
    homepage:Homepage,
    searchresultpage:Searchresultpage,
    productdetailspage:Productdetailspage,
    testdatacsv:Record<string,string>[]
}

export let test=mytest.extend<pagefixtures>({
    loginpage:async({page},use)=>{
        let loginpage=new Loginpage(page);
       await use(loginpage)
    },
    homepage:async({page},use)=>{
        let homepage=new Homepage(page);
       await use(homepage)
    },
    searchresultpage:async({page},use)=>{
      let searchresultpage=new Searchresultpage(page);
      await use(searchresultpage)
    },
    productdetailspage:async({page},use)=>{
     let productdetailspage=new Productdetailspage(page);
     await use(productdetailspage)
    },    
    testdatacsv:async({},use)=>{
        let testdatacsv=CSVhelper.csvdata('src/data/Logindata.csv');
        await use(testdatacsv);
    }
})

export {expect} from '@playwright/test'