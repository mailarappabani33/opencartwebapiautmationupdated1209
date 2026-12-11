import {test, expect} from '../src/pages/fixtures/pageFixtures'
import { env } from 'node:process';
import { CsvHelper } from '../src/pages/fixtures/utils/CsvHelper';


test.beforeEach(async({loginPage})=>{
    await loginPage.goToLoginPage();

})

test('test login page test', async({loginPage})=>{
    
    let pageTitle=await  loginPage.getPageTitle();
    console.log(pageTitle);
    expect(pageTitle).toBe('Account Login');
    
    

})

test('test fogotPassword page test', async({loginPage})=>{
  expect (await loginPage.isforgettenPassworLink()).toBeTruthy();
  

})

let testData = CsvHelper.readCsv('src/data/logindata.csv');

for (let row of testData) {

    test(`login to app with invalid credentials - ${row.username1} - ${row.password}`, async ({ loginPage }) => {

        await loginPage.doLogin(row.username1, row.password);

        expect (await loginPage.loginErrormessageDisplayed()).toBeTruthy

       

    });

}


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