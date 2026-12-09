import {BasePage} from './BasePages';
import {Locator, Page} from '@playwright/test';

export class SearchResultsPage extends BasePage{

    //1. Private locators

    private readonly searchResults: Locator;

    //2.Constructor

    constructor(page: Page){
        super(page);
        this.searchResults=page.locator('div.product-layout')

    }

    //3 Actions

    async getProdyctSearchResultCount(){
        return await this.searchResults.count();
    }

     async SelectProduct(productName: string):Promise<void>{
        console.log('product name:',productName);
       //this is the dynamic locator it means this loactor will change based on the parmater we pass
        await this.page.getByRole('link', { name: productName, exact: true }).first().click()};
}


