import { test, expect } from '@playwright/test';
import * as path from 'path';

test.describe('Phone Number Authentication & Dual Identifier Tests', () => {
	test.setTimeout(120000);
	const artifactDir = 'C:\\Users\\HomePC\\.gemini\\antigravity\\brain\\6fbcb05c-18a8-4be4-8e82-9810d76d57a1';
	const backendUrl = process.env.NEXT_PUBLIC_API_URL || 'https://trailblazers-backend.onrender.com';
	const studentPortalUrl = 'https://learn.trailblazer-academy.com';

	test('1. Backend API dual authentication: phone registration, dual format login, and duplicate phone rejection', async ({ request }) => {
		const testPhone = `080${Math.floor(10000000 + Math.random() * 90000000)}`;
		const testPassword = 'Password@123';
		const testName = 'Test Student PhoneAuth';

		// Register student using phone only (no email)
		const registerRes = await request.post(`${backendUrl}/api/auth/register`, {
			data: {
				fullName: testName,
				phoneNumber: testPhone,
				password: testPassword
			}
		});

		expect(registerRes.ok()).toBeTruthy();
		const regData = await registerRes.json();
		expect(regData.token).toBeTruthy();
		expect(regData.user.isPhoneAccount).toBeTruthy();
		expect(regData.user.phoneNumber).toBe(testPhone);
		expect(regData.user.email).toContain('@student.trailblazer-academy.com');

		// Attempt duplicate registration with the SAME phone number (local format) -> must be rejected with 409 Conflict
		const dupLocalRes = await request.post(`${backendUrl}/api/auth/register`, {
			data: {
				fullName: 'Duplicate Local Phone',
				phoneNumber: testPhone,
				password: testPassword
			}
		});
		expect(dupLocalRes.status()).toBe(409);
		const dupLocalBody = await dupLocalRes.json();
		expect(dupLocalBody.error).toMatch(/phone number already exists/i);

		// Attempt duplicate registration with a DIFFERENT email but the SAME phone number in +234 international format -> must be rejected with 409 Conflict
		const intlPhone = `+234${testPhone.substring(1)}`;
		const dupWithEmailRes = await request.post(`${backendUrl}/api/auth/register`, {
			data: {
				fullName: 'Duplicate Intl Phone With Email',
				email: `dup.${Date.now()}@example.com`,
				phoneNumber: intlPhone,
				password: testPassword
			}
		});
		expect(dupWithEmailRes.status()).toBe(409);
		const dupWithEmailBody = await dupWithEmailRes.json();
		expect(dupWithEmailBody.error).toMatch(/phone number already exists/i);

		// Verify filtered unique index allows multiple email-only accounts with NULL phoneNumber
		const nullPhoneEmail1 = `nullphone1.${Date.now()}@example.com`;
		const nullPhoneEmail2 = `nullphone2.${Date.now()}@example.com`;
		const nullRes1 = await request.post(`${backendUrl}/api/auth/register`, {
			data: {
				fullName: 'Email Only Student 1',
				email: nullPhoneEmail1,
				phoneNumber: '',
				password: testPassword
			}
		});
		expect(nullRes1.ok()).toBeTruthy();

		const nullRes2 = await request.post(`${backendUrl}/api/auth/register`, {
			data: {
				fullName: 'Email Only Student 2',
				email: nullPhoneEmail2,
				password: testPassword
			}
		});
		expect(nullRes2.ok()).toBeTruthy();

		// Login using the raw phone number in identifier field
		const loginRes = await request.post(`${backendUrl}/api/auth/login`, {
			data: {
				identifier: testPhone,
				password: testPassword
			}
		});

		expect(loginRes.ok()).toBeTruthy();
		const loginData = await loginRes.json();
		expect(loginData.token).toBeTruthy();
		expect(loginData.user.isPhoneAccount).toBeTruthy();
		expect(loginData.user.phoneNumber).toBe(testPhone);

		// Also test login with +234 international format for the same account
		const loginIntlRes = await request.post(`${backendUrl}/api/auth/login`, {
			data: {
				identifier: intlPhone,
				password: testPassword
			}
		});

		expect(loginIntlRes.ok()).toBeTruthy();
		const loginIntlData = await loginIntlRes.json();
		expect(loginIntlData.token).toBeTruthy();
		expect(loginIntlData.user.phoneNumber).toBe(testPhone);
	});

	test('2. Live Student Portal UI: login with existing email credentials', async ({ page }) => {
		await page.goto(`${studentPortalUrl}/auth/login`, { waitUntil: 'domcontentloaded', timeout: 60000 });

		const identifierInput = page.locator('input#login-identifier');
		await expect(identifierInput).toBeVisible({ timeout: 15000 });
		await expect(identifierInput).toHaveAttribute('placeholder', /student@trailblazer\.edu or 08012345678/i);

		const label = page.locator('label[for="login-identifier"]');
		await expect(label).toHaveText(/Email or Phone Number/i);

		await identifierInput.fill('oluwafikayomi.digital+2@gmail.com');
		await page.fill('input#login-password', 'Boss@1234');
		await page.click('button[type="submit"]');

		// Wait for student dashboard to load
		await page.waitForURL('**/student/dashboard', { timeout: 45000 });
		await page.waitForSelector('h1', { timeout: 15000 });
		const welcomeHeading = page.locator('h1').first();
		await expect(welcomeHeading).toContainText(/Welcome/i);

		await page.screenshot({ path: path.join(artifactDir, 'live_student_login_verified.png') });
	});

	test('3. Live Student Registration Form: unique student phone or email validation', async ({ page }) => {
		await page.goto('https://trailblazer-academy.com/register', { waitUntil: 'domcontentloaded', timeout: 60000 });

		const phoneInput = page.locator('input#phone');
		await expect(phoneInput).toBeVisible({ timeout: 15000 });
		expect(await phoneInput.getAttribute('required')).toBeNull();

		const emailInput = page.locator('input#email');
		await expect(emailInput).toBeVisible();
		expect(await emailInput.getAttribute('required')).toBeNull();

		await expect(page.getByText(/Each phone number can only be linked to one student account/i)).toBeVisible();
	});

	test('4. Live Student Portal UI: login with phone number and verify clean dashboard display', async ({ page, request }) => {
		const testPhone = `070${Math.floor(10000000 + Math.random() * 90000000)}`;
		const testPassword = 'Password@123';
		const testName = 'Chinedu PhoneStudent';

		// Create student account with phone only via API
		const registerRes = await request.post(`${backendUrl}/api/auth/register`, {
			data: {
				fullName: testName,
				phoneNumber: testPhone,
				password: testPassword
			}
		});
		expect(registerRes.ok()).toBeTruthy();

		// Now login via browser UI on live student portal
		await page.goto(`${studentPortalUrl}/auth/login`, { waitUntil: 'domcontentloaded', timeout: 60000 });

		const identifierInput = page.locator('input#login-identifier');
		await expect(identifierInput).toBeVisible({ timeout: 15000 });
		await identifierInput.fill(testPhone);
		await page.fill('input#login-password', testPassword);
		await page.click('button[type="submit"]');

		// Wait for dashboard redirection
		await page.waitForURL('**/student/dashboard', { timeout: 45000 });
		await page.waitForSelector('h1', { timeout: 15000 });

		// Verify student name
		const welcomeHeading = page.locator('h1').first();
		await expect(welcomeHeading).toContainText(testName);

		// Verify phone number is displayed and synthetic email is NOT exposed
		await expect(page.locator('text=@student.trailblazer-academy.com')).not.toBeVisible();
		await expect(page.locator(`text=${testPhone}`).locator('visible=true').first()).toBeVisible();

		// Take screenshot of student dashboard with phone account
		await page.screenshot({ path: path.join(artifactDir, 'live_phone_student_dashboard.png'), fullPage: false });
	});
});
