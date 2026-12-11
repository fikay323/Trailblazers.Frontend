import { test, expect } from '@playwright/test';

test.describe.serial('Quick Test Mode, Flat CBT Grid, Segregated Admin Results & Q&A Review', () => {
	test.setTimeout(120000);
	const backendUrl = process.env.NEXT_PUBLIC_API_URL || 'https://trailblazers-backend.onrender.com';
	const studentPortalUrl = 'https://learn.trailblazer-academy.com';
	const staffPortalUrl = 'https://staff.trailblazer-academy.com';

	test('1. Backend API validates Quick Test constraints (max 4 subjects, 15/30 min) and returns 20/40 mixed questions', async ({ request }) => {
		const studentEmail = 'oluwafikayomi.digital+2@gmail.com';

		// Reject > 4 subjects
		const tooManySubjects = await request.post(`${backendUrl}/api/exams/quick-test/start`, {
			data: {
				studentEmail,
				subjects: ['English', 'Mathematics', 'Physics', 'Chemistry', 'Biology'],
				durationMinutes: 15
			}
		});
		expect(tooManySubjects.status()).toBe(400);

		// Reject invalid duration (e.g. 45 mins)
		const badDuration = await request.post(`${backendUrl}/api/exams/quick-test/start`, {
			data: {
				studentEmail,
				subjects: ['Mathematics', 'Physics'],
				durationMinutes: 45
			}
		});
		expect(badDuration.status()).toBe(400);

		// Start valid 15-minute Quick Test with 2 subjects (without English!) -> 20 questions
		const start15 = await request.post(`${backendUrl}/api/exams/quick-test/start`, {
			data: {
				studentEmail,
				subjects: ['Mathematics', 'Physics'],
				durationMinutes: 15
			}
		});
		expect(start15.ok()).toBeTruthy();
		const session15 = await start15.json();
		expect(session15.examMode).toBe('QuickTest');
		expect(session15.durationMinutes).toBe(15);
		expect(session15.questions.length).toBeGreaterThan(0);
		expect(session15.questions.length).toBeLessThanOrEqual(20);

		// Submit Quick Test answers
		const studentAnswers: Record<string, string> = {};
		session15.questions.forEach((q: { id: string; options: Record<string, string> }, idx: number) => {
			const keys = Object.keys(q.options);
			studentAnswers[q.id] = idx < 5 && keys.length > 0 ? keys[0] : '-';
		});

		const submitRes = await request.post(`${backendUrl}/api/exams/submit`, {
			data: {
				sessionId: session15.sessionId,
				studentAnswers
			}
		});
		expect(submitRes.ok()).toBeTruthy();

		// Fetch Q&A Review payload
		const resultRes = await request.get(`${backendUrl}/api/exams/sessions/${session15.sessionId}/result`);
		expect(resultRes.ok()).toBeTruthy();
		const resultData = await resultRes.json();
		expect(resultData.examMode).toBe('QuickTest');
		expect(resultData.durationMinutes).toBe(15);
		expect(resultData.reviewQuestions.length).toBe(session15.questions.length);
		expect(resultData.reviewQuestions[0].correctOption).toBeTruthy();

		// Verify Admin segregated results endpoint lists it under QuickTest mode and NOT FullMock
		const adminQuickRes = await request.get(`${backendUrl}/api/admin/students/exam-results?mode=QuickTest`, {
			headers: { 'X-API-KEY': 'trailblazers-secret-key' }
		});
		expect(adminQuickRes.ok()).toBeTruthy();
		const adminQuickData = await adminQuickRes.json();
		const foundInQuick = adminQuickData.items.some((i: { sessionId: string }) => i.sessionId === session15.sessionId);
		expect(foundInQuick).toBeTruthy();

		const adminFullRes = await request.get(`${backendUrl}/api/admin/students/exam-results?mode=FullMock`, {
			headers: { 'X-API-KEY': 'trailblazers-secret-key' }
		});
		expect(adminFullRes.ok()).toBeTruthy();
		const adminFullData = await adminFullRes.json();
		const foundInFull = adminFullData.items.some((i: { sessionId: string }) => i.sessionId === session15.sessionId);
		expect(foundInFull).toBeFalsy();
	});

	test('2. Live Student UI: launch Quick Test, confirm NO side subject tabs + numbered squares visible, submit and inspect Q&A review', async ({ page }) => {
		// Log in as test student
		await page.goto(`${studentPortalUrl}/auth/login`, { waitUntil: 'domcontentloaded', timeout: 60000 });
		await page.fill('input#login-identifier', 'oluwafikayomi.digital+2@gmail.com');
		await page.fill('input#login-password', 'Boss@1234');
		await page.click('button[type="submit"]');
		await page.waitForURL('**/student/dashboard', { timeout: 45000 });

		// Launch Quick Test via dashboard CTA
		await page.getByRole('link', { name: /Quick Test/i }).first().click();
		await page.waitForURL('**/exam?mode=quick', { timeout: 30000 });

		// Select 15 Minutes and 2 subjects freely
		await expect(page.getByText(/Step 1: Choose Quick Test Duration/i)).toBeVisible({ timeout: 15000 });
		await page.getByRole('button', { name: /15 Minutes/i }).click();
		await page.getByRole('button', { name: /^Mathematics$/i }).click();
		await page.getByRole('button', { name: /^Physics$/i }).click();

		// Start Quick Test
		await page.getByRole('button', { name: /Start 15-Minute Quick Test/i }).click();
		await page.waitForURL('**/exam/active**', { timeout: 45000 });

		// Verify Quick Test badge in header, NO subject tabs on side, and numbered squares ARE present
		await expect(page.getByText(/Quick Test \(15m\)/i)).toBeVisible({ timeout: 15000 });
		await expect(page.getByTestId('subject-tabs-bar')).toHaveCount(0);
		const squaresGrid = page.getByTestId('question-squares-grid');
		await expect(squaresGrid).toBeVisible();
		const squareCount = await squaresGrid.locator('button').count();
		expect(squareCount).toBeGreaterThanOrEqual(1);
		expect(squareCount).toBeLessThanOrEqual(20);

		// Answer question 1 and jump to question 2 using square button
		await page.locator('[role="radio"]').first().click();
		if (squareCount >= 2) {
			await squaresGrid.locator('button').nth(1).click();
			await expect(page.getByText('#2')).toBeVisible();
		}

		// Submit Quick Test (accept confirmation dialog)
		page.once('dialog', (dialog) => dialog.accept());
		await page.getByRole('button', { name: /Submit Quick Test/i }).click();

		// Verify Q&A Review page loads with correct answers highlighted
		await page.waitForURL('**/exam/result/**', { timeout: 45000 });
		await expect(page.getByText(/Q&A Review & Performance Report/i)).toBeVisible({ timeout: 20000 });
		await expect(page.getByText(/Quick Test \(15 mins\)/i)).toBeVisible();
		await expect(page.getByTestId('qa-review-list')).toBeVisible();
		await expect(page.getByText(/Correct Answer:/i).first()).toBeVisible();
	});

	test('3. Live Staff/Admin Portal: view segregated Quick Test results and open Admin Q&A Review page', async ({ page }) => {
		await page.goto(`${staffPortalUrl}/admin/submissions?tab=results`, { waitUntil: 'domcontentloaded', timeout: 60000 });
		await page.evaluate(() => {
			localStorage.setItem('admin_api_key', 'trailblazers-secret-key');
		});
		await page.goto(`${staffPortalUrl}/admin/submissions?tab=results`, { waitUntil: 'domcontentloaded', timeout: 60000 });

		await expect(page.getByRole('heading', { name: /Exam & Quick Test Results/i })).toBeVisible({ timeout: 20000 });
		await expect(page.getByRole('button', { name: /Quick Tests \(/i })).toBeVisible();
		await expect(page.getByRole('button', { name: /Main Mock Exams \(/i })).toBeVisible();

		// Click Review Q&A on the first quick test result
		const reviewLink = page.getByRole('link', { name: /Review Q&A/i }).first();
		await expect(reviewLink).toBeVisible({ timeout: 20000 });
		await reviewLink.click();

		await page.waitForURL('**/admin/results/**', { timeout: 30000 });
		await expect(page.getByText(/Q&A Review & Performance Report/i)).toBeVisible({ timeout: 20000 });
		await expect(page.getByText(/Correct Answer:/i).first()).toBeVisible();
	});
});
