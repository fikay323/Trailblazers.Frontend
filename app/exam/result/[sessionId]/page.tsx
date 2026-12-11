'use client';

import * as React from 'react';
import { useParams } from 'next/navigation';
import { ExamResultReviewView } from '@/features/exam/components/ExamResultReviewView';

export default function ExamResultsPage() {
	const params = useParams();
	const sessionId = params.sessionId as string;

	return (
		<ExamResultReviewView
			sessionId={sessionId}
			backHref="/student/dashboard"
			backLabel="Back to Student Dashboard"
		/>
	);
}
