import { Locator, Page } from "@playwright/test";



export class BasePage{
    protected readonly page:Page;
    //logo, searchBox,searchIcon, footerLinks, currency cartButton,
    protected readonly logo: Locator;
    protected readonly searchBox: Locator;
    protected readonly searchIcon;
    protected readonly footerLinks;
    protected readonly currency;
    protected readonly cartButton;

    

     constructor(page: Page) {
        this.page = page;
        this.logo= page.getByRole('img', { name: 'naveenopencart' });
        this.searchBox=page.getByRole('textbox', { name: 'Search' });
        this.searchIcon=page.locator('div#search button');
        this.footerLinks=page.locator('footer a');
        this.currency=page.locator('#form-currency');
        this.cartButton=page.locator('div#cart button');
    }

    //Action
    async isLogoisVisble():Promise<boolean>{
        return await this.logo.isVisible();
    }

      async issearchBoxisVisble():Promise<boolean>{
        return await this.searchBox.isVisible();
    }
    async iscurrencyVisble():Promise<boolean>{
        return await this.currency.isVisible();
    }
     async issearchIconsVisble():Promise<boolean>{
        return await this.searchBox.isVisible();
    }
    async iscartButtonVisble(): Promise<boolean>{
        return await this.cartButton.isVisible();
    }
    async isPagefooterVisble(): Promise<number>{
        return await this.footerLinks.count();
    }
     async getPageFooters(): Promise<string[]>{
        return await this.footerLinks.allInnerTexts();
    }



    //generic methods
    async getPageTitle(): Promise<string>{
        return await this.page.title();
    }

    getPageURL(): string{
        return this.page.url()};

        async waitforPageload() {
        await this.page.waitForLoadState('load');

    }

       async takeScreenshot() {
        return this.page.screenshot({
            fullPage: true,
            path:`reports/screenshot/${name}.png`,

        })

    }

}