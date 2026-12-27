import { Locator, Page } from "@playwright/test";
import { Basepage } from "./BasePage";


export class Homepage extends Basepage{

    private readonly myaccount:Locator;
    private readonly logoutlink:Locator;
    private readonly homeheaders:Locator;
    
    constructor(page:Page){
        super(page);
      this.myaccount=page.getByRole('heading',{name:'My Account',level:2});
      this.logoutlink=page.getByRole('link',{name:'Logout'});
      this.homeheaders=page.getByRole('heading',{level:2});
      
    }

     async homepagetitle():Promise<string>{
        return await this.page.title();
     }


    async myaccountexist():Promise<boolean>{
        return await this.myaccount.isVisible();
    }

    async logoutlinkexist():Promise<boolean>{
        return await this.logoutlink.isVisible()
    }

    async homeheaderstext():Promise<string[]>{
        return await this.homeheaders.allInnerTexts();
    }

    async dosearch(searchname:string){
      await this.searchbox.fill(searchname);
      await this.searchicon.click()
    }
}