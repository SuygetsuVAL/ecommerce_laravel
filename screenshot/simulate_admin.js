import { chromium } from 'playwright';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

(async () => {
    // Create screenshot folder if it doesn't exist
    const screenshotDir = path.join(__dirname);
    if (!fs.existsSync(screenshotDir)) {
        fs.mkdirSync(screenshotDir, { recursive: true });
    }

    console.log('Launching browser...');
    const browser = await chromium.launch({ headless: true });
    const context = await browser.newContext({
        viewport: { width: 1280, height: 800 }
    });
    const page = await context.newPage();

    try {
        console.log('Navigating to homepage/login...');
        await page.goto('http://127.0.0.1:8000/');
        await page.waitForLoadState('networkidle');

        // Fill login
        console.log('Filling login form...');
        await page.fill('#email', 'admin@gmail.com');
        await page.fill('#password', 'admin123');
        await page.screenshot({ path: path.join(screenshotDir, '01_login_filled.png'), fullPage: true });
        console.log('Saved: 01_login_filled.png');

        // Submit login
        console.log('Submitting login...');
        await Promise.all([
            page.waitForNavigation({ waitUntil: 'networkidle' }),
            page.click('button[type="submit"]')
        ]);

        // Admin Dashboard
        console.log('On Admin Dashboard...');
        await page.screenshot({ path: path.join(screenshotDir, '02_admin_dashboard.png'), fullPage: true });
        console.log('Saved: 02_admin_dashboard.png');

        // --- DISTRIBUTOR SECTION FIRST ---
        console.log('Navigating to Distributors list...');
        await page.goto('http://127.0.0.1:8000/distributor');
        await page.waitForLoadState('networkidle');
        await page.screenshot({ path: path.join(screenshotDir, '03_distributors_list.png'), fullPage: true });
        console.log('Saved: 03_distributors_list.png');

        console.log('Navigating to Create Distributor page...');
        await page.goto('http://127.0.0.1:8000/distributor/create');
        await page.waitForLoadState('networkidle');

        console.log('Filling Create Distributor form...');
        await page.fill('#nama_distributor', 'Distributor Baru Admin');
        await page.fill('#email', 'distributorbaru@gmail.com');
        await page.fill('#kota', 'Bandung');
        await page.fill('#provinsi', 'Jawa Barat');
        await page.fill('#kontak', '08123456789');
        await page.screenshot({ path: path.join(screenshotDir, '04_distributor_create_filled.png'), fullPage: true });
        console.log('Saved: 04_distributor_create_filled.png');

        console.log('Submitting Create Distributor form...');
        await Promise.all([
            page.waitForNavigation({ waitUntil: 'networkidle' }),
            page.click('button[type="submit"]')
        ]);

        console.log('On Distributors list after create...');
        await page.screenshot({ path: path.join(screenshotDir, '05_distributors_list_after_create.png'), fullPage: true });
        console.log('Saved: 05_distributors_list_after_create.png');

        // --- PRODUCT SECTION NEXT ---
        console.log('Navigating to Products list...');
        await page.goto('http://127.0.0.1:8000/product');
        await page.waitForLoadState('networkidle');
        await page.screenshot({ path: path.join(screenshotDir, '06_products_list.png'), fullPage: true });
        console.log('Saved: 06_products_list.png');

        console.log('Navigating to Create Product page...');
        await page.goto('http://127.0.0.1:8000/product/create');
        await page.waitForLoadState('networkidle');

        console.log('Filling Create Product form...');
        // We select the distributor we just created
        const select = await page.$('select[name="id_distributor"]');
        if (select) {
            await page.selectOption('select[name="id_distributor"]', { index: 0 });
        }
        await page.fill('#name', 'Produk Baru Admin');
        await page.fill('#price', '100');
        await page.fill('#category', 'Elektronik');
        await page.fill('#description', 'Deskripsi Produk Baru Admin');
        
        const uploadPath = path.resolve(__dirname, '../test_upload.jpg');
        if (fs.existsSync(uploadPath)) {
            await page.setInputFiles('input[type="file"]', uploadPath);
        } else {
            console.warn('test_upload.jpg not found, skipping file upload input');
        }

        await page.screenshot({ path: path.join(screenshotDir, '07_product_create_filled.png'), fullPage: true });
        console.log('Saved: 07_product_create_filled.png');

        console.log('Submitting Create Product form...');
        await Promise.all([
            page.waitForNavigation({ waitUntil: 'networkidle' }),
            page.click('button[type="submit"]')
        ]);

        console.log('On Products list after create...');
        await page.screenshot({ path: path.join(screenshotDir, '08_products_list_after_create.png'), fullPage: true });
        console.log('Saved: 08_products_list_after_create.png');

        // --- EDIT PRODUCT ---
        console.log('Searching for the created product edit button...');
        const editLink = await page.locator('a[href*="/product/edit/"]').last();
        if (await editLink.count() > 0) {
            console.log('Navigating to Edit Product page...');
            await Promise.all([
                page.waitForNavigation({ waitUntil: 'networkidle' }),
                editLink.click()
            ]);

            console.log('Filling Edit Product form...');
            await page.fill('#name', 'Produk Baru Admin Edited');
            await page.screenshot({ path: path.join(screenshotDir, '09_product_edit_filled.png'), fullPage: true });
            console.log('Saved: 09_product_edit_filled.png');

            console.log('Submitting Edit Product form...');
            await Promise.all([
                page.waitForNavigation({ waitUntil: 'networkidle' }),
                page.click('button[type="submit"]')
            ]);
        }

        // --- EDIT DISTRIBUTOR ---
        console.log('Navigating to Distributors list to edit...');
        await page.goto('http://127.0.0.1:8000/distributor');
        await page.waitForLoadState('networkidle');
        
        console.log('Searching for the created distributor edit button...');
        const distEditLink = await page.locator('a[href*="/distributor/edit/"]').last();
        if (await distEditLink.count() > 0) {
            console.log('Navigating to Edit Distributor page...');
            await Promise.all([
                page.waitForNavigation({ waitUntil: 'networkidle' }),
                distEditLink.click()
            ]);

            console.log('Filling Edit Distributor form...');
            await page.fill('#kota', 'Cimahi');
            await page.screenshot({ path: path.join(screenshotDir, '10_distributor_edit_filled.png'), fullPage: true });
            console.log('Saved: 10_distributor_edit_filled.png');

            console.log('Submitting Edit Distributor form...');
            await Promise.all([
                page.waitForNavigation({ waitUntil: 'networkidle' }),
                page.click('button[type="submit"]')
            ]);
        }

        // --- HISTORY ---
        console.log('Navigating to History list...');
        await page.goto('http://127.0.0.1:8000/history');
        await page.waitForLoadState('networkidle');
        await page.screenshot({ path: path.join(screenshotDir, '11_history_list.png'), fullPage: true });
        console.log('Saved: 11_history_list.png');

        // --- FLASH SALE ---
        console.log('Navigating to Flash Sale page...');
        await page.goto('http://127.0.0.1:8000/admin/flash-sale');
        await page.waitForLoadState('networkidle');
        await page.screenshot({ path: path.join(screenshotDir, '12_flash_sale.png'), fullPage: true });
        console.log('Saved: 12_flash_sale.png');

    } catch (error) {
        console.error('Error during execution:', error);
        await page.screenshot({ path: path.join(screenshotDir, 'error_debug.png'), fullPage: true });
        console.log('Saved error debug screenshot: error_debug.png');
        console.log('Current URL was:', page.url());
    } finally {
        console.log('Closing browser...');
        await browser.close();
        console.log('Simulation complete!');
    }
})();
