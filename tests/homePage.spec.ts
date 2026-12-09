import {test, expect} from '@playwright/test'
import {BasePage} from '../src/pages/BasePages';
import { LoginPage } from '../src/pages/LoginPage';
import { HomePage } from '../src/pages/HomePages';

let loginPage: LoginPage;
let homePage: HomePage;

test.beforeEach(async({page})=>{
    loginPage=new LoginPage(page);
    loginPage.goToLoginPage();
    loginPage.doLogin('isabella.martin168@test.com','test123');
     await page.waitForURL('https://naveenautomationlabs.com/opencart/index.php?route=account/account');
    homePage=new HomePage(page);

})

test('home page title test', async()=>{
   let PageTitle= await homePage.getHomeHeaders();
   console.log('home page title is ', PageTitle);
   expect.soft(PageTitle).toEqual([
        'My Account',
        'My Orders',
        'My Affiliate Account',
        'Newsletter'
    ])
   
})
test('home1 page title test', async()=>{
   let PageTitle= await homePage.getHomeHeaders();
   console.log('home page title is ', PageTitle);
   expect.soft(PageTitle).toEqual([
        'My Account',
        'My Orders',
        'My Affiliate Account',
        'Newsletter'
    ])
})

test('islogoutlinkExists test', async()=>{
   expect (await homePage.islogoutlinkExists()). toBeTruthy();

})

test('Homepage header test', async()=>{
   let allHeaders=await homePage.getHomeHeaders();
   console.log('Home page headers are',allHeaders);
   expect.soft(allHeaders).toHaveLength(4);
    expect.soft(allHeaders).toEqual([
        'My Account',
        'My Orders',
        'My Affiliate Account',
        'Newsletter'
    ])

})





