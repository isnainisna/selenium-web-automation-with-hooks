const { Builder, By, until, Options } = require('selenium-webdriver');
const assert = require ('assert');
const chrome = require('selenium-webdriver/chrome');

describe('Login Sukses --headless mode', function() {
    let driver;
    this.timeout(60000);
    beforeEach(async function (){
    //dengan Headless mode, tidak ada browser yang terbuka hanya tampil di terminal, dan untuk argument bisa di tambahkan banyak options.addArguments
    let options = new chrome.Options();
    options.addArguments("--headless");
    //Membuka browser dengan option Chrome
    driver = await new Builder().forBrowser('chrome').setChromeOptions(options).build();
    await driver.get('https://www.saucedemo.com/');
    });
    afterEach(async function (){
        await driver.quit();
    });
    it('Login dengan password dan username valid', async function(){
        //Input Login
        let inputUsername = await driver.findElement(By.xpath('//*[@id="user-name"]'))
        let inputPassword = await driver.findElement(By.css('[data-test="password"]'))
        let buttonLogin = await driver.findElement(By.className("submit-button"))
        //Actions Username, password, dan button login
        await inputUsername.sendKeys('standard_user')
        await inputPassword.sendKeys('secret_sauce')
        await buttonLogin.click()
        //Assertion & Validation apakah benar masuk kedalam inventory_list
         await driver.wait(until.elementLocated(By.className('inventory_list')),10000);
         //mengecek apakah benar titlenya Swag Labs
         const title = await driver.getTitle();
         assert.strictEqual(title, 'Swag Labs');
    });
    it('Login dengan password dan username invalid', async function(){
        //Input Login
        let inputUsername = await driver.findElement(By.xpath('//*[@id="user-name"]'))
        let inputPassword = await driver.findElement(By.css('[data-test="password"]'))
        let buttonLogin = await driver.findElement(By.className("submit-button"))
        //Actions Username, password, dan button login
        await inputUsername.sendKeys('standard_userss')
        await inputPassword.sendKeys('secret_saucess')
        await buttonLogin.click()
        //Assertion & Validation dengan warning error
        let errorContainer = await driver.findElement(By.css('[data-test="error"]'));
        let errorMessage = await errorContainer.getText();
         //mengecek apakah benar titlenya Swag Labs
         assert.strictEqual(errorMessage,'Epic sadface: Username and password do not match any user in this service')
    })
    });