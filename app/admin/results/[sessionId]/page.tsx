'use client';

import * as React from 'react';
import { useParams } from 'next/navigation';
import { ExamResultReviewView } from '@/features/exam/components/ExamResultReviewView';

export default function AdminExamResultReviewPage() {
	const params = useParams();
	const sessionId = params.sessionId as string;

	return (
		<ExamResultReviewView
			sessionId={sessionId}
			backHref="/admin/submissions?tab=results"
			backLabel="Back to Admin Exam Results"
			isAdminView
		/>
	);
}
