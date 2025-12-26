const { Builder, By, until, Options } = require('selenium-webdriver');
const assert = require ('assert');
const chrome = require('selenium-webdriver/chrome');

describe('Login Sukses', function() {
    let driver;
    this.timeout(60000);
    beforeEach(async function(){
        //dengan Headless mode, tidak ada browser yang terbuka hanya tampil di terminal, dan untuk argument bisa di tambahkan banyak options.addArguments
        let options = new chrome.Options();
        options.addArguments("--headless");
        //Membuka Chrome
        driver = await new Builder().forBrowser('chrome').setChromeOptions(options).build();        
        //Membuka Website
        await driver.get('https://www.saucedemo.com/');
    });
    afterEach(async function(){
        await driver.quit()
    });

    it('Login dan Sortir Produk A ke Z dengan keluaran produk pertama', async function() {
            //Proses Login
            await driver.findElement(By.id('user-name')).sendKeys('standard_user');
            await driver.findElement(By.id('password')).sendKeys('secret_sauce');
            await driver.findElement(By.id('login-button')).click();
            //Memastikan apakh sudah masuk ke halaman produk (Tunggu sampai list produk muncul)
            await driver.wait(until.elementLocated(By.className('inventory_list')), 60000);
            //Proses Klik Dropdown Sortir dan Pilih "Name (A to Z)"
            // Kita langsung tembak ke option dengan value "az"
            await driver.findElement(By.css('option[value="az"]')).click();
            // 6. Ambil teks dari produk pertama yang muncul setelah disortir
            let produkPertama = await driver.findElement(By.className('inventory_item_name')).getText();
            // 7. Assert (Validasi): cek produk pertama"
            assert.strictEqual(produkPertama, 'Sauce Labs Backpack');
        });
    it('Login dan Sortir Produk A ke Z dengan hasil keluaran BUKAN produk pertama ', async function() {
            //Proses Login
            await driver.findElement(By.id('user-name')).sendKeys('standard_user');
            await driver.findElement(By.id('password')).sendKeys('secret_sauce');
            await driver.findElement(By.id('login-button')).click();
            //Memastikan apakh sudah masuk ke halaman produk (Tunggu sampai list produk muncul)
            await driver.wait(until.elementLocated(By.className('inventory_list')), 60000);
            //Proses Klik Dropdown Sortir dan Pilih "Name (A to Z)"
            // Kita langsung tembak ke option dengan value "az"
            await driver.findElement(By.css('option[value="az"]')).click();
            //Ambil teks dari produk pertama yang muncul setelah disortir
            let produkPertama = await driver.findElement(By.className('inventory_item_name')).getText();
            //Assert (Validasi): Memastikan produk pertama BUKAN produk berinisial S"
            assert.notStrictEqual(produkPertama, 'Test.allTheThings() T-Shirt (Red)');
        });
    });