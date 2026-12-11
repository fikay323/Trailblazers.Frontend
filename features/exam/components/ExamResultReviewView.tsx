'use client';

import * as React from 'react';
import { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import DOMPurify from 'isomorphic-dompurify';
import {
	Check,
	X,
	AlertCircle,
	Award,
	Calendar,
	Clock,
	ArrowLeft,
	Zap,
	GraduationCap,
	BookOpen,
	Phone,
	User,
	Filter
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Badge } from '@/components/ui/badge';
import { ExamResultResponseDto, getExamResults } from '@/core/services/examService';

type AnswerStatusFilter = 'all' | 'correct' | 'incorrect' | 'unattempted';

interface ExamResultReviewViewProps {
	sessionId: string;
	backHref: string;
	backLabel: string;
	isAdminView?: boolean;
}

function formatDurationSeconds(totalSeconds: number): string {
	const safe = Math.max(0, Math.round(totalSeconds));
	const mins = Math.floor(safe / 60);
	const secs = safe % 60;
	if (mins === 0) return `${secs}s`;
	return `${mins}m ${secs}s`;
}

export function ExamResultReviewView({
	sessionId,
	backHref,
	backLabel,
	isAdminView = false
}: ExamResultReviewViewProps) {
	const [data, setData] = useState<ExamResultResponseDto | null>(null);
	const [isLoading, setIsLoading] = useState(true);
	const [error, setError] = useState<string | null>(null);
	const [activeSubject, setActiveSubject] = useState<string>('ALL');
	const [statusFilter, setStatusFilter] = useState<AnswerStatusFilter>('all');

	const fetchResults = async () => {
		setIsLoading(true);
		setError(null);
		try {
			const payload = await getExamResults(sessionId);
			setData(payload);
			setActiveSubject('ALL');
			setStatusFilter('all');
		} catch (err: unknown) {
			const message = err instanceof Error ? err.message : 'An error occurred while loading results.';
			setError(message);
		} finally {
			setIsLoading(false);
		}
	};

	useEffect(() => {
		if (sessionId) {
			fetchResults();
		}
	}, [sessionId]);

	const indexedQuestions = useMemo(() => {
		if (!data) return [];
		return data.reviewQuestions.map((q, index) => {
			const isUnattempted = !q.selectedOption;
			const isCorrect =
				!isUnattempted && q.selectedOption?.toUpperCase() === q.correctOption.toUpperCase();
			return {
				...q,
				sequenceNumber: index + 1,
				isCorrect,
				isUnattempted,
				isIncorrect: !isUnattempted && !isCorrect
			};
		});
	}, [data]);

	const counts = useMemo(() => {
		const correct = indexedQuestions.filter((q) => q.isCorrect).length;
		const incorrect = indexedQuestions.filter((q) => q.isIncorrect).length;
		const unattempted = indexedQuestions.filter((q) => q.isUnattempted).length;
		return {
			all: indexedQuestions.length,
			correct,
			incorrect,
			unattempted
		};
	}, [indexedQuestions]);

	const filteredQuestions = useMemo(() => {
		return indexedQuestions.filter((q) => {
			if (activeSubject !== 'ALL' && q.subject.toLowerCase() !== activeSubject.toLowerCase()) {
				return false;
			}
			if (statusFilter === 'correct') return q.isCorrect;
			if (statusFilter === 'incorrect') return q.isIncorrect;
			if (statusFilter === 'unattempted') return q.isUnattempted;
			return true;
		});
	}, [indexedQuestions, activeSubject, statusFilter]);

	if (isLoading) {
		return (
			<div className="min-h-screen bg-gray-50 text-gray-800 py-12 px-4">
				<div className="max-w-5xl mx-auto space-y-6">
					<Skeleton className="h-10 w-44 bg-gray-200" />
					<Skeleton className="h-44 w-full bg-gray-200" />
					<Skeleton className="h-14 w-full bg-gray-200" />
					<Skeleton className="h-64 w-full bg-gray-200" />
				</div>
			</div>
		);
	}

	if (error || !data) {
		return (
			<div className="min-h-screen bg-gray-50 text-gray-800 flex items-center justify-center px-4">
				<Card className="max-w-xl w-full py-10 border-red-200 bg-red-50 text-center text-red-900">
					<CardHeader>
						<AlertCircle className="mx-auto h-12 w-12 text-red-500 mb-2" />
						<CardTitle>Error Loading Test Review</CardTitle>
						<CardDescription className="text-red-700">
							{error || 'Unable to fetch the exam submission data.'}
						</CardDescription>
					</CardHeader>
					<CardContent className="space-y-3">
						<Button
							onClick={fetchResults}
							variant="outline"
							className="border-gray-300 bg-white text-gray-750 cursor-pointer"
						>
							Retry
						</Button>
						<div>
							<Link href={backHref}>
								<Button variant="link" className="text-gray-600 cursor-pointer">
									{backLabel}
								</Button>
							</Link>
						</div>
					</CardContent>
				</Card>
			</div>
		);
	}

	const isQuickTest = (data.examMode || '').toLowerCase() === 'quicktest';
	const percentage =
		data.totalQuestions > 0 ? Math.round((data.overallScore / data.totalQuestions) * 100) : 0;
	const isPhoneAccount =
		data.isPhoneAccount || data.studentEmail.endsWith('@student.trailblazer-academy.com');
	const displayIdentifier = isPhoneAccount
		? data.studentPhoneNumber || data.studentEmail.replace('@student.trailblazer-academy.com', '')
		: data.studentEmail;

	return (
		<div className="min-h-screen bg-gray-50 text-gray-800 py-8 sm:py-10 px-4 sm:px-6 lg:px-8">
			<div className="max-w-5xl mx-auto space-y-6 sm:space-y-8 animate-fade-in">
				{/* Top Bar Navigation */}
				<div className="flex flex-wrap items-center justify-between gap-3">
					<Link href={backHref}>
						<Button
							variant="ghost"
							className="text-gray-700 hover:text-gray-900 border border-gray-300 bg-white cursor-pointer"
							size="sm"
						>
							<ArrowLeft className="h-4 w-4 mr-2" />
							{backLabel}
						</Button>
					</Link>

					{!isAdminView && (
						<div className="flex items-center gap-2">
							<Link href="/exam?mode=quick">
								<Button
									size="sm"
									className="bg-cyan-600 hover:bg-cyan-700 text-white cursor-pointer text-xs font-semibold"
								>
									<Zap className="h-3.5 w-3.5 mr-1.5" />
									Take Another Quick Test
								</Button>
							</Link>
						</div>
					)}
				</div>

				{/* Overall Score & Session Summary Card */}
				<Card className="border-gray-200 bg-white shadow-lg overflow-hidden relative">
					<div className="absolute top-0 right-0 p-8 opacity-5 pointer-events-none">
						<Award className="h-40 w-40 text-primary" />
					</div>
					<CardContent className="p-6 sm:p-8">
						<div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
							<div className="space-y-3">
								<div className="flex flex-wrap items-center gap-2">
									{isQuickTest ? (
										<Badge
											variant="outline"
											className="border-cyan-300 bg-cyan-50 text-cyan-800 font-bold flex items-center gap-1"
										>
											<Zap className="h-3 w-3" />
											Quick Test ({data.durationMinutes ?? 15} mins)
										</Badge>
									) : (
										<Badge
											variant="outline"
											className="border-primary/30 bg-primary/10 text-primary font-bold flex items-center gap-1"
										>
											<GraduationCap className="h-3 w-3" />
											Full Mock Exam ({data.targetYear})
										</Badge>
									)}
									<Badge
										variant="outline"
										className={
											percentage >= 50
												? 'border-emerald-300 bg-emerald-50 text-emerald-700 font-bold'
												: 'border-red-300 bg-red-50 text-red-700 font-bold'
										}
									>
										{percentage >= 50 ? 'PASSED' : 'NEEDS PRACTICE'}
									</Badge>
								</div>

								<h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
									Q&amp;A Review &amp; Performance Report
								</h1>

								<div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs sm:text-sm text-gray-600 pt-1">
									{data.studentName && (
										<span className="flex items-center gap-1.5 font-bold text-gray-900">
											<User className="h-4 w-4 text-gray-400" />
											{data.studentName}
										</span>
									)}
									<span className="flex items-center gap-1.5 font-medium text-gray-700">
										{isPhoneAccount && <Phone className="h-3.5 w-3.5 text-orange-500" />}
										{displayIdentifier}
									</span>
									<span className="flex items-center gap-1">
										<Calendar className="h-4 w-4 text-gray-400" />
										{new Date(data.completedAt).toLocaleDateString()}
									</span>
									<span className="flex items-center gap-1">
										<Clock className="h-4 w-4 text-gray-400" />
										Time Spent: {formatDurationSeconds(data.elapsedTimeSeconds)}
									</span>
								</div>
							</div>

							<div className="flex items-center justify-center gap-5 bg-gray-50 border border-gray-200 rounded-xl p-5 sm:p-6 shadow-inner shrink-0">
								<div className="text-center">
									<div className="text-3xl sm:text-4xl font-black text-primary">
										{data.overallScore}
										<span className="text-base font-bold text-gray-400">
											/{data.totalQuestions}
										</span>
									</div>
									<div className="text-[11px] text-gray-500 uppercase tracking-widest font-bold mt-1">
										Score
									</div>
								</div>
								<div className="h-10 w-px bg-gray-200" />
								<div className="text-center">
									<div className="text-3xl sm:text-4xl font-black text-gray-900">
										{percentage}%
									</div>
									<div className="text-[11px] text-gray-500 uppercase tracking-widest font-bold mt-1">
										Percent
									</div>
								</div>
							</div>
						</div>
					</CardContent>
				</Card>

				{/* Subject-by-Subject Breakdown Cards */}
				<div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
					{data.subjectPerformance.map((perf) => {
						const pct =
							perf.totalQuestions > 0
								? Math.round((perf.score / perf.totalQuestions) * 100)
								: 0;
						return (
							<Card
								key={perf.subject}
								className="border-gray-200 bg-white shadow-sm hover:border-primary/40 transition-colors"
							>
								<CardContent className="p-4 text-center space-y-1">
									<div className="text-xs text-gray-500 font-bold truncate uppercase tracking-wider">
										{perf.subject}
									</div>
									<div className="text-xl font-bold text-gray-900">
										{perf.score}{' '}
										<span className="text-xs text-gray-400">/ {perf.totalQuestions}</span>
									</div>
									<div className="text-xs text-primary font-bold">{pct}%</div>
								</CardContent>
							</Card>
						);
					})}
				</div>

				{/* Filter Bar: Answer Status + Subject Filter */}
				<Card className="border-gray-200 bg-white shadow-sm">
					<CardContent className="p-4 space-y-4">
						{/* Status Filter Pills */}
						<div className="flex flex-wrap items-center justify-between gap-3">
							<div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-gray-500">
								<Filter className="h-3.5 w-3.5 text-primary" />
								<span>Filter Questions</span>
							</div>
							<div className="flex flex-wrap gap-2">
								<button
									type="button"
									onClick={() => setStatusFilter('all')}
									className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${
										statusFilter === 'all'
											? 'bg-gray-900 text-white border-gray-900'
											: 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100'
									}`}
								>
									All ({counts.all})
								</button>
								<button
									type="button"
									onClick={() => setStatusFilter('correct')}
									className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${
										statusFilter === 'correct'
											? 'bg-emerald-600 text-white border-emerald-600'
											: 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100'
									}`}
								>
									Correct ({counts.correct})
								</button>
								<button
									type="button"
									onClick={() => setStatusFilter('incorrect')}
									className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${
										statusFilter === 'incorrect'
											? 'bg-red-600 text-white border-red-600'
											: 'bg-red-50 text-red-700 border-red-200 hover:bg-red-100'
									}`}
								>
									Incorrect ({counts.incorrect})
								</button>
								<button
									type="button"
									onClick={() => setStatusFilter('unattempted')}
									className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${
										statusFilter === 'unattempted'
											? 'bg-amber-600 text-white border-amber-600'
											: 'bg-amber-50 text-amber-700 border-amber-200 hover:bg-amber-100'
									}`}
								>
									Unattempted ({counts.unattempted})
								</button>
							</div>
						</div>

						{/* Subject Filter Pills */}
						{data.subjectPerformance.length > 1 && (
							<div className="flex flex-wrap gap-2 pt-3 border-t border-gray-100">
								<button
									type="button"
									onClick={() => setActiveSubject('ALL')}
									className={`px-3 py-1.5 rounded-md text-xs font-bold border transition-all cursor-pointer ${
										activeSubject === 'ALL'
											? 'bg-primary text-white border-primary shadow-xs'
											: 'bg-gray-50 text-gray-600 border-gray-200 hover:bg-gray-100'
									}`}
								>
									All Subjects ({data.reviewQuestions.length})
								</button>
								{data.subjectPerformance.map((perf) => (
									<button
										key={perf.subject}
										type="button"
										onClick={() => setActiveSubject(perf.subject)}
										className={`px-3 py-1.5 rounded-md text-xs font-bold border transition-all cursor-pointer ${
											activeSubject.toLowerCase() === perf.subject.toLowerCase()
												? 'bg-primary text-white border-primary shadow-xs'
												: 'bg-gray-50 text-gray-600 border-gray-200 hover:bg-gray-100'
										}`}
									>
										{perf.subject} ({perf.score}/{perf.totalQuestions})
									</button>
								))}
							</div>
						)}
					</CardContent>
				</Card>

				{/* Q&A Comparative Question Cards List */}
				{filteredQuestions.length === 0 ? (
					<Card className="border-gray-200 bg-white p-10 text-center text-gray-500">
						<p className="text-sm font-semibold">No questions match your selected filter.</p>
						<Button
							variant="outline"
							size="sm"
							onClick={() => {
								setStatusFilter('all');
								setActiveSubject('ALL');
							}}
							className="mt-3 cursor-pointer"
						>
							Reset Filters
						</Button>
					</Card>
				) : (
					<div className="space-y-5" data-testid="qa-review-list">
						{filteredQuestions.map((q) => {
							let cardStyles = 'border-gray-200 bg-white';
							if (q.isCorrect) cardStyles = 'border-green-200 bg-green-50/30';
							else if (q.isIncorrect) cardStyles = 'border-red-200 bg-red-50/30';

							return (
								<Card key={q.id} className={`transition-all border shadow-sm ${cardStyles}`}>
									<CardContent className="p-5 sm:p-6 space-y-4">
										{/* Comprehension Passage if available */}
										{q.comprehensionPassage && (
											<div className="mb-3 bg-gray-50 border border-gray-200 rounded-md p-4 text-gray-700 text-sm whitespace-pre-wrap leading-relaxed">
												<div className="text-xs text-gray-500 font-bold uppercase tracking-wider mb-2">
													Comprehension Passage
												</div>
												<span
													dangerouslySetInnerHTML={{
														__html: DOMPurify.sanitize(q.comprehensionPassage)
													}}
												/>
											</div>
										)}

										{/* Header Row */}
										<div className="flex flex-wrap items-center justify-between gap-2">
											<div className="flex flex-wrap items-center gap-2">
												<span className="text-sm font-extrabold text-gray-900">
													Question #{q.sequenceNumber}
												</span>
												<Badge
													variant="outline"
													className="border-gray-200 bg-white text-gray-700 text-[11px] font-semibold flex items-center gap-1"
												>
													<BookOpen className="h-3 w-3 text-primary" />
													{q.subject}
												</Badge>
												{q.examYear && q.examYear > 0 && (
													<span className="text-[11px] font-semibold text-gray-400">
														({q.examYear})
													</span>
												)}
											</div>

											<div>
												{q.isCorrect ? (
													<Badge
														variant="outline"
														className="border-green-300 bg-green-50 text-green-700 font-semibold flex items-center gap-1"
													>
														<Check className="h-3 w-3" /> Correct
													</Badge>
												) : q.isUnattempted ? (
													<Badge
														variant="outline"
														className="border-amber-300 bg-amber-50 text-amber-700 font-semibold"
													>
														Unattempted
													</Badge>
												) : (
													<Badge
														variant="outline"
														className="border-red-300 bg-red-50 text-red-700 font-semibold flex items-center gap-1"
													>
														<X className="h-3 w-3" /> Incorrect
													</Badge>
												)}
											</div>
										</div>

										{/* Question Text */}
										<div
											dangerouslySetInnerHTML={{
												__html: DOMPurify.sanitize(q.questionText)
											}}
											className="text-gray-900 text-sm sm:text-base leading-relaxed font-bold"
										/>

										{/* Question Image if available */}
										{q.imageUrl && (
											<div className="flex justify-center max-w-full rounded-lg overflow-hidden border border-gray-200 bg-gray-50 p-2">
												{/* eslint-disable-next-line @next/next/no-img-element */}
												<img
													src={q.imageUrl}
													alt={`Illustration for Question ${q.sequenceNumber}`}
													className="max-h-72 w-auto object-contain rounded-md"
												/>
											</div>
										)}

										{/* Options A-D with Correct vs Selected Indicators */}
										<div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
											{Object.entries(q.options).map(([optionChar, optionText]) => {
												const charUpper = optionChar.toUpperCase();
												const selectedUpper = q.selectedOption?.toUpperCase();
												const correctUpper = q.correctOption.toUpperCase();

												const isThisSelected = selectedUpper === charUpper;
												const isThisCorrect = correctUpper === charUpper;

												let btnStyle = 'border-gray-200 bg-gray-50/50 text-gray-700';
												if (isThisCorrect) {
													btnStyle = 'border-green-500 bg-green-50 text-green-800 font-bold';
												} else if (isThisSelected) {
													btnStyle = 'border-red-500 bg-red-50 text-red-800 font-bold';
												}

												return (
													<div
														key={optionChar}
														className={`flex items-center gap-3 border rounded-lg p-3 text-sm transition-all ${btnStyle}`}
													>
														<div
															className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-xs font-bold ${
																isThisCorrect
																	? 'border-green-600 bg-green-600 text-white'
																	: isThisSelected
																		? 'border-red-600 bg-red-600 text-white'
																		: 'border-gray-300 text-gray-500 bg-white'
															}`}
														>
															{charUpper}
														</div>
														<span
															className="flex-1 leading-snug font-medium"
															dangerouslySetInnerHTML={{
																__html: DOMPurify.sanitize(optionText)
															}}
														/>
														{isThisCorrect && (
															<span className="inline-flex items-center gap-1 text-[10px] font-extrabold uppercase text-green-700 bg-green-100 px-1.5 py-0.5 rounded shrink-0">
																<Check className="h-3 w-3" />
																Correct
															</span>
														)}
														{!isThisCorrect && isThisSelected && (
															<span className="inline-flex items-center gap-1 text-[10px] font-extrabold uppercase text-red-700 bg-red-100 px-1.5 py-0.5 rounded shrink-0">
																<X className="h-3 w-3" />
																{isAdminView ? 'Chosen' : 'Yours'}
															</span>
														)}
													</div>
												);
											})}
										</div>

										{/* Concise Answer Key Footer */}
										<div className="pt-2 border-t border-gray-100 flex flex-wrap items-center justify-between gap-2 text-xs text-gray-600">
											<span>
												{isAdminView ? "Student's Answer: " : 'Your Answer: '}
												<strong className={q.isCorrect ? 'text-green-700' : 'text-red-600'}>
													{q.selectedOption ? q.selectedOption.toUpperCase() : 'Not Answered'}
												</strong>
											</span>
											<span>
												Correct Answer:{' '}
												<strong className="text-green-700">
													Option {q.correctOption.toUpperCase()}
												</strong>
											</span>
										</div>
									</CardContent>
								</Card>
							);
						})}
					</div>
				)}
			</div>
		</div>
	);
}
