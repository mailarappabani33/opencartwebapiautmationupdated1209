import { BasePage } from "../BasePages"
import { HomePage } from "../HomePages";
import { LoginPage } from "../LoginPage";
import {test as baseTest} from '@playwright/test';
import { SearchResultsPage } from "../SearchResultsPage";





type pagefixtures={
    basePage: BasePage,
    loginPage: LoginPage,
    homePage: HomePage,
   SearchResultsPage : SearchResultsPage,
};

export let test= baseTest.extend<pagefixtures>({
    basePage: async({page}, use)=>{
        let basePage= new BasePage(page);
        await use(basePage);
    },

    loginPage: async({page}, use)=>{
        let loginPage= new LoginPage(page);
        await use(loginPage);
    },

    homePage: async({page}, use)=>{
        let homePage= new HomePage(page);
        await use(homePage);
    },

    SearchResultsPage: async({page}, use)=>{
        let searchResultsPage= new SearchResultsPage(page);
        await use(searchResultsPage);
    }

})

export {expect} from '@playwright/test'