import { Locator, Page } from "@playwright/test";



export class Basepage{
     protected readonly page:Page;
     private readonly currency:Locator;
     readonly searchbox:Locator;
     readonly searchicon:Locator;
     private readonly logo:Locator;
     private readonly footerlinks:Locator;
     constructor(page:Page){
        this.page=page;
        this.currency=page.getByText('Currency', { exact: true });
         this.searchbox=page.getByRole('textbox',{name:'Search'});
      this.searchicon=page.locator('.input-group-btn');
      this.logo=page.getByAltText('naveenopencart');
      this.footerlinks=page.locator('.col-sm-3 ul.list-unstyled li');
     }

     //common methods
   async customfill(locator:Locator,value:any){
    await locator.fill(value)
   }

   async customclick(locator:Locator){
   await locator.click()
   }

   //common locators methods
   async currencyexist():Promise<boolean>{
     return await this.currency.isVisible();
   }

   async searchboxexist():Promise<boolean>{
      return this.searchbox.isVisible()
   }

   async logoexist():Promise<boolean>{
      return await this.logo.isVisible()
   }

   async getfootercount():Promise<number>{
      return await this.footerlinks.count()
   }

   //page level generic methods
   async getpagetitle():Promise<string>{
    return  await this.page.title();
   }

   geturl():string{
      return  this.page.url()
   }

   async getscreenshot(filename:string){
     return await this.page.screenshot({fullPage:true,path:`./reports/screenshot/${filename}.png`})
   }


}