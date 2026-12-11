const getApiUrl = () => process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5011';

export interface AdminStudentListItem {
	id: string;
	fullName: string;
	email: string;
	phoneNumber?: string | null;
	isPhoneAccount?: boolean;
	isActive: boolean;
	status?: 'Active' | 'Pending Activation' | 'Suspended';
	isActivated?: boolean;
	isPendingActivation?: boolean;
	inviteUrl?: string | null;
	disabledReason?: string | null;
	profilePictureUrl?: string | null;
	totalTestsTaken: number;
	averageScore: number;
	fullMockTestsTaken?: number;
	fullMockAverageScore?: number;
	quickTestsTaken?: number;
	quickTestAverageScore?: number;
	createdAt: string;
}

export interface StudentHistoryAttempt {
	sessionId: string;
	targetYear: number;
	examMode?: string;
	durationMinutes?: number;
	selectedSubjects?: string[];
	totalScore: number;
	totalQuestions: number;
	percentage: number;
	completedAt: string;
	startTime: string;
}

export interface StudentHistoryResult {
	studentEmail: string;
	totalTestsTaken: number;
	averagePercentage: number;
	highestPercentage: number;
	fullMockTestsTaken?: number;
	fullMockAveragePercentage?: number;
	fullMockHighestPercentage?: number;
	quickTestsTaken?: number;
	quickTestAveragePercentage?: number;
	quickTestHighestPercentage?: number;
	attempts: StudentHistoryAttempt[];
}

export interface AdminExamResultListItem {
	sessionId: string;
	studentName: string;
	studentEmail: string;
	studentPhoneNumber?: string | null;
	isPhoneAccount: boolean;
	examMode: string;
	durationMinutes: number;
	targetYear: number;
	selectedSubjects: string[];
	totalScore: number;
	totalQuestions: number;
	percentage: number;
	completedAt: string;
}

export interface AdminExamResultsResponse {
	totalCount: number;
	page: number;
	pageSize: number;
	fullMockCount: number;
	quickTestCount: number;
	fullMockAveragePercentage: number;
	quickTestAveragePercentage: number;
	items: AdminExamResultListItem[];
}

export interface AdminQuestionItem {
	id: string;
	subject: string;
	examYear: number;
	questionText: string;
	correctOption: string;
	options: Record<string, string>;
	examType: string;
	questionNumber?: number | null;
	imageUrl?: string | null;
	comprehensionPassage?: string | null;
}

export interface QuestionsListResponse {
	totalCount: number;
	pageNumber: number;
	pageSize: number;
	items: AdminQuestionItem[];
}

export interface CreateQuestionPayload {
	subject: string;
	examYear: number;
	questionText: string;
	correctOption: string;
	options: Record<string, string>;
	examType?: string;
	questionNumber?: number;
	imageUrl?: string;
	comprehensionPassage?: string;
}

function getAuthHeaders(tokenOrApiKey: string): HeadersInit {
	if (tokenOrApiKey.startsWith('tb_') || tokenOrApiKey.startsWith('trailblazers-')) {
		return {
			'Content-Type': 'application/json',
			'X-API-KEY': tokenOrApiKey
		};
	}
	return {
		'Content-Type': 'application/json',
		'Authorization': `Bearer ${tokenOrApiKey}`,
		'X-API-KEY': 'trailblazers-secret-key'
	};
}

export async function getAllStudents(tokenOrApiKey: string): Promise<AdminStudentListItem[]> {
	const res = await fetch(`${getApiUrl()}/api/admin/students`, {
		headers: getAuthHeaders(tokenOrApiKey)
	});

	if (!res.ok) {
		const err = await res.json().catch(() => ({}));
		throw new Error(err.error || 'Failed to fetch student directory.');
	}

	return res.json();
}

export async function toggleStudentStatus(
	id: string,
	isActive: boolean,
	reason: string | undefined,
	tokenOrApiKey: string
): Promise<{ message: string; isActive: boolean; reason?: string }> {
	const res = await fetch(`${getApiUrl()}/api/admin/students/${id}/status`, {
		method: 'POST',
		headers: getAuthHeaders(tokenOrApiKey),
		body: JSON.stringify({ isActive, reason })
	});

	if (!res.ok) {
		const err = await res.json().catch(() => ({}));
		throw new Error(err.error || 'Failed to update student status.');
	}

	return res.json();
}

