import {test, expect} from '../src/pages/fixtures/pageFixtures'


test.beforeEach(async({loginPage, page})=>{
    await loginPage.goToLoginPage();
    await loginPage.doLogin(process.env.USERNAME1, process.env.PASSWORD);
     await page.waitForURL('https://naveenautomationlabs.com/opencart/index.php?route=account/account');
  

})

test('home page title test', async({homePage})=>{
   let PageTitle= await homePage.getHomeHeaders();
   console.log('home page title is ', PageTitle);
   expect.soft(PageTitle).toEqual([
        'My Account',
        'My Orders',
        'My Affiliate Account',
        'Newsletter'
    ])
   
})
test('home1 page title test', async({homePage})=>{
   let PageTitle= await homePage.getHomeHeaders();
   console.log('home page title is ', PageTitle);
   expect.soft(PageTitle).toEqual([
        'My Account',
        'My Orders',
        'My Affiliate Account',
        'Newsletter'
    ])
})

test('islogoutlinkExists test', async({homePage})=>{
   expect (await homePage.islogoutlinkExists()). toBeTruthy();

})

test('Homepage header test', async({homePage})=>{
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





