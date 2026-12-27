import { Locator, Page } from "@playwright/test";
import { Basepage } from "./BasePage";

export class Productdetailspage extends Basepage{

    private readonly productimagecount:Locator;
    private readonly productname:Locator;
    private readonly metadata:Locator;
    private readonly pricedata:Locator;
    private map:Map<string,string | number>;
    private readonly quantitybox:Locator;
    private readonly addtocartbutton:Locator;
    private readonly shoppingcartbutton:Locator;
    private readonly viewcartbutton:Locator;
    constructor(page:Page){
    super(page);
    this.productimagecount=page.locator('div#content .thumbnails img');
    this.productname=page.getByRole('heading',{level:1});
    this.metadata=page.locator('div#content .list-unstyled:nth-of-type(1) li');
    this.pricedata=page.locator('div#content .list-unstyled:nth-of-type(2) li');
    this.map=new Map<string,string | number>();
    this.quantitybox=page.getByRole('textbox',{name:'Qty'});
    this.addtocartbutton=page.getByRole('button',{name:'Add to Cart'});
    this.shoppingcartbutton=page.locator('div#cart');
    this.viewcartbutton=page.getByRole('link',{name:'View Cart'})
    }

    async getproductimagescount():Promise<number>{
        await this.productimagecount.first().waitFor({state:'visible'})
        return this.productimagecount.count()
    }

    async getproductname():Promise<string>{
       return await this.productname.innerText();
    }

    async getmetadata(){
        let metainfo=await this.metadata.allInnerTexts();
        for(let info of metainfo){
           let metakey= info.split(':')[0].trim();
           let metavalue=info.split(':')[1].trim();
           this.map.set(metakey,metavalue)
        }
    }

    async getpricedata(){
       let priceinfo= await this.pricedata.allInnerTexts();
       let price=priceinfo[0].trim();
       let taxkey=priceinfo[1].split(':')[0].trim();
       let taxvalue=priceinfo[1].split(':')[1].trim();
       this.map.set('pricevalue',price);
       this.map.set(taxkey,taxvalue);
    }

    async productinfo():Promise<Map<string,string|number>>{
        this.map.set('imagecount',await this.getproductimagescount());
        this.map.set('productname',await this.getproductname());
       await  this.getmetadata();
       await this.getpricedata();
       return this.map;
    }

    async setQuantity(size:Number){
      await this.quantitybox.clear();
      await this.quantitybox.fill(String(size))
    }

    async clickaddtocart(){
        await this.addtocartbutton.click()
    }

    async clickshoppingcart(){
        await this.shoppingcartbutton.click()
    }

    async clickviewcart(){
        await this.viewcartbutton.click()
    }
}