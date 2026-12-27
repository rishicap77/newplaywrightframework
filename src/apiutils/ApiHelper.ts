import { APIRequestContext } from "@playwright/test";


export class Apihelper{
    private readonly baseURL:string;
    private readonly request:APIRequestContext;

    constructor(baseURL:string,request:APIRequestContext){
        this.baseURL=baseURL;
        this.request=request;
    }

    //getmethod
    async get(endpoint:string,userheaders?:Record<string,string>){
        let response=await this.request.get(`${this.baseURL}${endpoint}`,{
            headers:userheaders
        })
        return {
            status: response.status(),
            body: await response.json()
        }
    }

    //post method
    async post(endpoint:string,userdata:object,userheaders:Record<string,string>){
        let response=await this.request.post(`${this.baseURL}${endpoint}`,{
            headers:userheaders,
            data:userdata
        })
        return {
            status:response.status(),
            body:await response.json()
        }
    }

     //update method
    async put(endpoint:string,userdata:object,userheaders:Record<string,string>){
        let response=await this.request.put(`${this.baseURL}${endpoint}`,{
            headers:userheaders,
            data:userdata
        })
        return {
            status:response.status(),
            body:await response.json()
        }
    }

     //update method
    async patch(endpoint:string,userdata:object,userheaders:Record<string,string>){
        let response=await this.request.patch(`${this.baseURL}${endpoint}`,{
            headers:userheaders,
            data:userdata
        })
        return {
            status:response.status(),
            body:await response.json()
        }
    }
//delete
    async del(endpoint:string,userheaders:Record<string,string>){
        let response=await this.request.delete(`${this.baseURL}${endpoint}`,{
            headers:userheaders
        })
        return {
            status:response.status(),
            
        }
    }
}