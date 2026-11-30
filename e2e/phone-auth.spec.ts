import { test, expect } from '@playwright/test';

test.describe('Phone Number Authentication & Dual Identifier Tests', () => {
	test('Login page displays dual identifier input (Email or Phone Number)', async ({ page }) => {
		await page.goto('/auth/login', { waitUntil: 'domcontentloaded' });
		
		const identifierInput = page.locator('input#login-identifier');
		await expect(identifierInput).toBeVisible();
		await expect(identifierInput).toHaveAttribute('placeholder', /student@trailblazer\.edu or 08012345678/i);
		
		const label = page.locator('label[for="login-identifier"]');
		await expect(label).toHaveText(/Email or Phone Number/i);
	});

	test('Student registration form marks email as optional when phone is provided', async ({ page }) => {
		await page.goto('/register', { waitUntil: 'domcontentloaded' });

		const phoneInput = page.locator('input#phone');
		await expect(phoneInput).toBeVisible();
		await expect(phoneInput).toHaveAttribute('required', '');

		const emailInput = page.locator('input#email');
		await expect(emailInput).toBeVisible();
		// Email should not have required attribute
		const isEmailRequired = await emailInput.getAttribute('required');
		expect(isEmailRequired).toBeNull();
	});

	test('Student login with email still works seamlessly', async ({ page }) => {
		await page.goto('/auth/login', { waitUntil: 'domcontentloaded' });

		await page.fill('input#login-identifier', 'oluwafikayomi.digital+2@gmail.com');
		await page.fill('input#login-password', 'Boss@1234');
		await page.click('button[type="submit"]');

		// Check for successful navigation or dashboard entry
		await page.waitForTimeout(3000);
		const currentUrl = page.url();
		expect(currentUrl).toMatch(/(\/student\/dashboard|learn\.trailblazer)/);
	});
});
