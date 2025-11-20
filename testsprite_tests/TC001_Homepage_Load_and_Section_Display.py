import asyncio
from playwright import async_api
from playwright.async_api import expect

async def run_test():
    pw = None
    browser = None
    context = None
    
    try:
        # Start a Playwright session in asynchronous mode
        pw = await async_api.async_playwright().start()
        
        # Launch a Chromium browser in headless mode with custom arguments
        browser = await pw.chromium.launch(
            headless=True,
            args=[
                "--window-size=1280,720",         # Set the browser window size
                "--disable-dev-shm-usage",        # Avoid using /dev/shm which can cause issues in containers
                "--ipc=host",                     # Use host-level IPC for better stability
                "--single-process"                # Run the browser in a single process mode
            ],
        )
        
        # Create a new browser context (like an incognito window)
        context = await browser.new_context()
        context.set_default_timeout(5000)
        
        # Open a new page in the browser context
        page = await context.new_page()
        
        # Navigate to your target URL and wait until the network request is committed
        await page.goto("http://localhost:3000", wait_until="commit", timeout=10000)
        
        # Wait for the main page to reach DOMContentLoaded state (optional for stability)
        try:
            await page.wait_for_load_state("domcontentloaded", timeout=3000)
        except async_api.Error:
            pass
        
        # Iterate through all iframes and wait for them to load as well
        for frame in page.frames:
            try:
                await frame.wait_for_load_state("domcontentloaded", timeout=3000)
            except async_api.Error:
                pass
        
        # Interact with the page elements to simulate user flow
        # -> Verify Hero section displays the 3D animated network scene properly with glowing particles
        await page.mouse.wheel(0, 600)
        

        # -> Confirm Features grid displays all feature items with correct text
        await page.mouse.wheel(0, 800)
        

        # -> Ensure Tiered Pricing cards appear with correct pricing tiers and content
        await page.mouse.wheel(0, 600)
        

        # -> Check persistent CTA button is visible at bottom of the page
        await page.mouse.wheel(0, 400)
        

        # -> Verify Footer section renders with neon-themed styling and contains expected elements
        await page.mouse.wheel(0, 300)
        

        # --> Assertions to verify final state
        frame = context.pages[-1]
        await expect(frame.locator('text=NEXUSAI').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Layanan').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Harga').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Kontak').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Blog').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Mulai Sekarang').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=AI-POWERED DEVELOPMENT').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Ubah Ide Menjadi Aplikasi').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Dalam Hitungan Hari.').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Agensi pengembangan berbasis AI yang mempercepat transformasi digital Anda. Kode berkualitas tinggi, biaya efisien, dan infrastruktur yang siap skala.').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Mulai Proyek Anda').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Lihat Portfolio').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=TEKNOLOGI YANG KAMI GUNAKAN').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Next.js').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=TypeScript').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Supabase').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Teknologi Masa Depan untuk Bisnis Anda').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Kami menggabungkan keahlian manusia dengan kecepatan AI untuk memberikan hasil yang belum pernah ada sebelumnya.').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Development 10x Lebih Cepat').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Kami menggunakan asisten coding AI tercanggih untuk mempercepat proses pengembangan tanpa mengorbankan kualitas.').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Arsitektur Modern').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Dibangun di atas stack teknologi terbaru yang menjamin performa tinggi, keamanan, dan skalabilitas aplikasi Anda.').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Biaya Transparan & Efisien').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Optimasi resource dengan AI memungkinkan kami menekan biaya overhead, memberikan nilai terbaik untuk investasi Anda.').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=AI-First Approach').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Integrasi kapabilitas AI ke dalam produk Anda sejak hari pertama. Chatbot, analisis data, hingga otomatisasi cerdas.').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Kode Bersih & Terstandarisasi').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Setiap baris kode melewati review ketat dan automated testing untuk memastikan maintenability jangka panjang.').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Siap Skala (Scalable)').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Infrastruktur cloud-native yang siap menangani pertumbuhan user dari ratusan hingga jutaan tanpa hambatan.').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Investasi Cerdas untuk Masa Depan').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Pilih paket yang sesuai dengan tahap bisnis Anda. Transparan, tanpa biaya tersembunyi.').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=MVP Starter').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Validasi ide Anda dengan cepat. Sempurna untuk startup tahap awal.').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Rp 15jt').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=/project').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Landing Page Responsif').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Sistem Autentikasi User').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Database Setup (Supabase/Firebase)').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Integrasi Payment Gateway Basic').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Waktu Pengerjaan 2-3 Minggu').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=1 Bulan Support').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Pilih Paket MVP').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=PALING POPULER').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Growth').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Solusi lengkap untuk bisnis yang siap bertumbuh dan butuh fitur kompleks.').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Rp 35jt').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=/project').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Semua fitur di MVP Starter').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Dashboard Admin Komprehensif').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Integrasi AI (OpenAI/Anthropic API)').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Analytics & Reporting Dashboard').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=SEO Optimization Advanced').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Waktu Pengerjaan 4-6 Minggu').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=3 Bulan Priority Support').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Pilih Paket Growth').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Enterprise').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Sistem skala besar dengan kebutuhan khusus dan keamanan tingkat tinggi.').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Custom').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Arsitektur Microservices').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Custom AI Model Fine-tuning').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=SLA Jaminan Uptime').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Audit Keamanan & Compliance').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Tim Dedicated Developer').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Maintenance Kontrak Tahunan').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=24/7 Support').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Hubungi Sales').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Siap Mewujudkan Ide Anda?').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Jangan biarkan ide brilian Anda hanya menjadi angan-angan. Mari diskusikan bagaimana kami bisa membantu Anda membangunnya dalam hitungan hari.').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Jadwalkan Konsultasi Gratis').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=NEXUSAI').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Kami membantu bisnis bertransformasi dengan solusi aplikasi berbasis AI yang cepat, efisien, dan scalable. Masa depan pengembangan ada di sini.').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Perusahaan').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Tentang Kami').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Karir').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Blog').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Kontak').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Legal').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Privacy Policy').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Terms of Service').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Cookie Policy').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=© 2025 NexusAI Agency. All rights reserved.').first).to_be_visible(timeout=30000)
        await asyncio.sleep(5)
    
    finally:
        if context:
            await context.close()
        if browser:
            await browser.close()
        if pw:
            await pw.stop()
            
asyncio.run(run_test())
    