export async function getStudentHistory(email: string, tokenOrApiKey: string): Promise<StudentHistoryResult> {
	const res = await fetch(`${getApiUrl()}/api/admin/students/${encodeURIComponent(email)}/history`, {
		headers: getAuthHeaders(tokenOrApiKey)
	});

	if (!res.ok) {
		const err = await res.json().catch(() => ({}));
		throw new Error(err.error || 'Failed to fetch student exam history.');
	}

	return res.json();
}

export async function getAdminExamResults(
	params: { mode?: 'All' | 'FullMock' | 'QuickTest'; search?: string; page?: number; pageSize?: number },
	tokenOrApiKey: string
): Promise<AdminExamResultsResponse> {
	const query = new URLSearchParams();
	if (params.mode) query.set('mode', params.mode);
	if (params.search && params.search.trim()) query.set('search', params.search.trim());
	if (params.page) query.set('page', String(params.page));
	if (params.pageSize) query.set('pageSize', String(params.pageSize));

	const res = await fetch(`${getApiUrl()}/api/admin/students/exam-results?${query.toString()}`, {
		headers: getAuthHeaders(tokenOrApiKey)
	});

	if (!res.ok) {
		const err = await res.json().catch(() => ({}));
		throw new Error(err.error || 'Failed to load exam results.');
	}

	return res.json();
}

export async function getQuestions(
	params: {
		subject?: string;
		year?: number;
		examType?: string;
		searchTerm?: string;
		pageNumber?: number;
		pageSize?: number;
	},
	tokenOrApiKey: string
): Promise<QuestionsListResponse> {
	const query = new URLSearchParams();
	if (params.subject) query.append('subject', params.subject);
	if (params.year) query.append('year', params.year.toString());
	if (params.examType) query.append('examType', params.examType);
	if (params.searchTerm) query.append('searchTerm', params.searchTerm);
	if (params.pageNumber) query.append('pageNumber', params.pageNumber.toString());
	if (params.pageSize) query.append('pageSize', params.pageSize.toString());

	const res = await fetch(`${getApiUrl()}/api/admin/questions?${query.toString()}`, {
		headers: getAuthHeaders(tokenOrApiKey)
	});

	if (!res.ok) {
		const err = await res.json().catch(() => ({}));
		throw new Error(err.error || 'Failed to fetch question bank.');
	}

	return res.json();
}

export async function createQuestion(
	payload: CreateQuestionPayload,
	tokenOrApiKey: string
): Promise<AdminQuestionItem> {
	const res = await fetch(`${getApiUrl()}/api/admin/questions`, {
		method: 'POST',
		headers: getAuthHeaders(tokenOrApiKey),
		body: JSON.stringify(payload)
	});

	if (!res.ok) {
		const err = await res.json().catch(() => ({}));
		throw new Error(err.error || 'Failed to create question.');
	}

	return res.json();
}

export async function deleteQuestion(id: string, tokenOrApiKey: string): Promise<{ message: string }> {
	const res = await fetch(`${getApiUrl()}/api/admin/questions/${id}`, {
		method: 'DELETE',
		headers: getAuthHeaders(tokenOrApiKey)
	});

	if (!res.ok) {
		const err = await res.json().catch(() => ({}));
		throw new Error(err.error || 'Failed to delete question.');
	}

	return res.json();
}

export async function deleteStudentProfilePictureByAdmin(
	studentId: string,
	reason: string,
	tokenOrApiKey: string
): Promise<{ message: string; studentId: string; reason: string }> {
	const res = await fetch(`${getApiUrl()}/api/admin/students/${studentId}/profile-picture`, {
		method: 'DELETE',
		headers: {
			'Content-Type': 'application/json',
			...getAuthHeaders(tokenOrApiKey)
		},
		body: JSON.stringify({ reason })
	});

	if (!res.ok) {
		const err = await res.json().catch(() => ({}));
		throw new Error(err.error || 'Failed to remove student profile picture.');
	}

	return res.json();
}
