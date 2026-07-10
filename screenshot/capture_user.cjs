const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');

const BASE_URL = 'http://127.0.0.1:8000';
const OUT_DIR  = path.join(__dirname, 'hasil');

if (!fs.existsSync(OUT_DIR)) fs.mkdirSync(OUT_DIR, { recursive: true });

async function ss(page, name) {
    const file = path.join(OUT_DIR, `${name}.png`);
    await page.screenshot({ path: file, fullPage: true });
    console.log(`✅ Screenshot: ${name}.png`);
}

(async () => {
    const browser = await chromium.launch({ headless: false, slowMo: 400 });
    const context = await browser.newContext({ viewport: { width: 1280, height: 800 } });
    const page    = await context.newPage();

    /* ── 1. HALAMAN LOGIN ──────────────────────────── */
    console.log('\n[1] Halaman Login');
    await page.goto(BASE_URL, { waitUntil: 'networkidle' });
    await ss(page, '01_halaman_login');

    /* ── 2. ISI FORM LOGIN ─────────────────────────── */
    console.log('[2] Isi form login');
    await page.fill('input[name="email"]',    'user2@gmail.com');
    await page.fill('input[name="password"]', 'user12345');
    await ss(page, '02_form_login_terisi');

    /* ── 3. KLIK LOGIN ─────────────────────────────── */
    console.log('[3] Klik tombol Login');
    await Promise.all([
        page.waitForNavigation({ waitUntil: 'networkidle' }),
        page.click('button[type="submit"]'),
    ]);

    // tangkap SweetAlert jika muncul
    await page.waitForTimeout(1500);
    await ss(page, '03_setelah_login');

    // tutup SweetAlert jika ada
    const okBtn = page.locator('.swal2-confirm');
    if (await okBtn.isVisible()) {
        await okBtn.click();
        await page.waitForTimeout(800);
    }

    /* ── 4. DASHBOARD USER ─────────────────────────── */
    console.log('[4] Dashboard user');
    await page.waitForLoadState('networkidle');
    await ss(page, '04_dashboard_user');

    // scroll bawah untuk lihat produk
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await page.waitForTimeout(600);
    await ss(page, '05_dashboard_user_scroll');

    /* ── 5. FLASH SALE ─────────────────────────────── */
    console.log('[5] Halaman Flash Sale');
    await page.goto(`${BASE_URL}/user/flash-sale`, { waitUntil: 'networkidle' });
    await ss(page, '06_flash_sale');
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await page.waitForTimeout(600);
    await ss(page, '07_flash_sale_scroll');

    /* ── 6. DETAIL PRODUK ──────────────────────────── */
    console.log('[6] Klik produk pertama → detail');
    await page.goto(`${BASE_URL}/user`, { waitUntil: 'networkidle' });
    await page.evaluate(() => window.scrollTo(0, 600));
    await page.waitForTimeout(500);

    const detailLink = page.locator('a[href*="/user/product/detail/"]').first();
    const detailHref = await detailLink.getAttribute('href');
    await page.goto(detailHref, { waitUntil: 'networkidle' });
    await ss(page, '08_detail_produk');
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await page.waitForTimeout(500);
    await ss(page, '09_detail_produk_scroll');

    /* ── 7. KLIK TOMBOL BELI (SweetAlert confirm) ─── */
    console.log('[7] Klik tombol Beli');
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(400);

    // Screenshot sebelum klik
    await ss(page, '10_sebelum_klik_beli');

    // Klik tombol Beli
    await page.click('a.primary-btn');
    await page.waitForTimeout(1200);

    // Tangkap SweetAlert konfirmasi
    await ss(page, '11_sweetalert_konfirmasi_beli');

    // Klik "Ya, Beli!"
    const confirmBtn = page.locator('.swal2-confirm');
    if (await confirmBtn.isVisible()) {
        await confirmBtn.click();
        await page.waitForTimeout(2000);
        await page.waitForLoadState('networkidle');
        await ss(page, '12_setelah_konfirmasi_beli');

        // tutup SweetAlert hasil
        await page.waitForTimeout(1000);
        const ok2 = page.locator('.swal2-confirm');
        if (await ok2.isVisible()) {
            await ok2.click();
            await page.waitForTimeout(800);
        }
    }

    /* ── 8. HALAMAN HISTORY ────────────────────────── */
    console.log('[8] Halaman History');
    // Cari ID user dari URL atau ambil dari link history di navbar
    const historyLink = page.locator('a[href*="/user/history/"]').first();
    let histHref = null;
    if (await historyLink.count() > 0) {
        histHref = await historyLink.getAttribute('href');
    } else {
        // fallback: coba user id 2
        histHref = `${BASE_URL}/user/history/2`;
    }
    await page.goto(histHref, { waitUntil: 'networkidle' });
    await ss(page, '13_history');
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await page.waitForTimeout(500);
    await ss(page, '14_history_scroll');

    /* ── 9. DETAIL HISTORY ─────────────────────────── */
    console.log('[9] Detail History');
    const detailHistoryLink = page.locator('a[href*="/user/history/detail/"]').first();
    if (await detailHistoryLink.count() > 0) {
        const dh = await detailHistoryLink.getAttribute('href');
        await page.goto(dh, { waitUntil: 'networkidle' });
        await ss(page, '15_detail_history');
    } else {
        console.log('   ⚠ Tidak ada detail history (belum ada riwayat)');
    }

    /* ── 10. LOGOUT ─────────────────────────────────── */
    console.log('[10] Logout');
    await page.goto(`${BASE_URL}/user`, { waitUntil: 'networkidle' });
    await page.waitForTimeout(500);

    // Cari link logout di navbar
    const logoutLink = page.locator('a[href*="user-logout"]').first();
    if (await logoutLink.count() > 0) {
        await ss(page, '16_sebelum_logout');
        await logoutLink.click();
        await page.waitForLoadState('networkidle');
        await page.waitForTimeout(1200);
        await ss(page, '17_setelah_logout');

        // tutup SweetAlert jika ada
        const ok3 = page.locator('.swal2-confirm');
        if (await ok3.isVisible()) {
            await ok3.click();
            await page.waitForTimeout(800);
            await ss(page, '18_kembali_ke_login');
        }
    } else {
        await ss(page, '16_navbar_logout');
        console.log('   ⚠ Link logout tidak ditemukan di halaman ini');
    }

    await browser.close();
    console.log(`\n🎉 Selesai! Semua screenshot ada di: ${OUT_DIR}`);
    console.log(`   Total file: ${fs.readdirSync(OUT_DIR).filter(f => f.endsWith('.png')).length} screenshot`);
})();
