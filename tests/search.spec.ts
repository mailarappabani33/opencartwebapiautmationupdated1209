import {test, expect} from '../src/pages/fixtures/pageFixtures'
import { CsvHelper } from '../src/pages/fixtures/utils/CsvHelper';


test.beforeEach(async({loginPage, page})=>{
    loginPage.goToLoginPage();
    loginPage.doLogin(process.env.USERNAME1, process.env.PASSWORD);
     await page.waitForURL('https://naveenautomationlabs.com/opencart/index.php?route=account/account');
  

})

let productData = CsvHelper.readCsv('src/data/product.csv');
for (let row of productData){


test (`to verify the search results count - ${row.searchKey} - ${row.productName}`, async({homePage, SearchResultsPage})=>{
    await homePage.doSearch(row.searchKey);
    let actualresultcount = await SearchResultsPage.getProdyctSearchResultCount();
    console.log('search result count is', actualresultcount);
    expect (actualresultcount).toBe(Number(row.resultCount));
})}


test ('to verify user is able to land on the product page', async({homePage, SearchResultsPage, page})=>{
    await homePage.doSearch('macbook');
    await SearchResultsPage.SelectProduct('MacBook Pro');
    expect (await page.title()).toBe('MacBook Pro')
})

test('App logo exists on Login Page', async ({ basePage }) => {
    expect(await basePage.isLogoisVisble()).toBeTruthy();
});

test('Search Box exists on Login Page', async ({ basePage}) => {
    expect(await basePage.issearchBoxisVisble()).toBeTruthy();
});

test('Cart exists on Login Page', async ({ basePage }) => {
    expect(await basePage.iscartButtonVisble()).toBeTruthy();
});

test('Footers exists on Login Page', async ({ basePage}) => {
    expect(await basePage.isPagefooterVisble()).toBe(16);
});