import { Locator, Page } from "@playwright/test";
import { Basepage } from "./BasePage";

export class Loginpage extends Basepage{
    //declaring locators
  private readonly userfield:Locator;
  private readonly passfield:Locator;
  private readonly loginbtn:Locator;
  private readonly forgotpasslink:Locator;
  private readonly loginerrormsg:Locator;
 

  //initalizing locators
  constructor(page:Page){
    super(page)
  this.userfield=page.getByRole('textbox',{name:'E-Mail Address'});
  this.passfield=page.getByRole('textbox',{name:'Password'});
  this.loginbtn=page.getByRole('button',{name:'Login'});
  this.forgotpasslink=page.getByRole('link',{name:'Forgotten Password'}).first();
  this.loginerrormsg=page.locator('.alert.alert-danger.alert-dismissible');
  }

  //Action methods
   async launchurl():Promise<void>{
   await this.page.goto('opencart/index.php?route=account/login')
   }

   

   async forgotpasswordexist():Promise<boolean>{
    return await this.forgotpasslink.isVisible()
   }

   async loginuser(username:string,password:string){
    await this.customfill(this.userfield,username);
    await this.customfill(this.passfield,password);
   await this.customclick(this.loginbtn);
   }

    async loginerrorexiist():Promise<boolean>{
    return await this.loginerrormsg.isVisible()
   }
}