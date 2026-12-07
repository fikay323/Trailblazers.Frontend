import { test, expect } from '@playwright/test';

test.describe('Exam Coaching Campaign (/exam-coaching) & Summer Retirement', () => {
	test('Homepage renders Exam Coaching banner, showcase section, and navbar link without Summer Lessons', async ({ page }) => {
		await page.goto('/', { waitUntil: 'domcontentloaded' });

		// Navbar shows Exam Coaching and not Summer Lessons
		const navExamLink = page.locator('header nav a[href="/exam-coaching"]').first();
		await expect(navExamLink).toBeVisible();
		await expect(navExamLink).toContainText(/Exam Coaching/i);
		await expect(page.locator('header nav a[href="/summer-coaching"]')).toHaveCount(0);

		// Banner & showcase mention 2027 JAMB, Free CBT, O-Level, A-Level, and affordable tuition
		await expect(page.getByText(/2027 JAMB Registration Ongoing/i).first()).toBeVisible();
		await expect(page.getByText(/Free CBT Practice, O-Level & A-Level/i).first()).toBeVisible();
		await expect(page.getByText(/Ayomiposi/i).first()).toBeVisible();

		// Flyer image loads properly in showcase
		const flyerImg = page.locator('img[src*="exam-coaching-flyer.jpg"]').first();
		await flyerImg.scrollIntoViewIfNeeded();
		await expect(flyerImg).toBeVisible();
		await expect
			.poll(async () => flyerImg.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0))
			.toBeTruthy();
	});

	test('/exam-coaching landing page displays flyer, tracks, top UTME scores, affordable note, and zero exact prices', async ({ page }) => {
		await page.goto('/exam-coaching', { waitUntil: 'domcontentloaded' });

		await expect(page.locator('h1')).toContainText(/FREE CBT Practice.*O-Level.*A-Level/i);
		await expect(page.getByText(/2027 JAMB Registration Is Now Ongoing/i).first()).toBeVisible();

		// Check O-Level, A-Level, and UTME pathways
		await expect(page.getByText(/O-Level Intensive Coaching/i)).toBeVisible();
		await expect(page.getByText(/A-Level & Direct Entry Prep/i)).toBeVisible();
		await expect(page.getByText(/JUPEB & IJMB/i).first()).toBeVisible();
		await expect(page.getByText(/WAEC, NECO & GCE/i).first()).toBeVisible();

		// Check Top 5 UTME Scorers from flyer
		await expect(page.getByText('Ayomiposi')).toBeVisible();
		await expect(page.getByText('305', { exact: true })).toBeVisible();
		await expect(page.getByText('Oluwasemilore')).toBeVisible();

		// Check enquiry phone numbers & Moniya address
		await expect(page.getByText('08165999425').first()).toBeVisible();
		await expect(page.getByText('08034227817').first()).toBeVisible();

		// Check affordability copy and ensure no exact price symbols/numbers appear in main content
		await expect(page.getByText(/affordable/i).first()).toBeVisible();
		const mainText = (await page.locator('main').textContent()) || '';
		expect(mainText).not.toMatch(/₦|\bNGN\b/i);

		// Flyer modal enlarges properly
		await page.getByRole('button', { name: /Enlarge/i }).first().click();
		await expect(page.getByText(/2027 JAMB Registration & Free CBT Campaign Flyer/i)).toBeVisible();
		await page.keyboard.press('Escape');
	});

	test('Legacy /summer-coaching route redirects cleanly to /exam-coaching', async ({ page }) => {
		await page.goto('/summer-coaching', { waitUntil: 'domcontentloaded' });
		await expect(page).toHaveURL(/\/exam-coaching$/);
		await expect(page.locator('h1')).toContainText(/FREE CBT Practice/i);
	});
});
