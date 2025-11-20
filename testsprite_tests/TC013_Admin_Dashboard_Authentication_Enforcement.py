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
        # -> Attempt access to admin dashboard URL without authentication
        await page.goto('http://localhost:3000/admin', timeout=10000)
        await asyncio.sleep(3)
        

        # -> Log in with valid credentials
        frame = context.pages[-1]
        # Input the username raf@raf.com
        elem = frame.locator('xpath=html/body/main/div[2]/div[2]/form/div/input').nth(0)
        await page.wait_for_timeout(3000); await elem.fill('raf@raf.com')
        

        frame = context.pages[-1]
        # Input the password Admin123
        elem = frame.locator('xpath=html/body/main/div[2]/div[2]/form/div[2]/input').nth(0)
        await page.wait_for_timeout(3000); await elem.fill('Admin123')
        

        frame = context.pages[-1]
        # Click the login button to submit credentials
        elem = frame.locator('xpath=html/body/main/div[2]/div[2]/form/button').nth(0)
        await page.wait_for_timeout(3000); await elem.click(timeout=5000)
        

        # --> Assertions to verify final state
        frame = context.pages[-1]
        await expect(frame.locator('text=ADMIN PANEL').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Blog CMS Dashboard').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=rafiul').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=raf@raf.com').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Keluar').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Postingan').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=+ Baru').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Belum ada artikel. Buat post perdana Anda!').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Judul').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Slug').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Status').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Draft').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Publish').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Belum disimpan').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Preview').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Mulai menulis untuk melihat preview markdown.').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Ringkasan').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Slug: /blog/slug').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Status: Draft').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Panjang konten: 0 karakter').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Simpan Draft').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Publikasikan').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Tandai Published').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Hapus').first).to_be_visible(timeout=30000)
        await asyncio.sleep(5)
    
    finally:
        if context:
            await context.close()
        if browser:
            await browser.close()
        if pw:
            await pw.stop()
            
asyncio.run(run_test())
    