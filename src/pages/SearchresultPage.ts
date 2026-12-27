import { Locator, Page } from "@playwright/test";
import { Basepage } from "./BasePage";

 

export class Searchresultpage extends Basepage{
 
    private readonly allproducts:Locator;


    constructor(page:Page){
        super(page);
    this.allproducts=page.locator('.product-layout h4');
    }

    async productcount():Promise<number>{
        return (await this.allproducts.all()).length
    }

    async selectproduct(product:string){
      await  this.page.getByRole('link', { name: product,exact:true }).first().click()
    }
}