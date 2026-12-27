import {test as basetest} from '@playwright/test'
import { Apihelper } from '../apiutils/ApiHelper'

type apifixtures={
    apihelper:Apihelper
}

export let test=basetest.extend<apifixtures>({
    apihelper:async({request},use)=>{
        let apihelper=new Apihelper(process.env.API_URL!,request);
        await use(apihelper);
    }
})

export {expect} from '@playwright/test'