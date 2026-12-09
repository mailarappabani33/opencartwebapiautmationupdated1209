import {test, expect} from '@playwright/test';
import { LoginPage } from '../src/pages/LoginPage';
import { HomePage } from '../src/pages/HomePages';

let loginpage: LoginPage;
let homePage: HomePage;


test('test login page test', async({page})=>{
    loginpage=new LoginPage(page);
  await   loginpage.goToLoginPage();
    let pageTitle=await  loginpage.gotLoginPageTitle();
    console.log(pageTitle);
    expect(pageTitle).toBe('Account Login');
    homePage=new HomePage(page);

})

test('test fogotPassword page test', async({page})=>{
    loginpage=new LoginPage(page);
    await loginpage.goToLoginPage();
  expect (await loginpage.isforgettenPassworLink()).toBeTruthy();
  

})




test('verifying the user login in login page test', async({page})=>{
    loginpage=new LoginPage(page);

    await loginpage.goToLoginPage();
  await loginpage.doLogin('mailarappa@test.com', 'test123');
  expect.soft(await homePage.islogoutlinkExists()).toBeTruthy();
  expect.soft(await homePage.gotHomePageTitle()).toBe('My Account');
})