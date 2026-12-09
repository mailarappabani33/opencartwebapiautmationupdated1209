import {BasePage} from '../pages/BasePages';
import {Locator, Page} from '@playwright/test';

export class HomePage extends BasePage{

    // private locators
    private readonly logoutlink:Locator;
    private readonly Headers: Locator;
    private readonly searchBox: Locator;
    private readonly searchicon: Locator;

    //constructor
    constructor(page:Page){
        super(page);
        this.logoutlink= page.getByRole('link', { name: 'Logout' });
        this.Headers = page.getByRole('heading',{level: 2});
        this.searchBox=page.getByRole('textbox', { name: 'Search' })
        this.searchicon=page.locator('#search button')
    }

    //actions
    async gotHomePageTitle(){
    return await this.page.title();

}

    async islogoutlinkExists(){
        return this.logoutlink.isVisible();
    }

     async getHomeHeaders(){
       return this.Headers.allInnerTexts();
    }

     async doSearch(searchKey: string){
       console.log('Search key is', searchKey);
       await this.searchBox.fill(searchKey)
       await this.searchicon.click()
    }

}