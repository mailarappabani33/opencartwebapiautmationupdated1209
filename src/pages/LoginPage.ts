import {BasePage} from '../pages/BasePages';
import {Locator, Page} from '@playwright/test';

export class LoginPage extends BasePage{

    //1. Private locators

    private readonly emailId: Locator;
    private readonly password: Locator;
    private readonly loginBtn: Locator;
    private readonly ForgottenPassword: Locator;
     private readonly loginErrorMessage: Locator;



    //2.constructor: init the provate locators
    constructor(page:Page){
        super(page);
        this.emailId=page.getByRole('textbox', { name: 'E-Mail Address' });
        this.password=page.getByLabel('Password');
        this.loginBtn=page.getByRole('button', { name: 'Login' });
        this.ForgottenPassword=page.getByRole('link', { name: 'Forgotten Password' }).first();
        this.loginErrorMessage=page.locator('.alert.alert-danger.alert-dismissible')
    }

    async goToLoginPage(){
        await this.page.goto('opencart/index.php?route=account/login')
        

}

async gotLoginPageTitle(){
    return await this.page.title();

}
async isforgettenPassworLink(){
    return await this.ForgottenPassword.isVisible();
    
}

async doLogin(USERNAME1: string, password: string){
console.log(`user cres: ${USERNAME1} - ${password}`);
await this.emailId.fill(USERNAME1);
await this.password.fill(password);
await this.loginBtn.click();
}
async loginErrormessageDisplayed(){
    return this.loginErrorMessage.isVisible();
}
}