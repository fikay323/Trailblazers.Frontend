'use client';

import * as React from 'react';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
	ArrowRight,
	AlertCircle,
	Loader2,
	Lock,
	CheckCircle2,
	UserCheck,
	Clock,
	FileText,
	ShieldAlert,
	ChevronRight,
	LogIn,
	UserPlus,
	GraduationCap,
	Phone,
	Zap
} from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/core/contexts/AuthContext';
import { ExamMode, getExamMetadata, startExam, startQuickTest } from '@/core/services/examService';
import { getStudentRegisterUrl, getMainSiteUrl } from '@/core/utils/subdomain';

export function RegistrationGate() {
	const router = useRouter();
	const { user, isLoading: authLoading } = useAuth();
	const [registerUrl, setRegisterUrl] = useState('/register');
	const [homeUrl, setHomeUrl] = useState('/');

	const [examMode, setExamMode] = useState<ExamMode>('FullMock');
	const [quickDuration, setQuickDuration] = useState<15 | 30>(15);
	const [quickSubjects, setQuickSubjects] = useState<string[]>([]);

	useEffect(() => {
		setRegisterUrl(getStudentRegisterUrl());
		setHomeUrl(getMainSiteUrl('/'));
		if (typeof window !== 'undefined') {
			const params = new URLSearchParams(window.location.search);
			if (params.get('mode')?.toLowerCase() === 'quick') {
				setExamMode('QuickTest');
			}
		}
	}, []);

	const [metadata, setMetadata] = useState<{ subjects: string[]; years: number[] } | null>(null);
	const [isLoadingMeta, setIsLoadingMeta] = useState(true);
	const [metaError, setMetaError] = useState<string | null>(null);

	const [selectedYear, setSelectedYear] = useState<string>('');
	const [selectedElectives, setSelectedElectives] = useState<string[]>([]);
	const [isLoading, setIsLoading] = useState(false);
	const [error, setError] = useState<string | null>(null);

	// Fetch exam metadata on mount
	useEffect(() => {
		async function fetchMetadata() {
			try {
				const data = await getExamMetadata();
				setMetadata(data);
				if (data.years && data.years.length > 0) {
					setSelectedYear(String(data.years[0]));
				}
			} catch (err: any) {
				setMetaError(err.message || 'Could not load exam configuration.');
			} finally {
				setIsLoadingMeta(false);
			}
		}
		fetchMetadata();
	}, []);

	const electiveSubjects = React.useMemo(() => {
		if (!metadata) return [];
		return metadata.subjects.filter(
			(subj) => subj.toLowerCase() !== 'use of english' && subj.toLowerCase() !== 'english'
		);
	}, [metadata]);

	const handleElectiveToggle = (subject: string) => {
		setSelectedElectives((prev) => {
			if (prev.includes(subject)) {
				return prev.filter((s) => s !== subject);
			} else {
				if (prev.length >= 3) return prev; // Limit to 3 electives
				return [...prev, subject];
			}
		});
	};

	const handleQuickSubjectToggle = (subject: string) => {
		setQuickSubjects((prev) => {
			if (prev.includes(subject)) {
				return prev.filter((s) => s !== subject);
			}
			if (prev.length >= 4) return prev; // Maximum of 4 subjects
			return [...prev, subject];
		});
	};

	const handleLaunchExam = async (e: React.FormEvent) => {
		e.preventDefault();
		if (!user) return;
		setError(null);

		if (examMode === 'QuickTest') {
			if (quickSubjects.length < 1 || quickSubjects.length > 4) {
				setError('Please select between 1 and 4 subjects for your Quick Test.');
				return;
			}
		} else {
			if (selectedElectives.length !== 3) {
				setError('Please select exactly 3 elective subjects (Use of English is automatically included).');
				return;
			}
		}

		setIsLoading(true);

		try {
			const data =
				examMode === 'QuickTest'
					? await startQuickTest({
						email: user.email,
						subjects: quickSubjects,
						durationMinutes: quickDuration
					})
					: await startExam({
						name: user.fullName || 'Candidate',
						email: user.email,
						phone: user.phoneNumber || '08000000000',
						year: parseInt(selectedYear, 10),
						subjects: ['English', ...selectedElectives]
					});

			// Reset any stale answers from a previous session and cache new session details
			localStorage.removeItem('exam_answers');
			localStorage.removeItem('exam_current_index');
			localStorage.setItem('exam_session_id', data.sessionId);
			localStorage.setItem('exam_end_time', data.endTime);
			localStorage.setItem('exam_questions', JSON.stringify(data.questions));
			localStorage.setItem('exam_mode', data.examMode || examMode);
			localStorage.setItem(
				'exam_duration_minutes',
				String(data.durationMinutes || (examMode === 'QuickTest' ? quickDuration : 120))
			);

			// Launch active exam workspace
			router.push(`/exam/active?session=${data.sessionId}`);
		} catch (err: unknown) {
			const msg = err instanceof Error ? err.message : 'Failed to initialize exam session. Please try again.';
			setError(msg);
		} finally {
			setIsLoading(false);
		}
	};

	// --- 1. Loading Authentication or Metadata ---
	if (authLoading || isLoadingMeta) {
		return (
			<Card className="w-full max-w-2xl border-slate-800 bg-slate-900/60 backdrop-blur-md shadow-2xl mx-auto text-slate-100 p-8">
				<div className="flex flex-col items-center justify-center space-y-4 py-12">
					<Loader2 className="h-10 w-10 text-orange-500 animate-spin" />
					<p className="text-slate-400 text-sm font-medium">Preparing CBT testing grounds...</p>
				</div>
			</Card>
		);
	}

	// --- 2. Guest State: Authentication Required Barrier ---
	if (!user) {
		return (
			<Card className="w-full max-w-lg border-slate-800 bg-slate-900/80 backdrop-blur-md shadow-2xl mx-auto text-slate-100">
				<CardHeader className="text-center space-y-2 pb-4">
					<div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-orange-600/10 text-orange-500 border border-orange-500/20">
						<Lock className="h-7 w-7" />
					</div>
					<CardTitle className="text-2xl font-extrabold tracking-tight text-white">
						Student Sign-In Required
					</CardTitle>
					<CardDescription className="text-slate-400 text-sm leading-relaxed">
						The Trailblazer CBT Mock Exam Arena is reserved for registered students. Please sign in to your student dashboard to configure and begin your mock test session.
					</CardDescription>
				</CardHeader>

				<CardContent className="space-y-3 pt-2">
					<Link href="/auth/login?redirect=/exam" className="block w-full">
						<Button className="w-full bg-orange-600 hover:bg-orange-700 text-white font-bold py-6 text-sm flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-orange-950/50">
							<LogIn className="h-4 w-4" />
							Sign In with Student Account
						</Button>
					</Link>

					<a href={registerUrl} className="block w-full">
						<Button
							variant="outline"
							className="w-full border-slate-700 bg-slate-950/60 hover:bg-slate-800 text-slate-200 font-semibold py-6 text-sm flex items-center justify-center gap-2 cursor-pointer"
						>
							<UserPlus className="h-4 w-4 text-orange-400" />
							Create New Student Account
						</Button>
					</a>
				</CardContent>

				<CardFooter className="flex justify-center border-t border-slate-800/80 pt-4">
					<a href={homeUrl} className="text-xs text-slate-400 hover:text-slate-200 underline underline-offset-2">
						← Return to Academy Homepage
					</a>
				</CardFooter>
			</Card>
		);
	}

	// --- 3. Suspended Student Account Barrier ---
	if (user.isActive === false) {
		return (
			<Card className="w-full max-w-xl border-red-900/60 bg-red-950/30 backdrop-blur-md shadow-2xl mx-auto text-slate-100 border-l-4 border-l-red-500">
				<CardHeader className="space-y-2">
					<div className="flex items-center gap-3">
						<ShieldAlert className="h-8 w-8 text-red-400 shrink-0" />
						<div>
							<CardTitle className="text-xl font-bold text-red-100">
								Exam Taking Suspended
							</CardTitle>
							<CardDescription className="text-red-300 text-xs mt-0.5">
								Candidate: <strong className="text-white">{user.fullName}</strong> ({user.email})
							</CardDescription>
						</div>
					</div>
				</CardHeader>

				<CardContent className="space-y-4">
					<div className="p-4 rounded-lg bg-red-950/60 border border-red-800/80 text-sm text-red-200 space-y-1.5">
						<span className="text-xs font-bold uppercase tracking-wider text-red-400 block">
							Reason from Academy Administration:
						</span>
						<p className="font-semibold text-white">
							{user.disabledReason || 'Administrative clearance required.'}
						</p>
					</div>

					<p className="text-xs text-slate-300 leading-relaxed">
						Your account is currently restricted from initializing new exam sessions due to the reason specified above. You may still review your past results and personal test history on your student dashboard.
					</p>
				</CardContent>

				<CardFooter className="flex items-center justify-between border-t border-slate-800/80 pt-4">
					<Link href="/student/dashboard">
						<Button variant="outline" size="sm" className="border-slate-700 bg-slate-900 text-slate-200 hover:bg-slate-800 cursor-pointer">
							← Back to Dashboard
						</Button>
					</Link>

					<Link href="/contact">
						<Button size="sm" className="bg-red-700 hover:bg-red-800 text-white font-semibold cursor-pointer">
							Contact Administration
						</Button>
					</Link>
				</CardFooter>
			</Card>
		);
	}

	// --- 4. Server Metadata Error Barrier ---
	if (metaError || !metadata) {
		return (
			<Card className="w-full max-w-xl border-red-800 bg-red-950/40 shadow-xl mx-auto text-slate-100 p-6">
				<div className="flex items-center gap-3">
					<AlertCircle className="h-6 w-6 text-red-400 shrink-0" />
					<div>
						<h3 className="font-bold text-white">Configuration Error</h3>
						<p className="text-xs text-red-300">{metaError || 'Unable to connect to the backend server.'}</p>
					</div>
				</div>
			</Card>
		);
	}

	// --- 5. Active Authenticated Student Exam Configuration Launchpad ---
	return (
		<Card className="w-full max-w-3xl border-slate-800 bg-slate-900/70 backdrop-blur-md shadow-2xl mx-auto text-slate-100">
			{/* Candidate Identity Strip */}
			<div className="bg-slate-950/80 border-b border-slate-800 px-3.5 py-3 sm:px-6 sm:py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-3 rounded-t-xl">
				<div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
					<div className="h-8 w-8 sm:h-9 sm:w-9 rounded-full bg-orange-600/20 text-orange-400 flex items-center justify-center font-bold text-xs sm:text-sm border border-orange-500/30 shrink-0">
						{user.fullName?.charAt(0).toUpperCase() || 'S'}
					</div>
					<div className="min-w-0">
						<div className="text-xs sm:text-sm font-bold text-white flex flex-wrap items-center gap-1.5">
							<span className="truncate">{user.fullName}</span>
							<span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-950 text-emerald-300 border border-emerald-800 shrink-0">
								<CheckCircle2 className="h-3 w-3 mr-1" />
								Active Candidate
							</span>
						</div>
						{user.isPhoneAccount || user.email.endsWith('@student.trailblazer-academy.com') ? (
							<div className="text-[11px] sm:text-xs text-orange-400 font-mono truncate flex items-center gap-1">
								<Phone className="h-3 w-3 shrink-0" />
								<span>{user.phoneNumber || user.email.replace('@student.trailblazer-academy.com', '')}</span>
							</div>
						) : (
							<div className="text-[11px] sm:text-xs text-slate-400 font-mono truncate">{user.email}</div>
						)}
					</div>
				</div>

				<Link href="/student/dashboard" className="text-xs text-orange-400 hover:text-orange-300 flex items-center gap-1 shrink-0 self-start sm:self-auto">
					Dashboard History
					<ChevronRight className="h-3.5 w-3.5" />
				</Link>
			</div>

			<CardContent className="p-3.5 sm:p-8 space-y-4 sm:space-y-6">
				{error && (
					<div className="p-3 sm:p-4 rounded-lg bg-red-950/60 border border-red-800 text-red-300 text-xs flex items-center gap-2">
						<AlertCircle className="h-4 w-4 shrink-0 text-red-400" />
						<span>{error}</span>
					</div>
				)}

				<form onSubmit={handleLaunchExam} className="space-y-4 sm:space-y-6">
					{/* Mode Selector: Full Mock vs Quick Test */}
					<div className="space-y-2">
						<label className="text-xs font-bold uppercase tracking-wider text-slate-300 block">
							Choose Practice Mode
						</label>
						<div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
							<button
								type="button"
								onClick={() => {
									setExamMode('FullMock');
									setError(null);
								}}
								className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${examMode === 'FullMock'
									? 'border-orange-500 bg-orange-950/30 ring-1 ring-orange-500'
									: 'border-slate-800 bg-slate-950/60 hover:bg-slate-900'
									}`}
							>
								<div className="flex items-center justify-between gap-2">
									<span className="text-sm font-bold text-white flex items-center gap-1.5">
										<GraduationCap className="h-4 w-4 text-orange-400" />
										Full Mock Exam
									</span>
									<span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-slate-800 text-slate-300">
										2 Hours
									</span>
								</div>
								<p className="text-[11px] text-slate-400 mt-1">
									Full JAMB UTME simulation with year selection, English + 3 electives, and subject tabs.
								</p>
							</button>

							<button
								type="button"
								onClick={() => {
									setExamMode('QuickTest');
									setError(null);
								}}
								className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${examMode === 'QuickTest'
									? 'border-cyan-500 bg-cyan-950/30 ring-1 ring-cyan-500'
									: 'border-slate-800 bg-slate-950/60 hover:bg-slate-900'
									}`}
							>
								<div className="flex items-center justify-between gap-2">
									<span className="text-sm font-bold text-white flex items-center gap-1.5">
										<Zap className="h-4 w-4 text-cyan-400" />
										Quick Test
									</span>
									<span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-cyan-950 text-cyan-300 border border-cyan-800/60">
										15 / 30 Mins
									</span>
								</div>
								<p className="text-[11px] text-slate-400 mt-1">
									Pick up to 4 subjects freely with mixed random-year questions and fast timed practice.
								</p>
							</button>
						</div>
					</div>

					{examMode === 'QuickTest' ? (
						<>
							{/* Quick Test Step 1: Duration Selector */}
							<div className="space-y-2 pt-2 border-t border-slate-800/80">
								<label className="text-xs font-bold uppercase tracking-wider text-slate-300 block">
									Step 1: Choose Quick Test Duration
								</label>
								<div className="grid grid-cols-2 gap-3">
									<button
										type="button"
										onClick={() => setQuickDuration(15)}
										className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${quickDuration === 15
											? 'border-cyan-500 bg-cyan-950/35 ring-1 ring-cyan-500'
											: 'border-slate-800 bg-slate-950/60 hover:bg-slate-900'
											}`}
									>
										<div className="flex items-center justify-between">
											<span className="text-sm font-extrabold text-white">15 Minutes</span>
											{quickDuration === 15 && <CheckCircle2 className="h-4 w-4 text-cyan-400" />}
										</div>
										<p className="text-[11px] text-slate-400 mt-0.5">
											20 random questions across chosen subjects
										</p>
									</button>

									<button
										type="button"
										onClick={() => setQuickDuration(30)}
										className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${quickDuration === 30
											? 'border-cyan-500 bg-cyan-950/35 ring-1 ring-cyan-500'
											: 'border-slate-800 bg-slate-950/60 hover:bg-slate-900'
											}`}
									>
										<div className="flex items-center justify-between">
											<span className="text-sm font-extrabold text-white">30 Minutes</span>
											{quickDuration === 30 && <CheckCircle2 className="h-4 w-4 text-cyan-400" />}
										</div>
										<p className="text-[11px] text-slate-400 mt-0.5">
											40 random questions across chosen subjects
										</p>
									</button>
								</div>
							</div>

							{/* Quick Test Step 2: Free Subject Selection (Max 4) */}
							<div className="space-y-2.5 sm:space-y-3 pt-2 border-t border-slate-800/80">
								<div className="flex items-center justify-between">
									<label className="text-xs font-bold uppercase tracking-wider text-slate-300 block">
										Step 2: Select Subjects (Max 4)
									</label>
									<span
										className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${quickSubjects.length >= 1
											? 'bg-cyan-950 text-cyan-300 border border-cyan-800'
											: 'bg-slate-800 text-slate-400'
											}`}
									>
										Selected: {quickSubjects.length} / 4
									</span>
								</div>
								<p className="text-[11px] text-slate-400">
									Pick any 1 to 4 subjects freely. Questions are selected randomly across all years and mixed together.
								</p>

								<div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-2.5 pt-1">
									{metadata.subjects.map((subject) => {
										const isSelected = quickSubjects.includes(subject);
										const isDisabled = !isSelected && quickSubjects.length >= 4;

										return (
											<button
												key={subject}
												type="button"
												disabled={isDisabled}
												onClick={() => handleQuickSubjectToggle(subject)}
												className={`p-2.5 sm:p-3 rounded-lg text-xs font-semibold border text-left transition-all cursor-pointer flex items-center justify-between gap-1.5 ${isSelected
													? 'border-cyan-500 bg-cyan-950/30 text-white font-bold ring-1 ring-cyan-500'
													: isDisabled
														? 'border-slate-800/50 bg-slate-950/30 text-slate-600 cursor-not-allowed'
														: 'border-slate-800 bg-slate-950/60 hover:bg-slate-800 text-slate-300 hover:text-white'
													}`}
											>
												<span className="truncate">{subject}</span>
												{isSelected && <CheckCircle2 className="h-3.5 w-3.5 text-cyan-400 shrink-0" />}
											</button>
										);
									})}
								</div>
							</div>

							{/* Quick Test Briefing */}
							<div className="p-3 sm:p-4 rounded-lg bg-slate-950/80 border border-slate-800 text-xs text-slate-300 space-y-1.5 sm:space-y-2">
								<span className="text-[11px] font-bold uppercase tracking-wider text-cyan-400 flex items-center gap-1.5">
									<Zap className="h-3.5 w-3.5" />
									Quick Test Parameters
								</span>
								<ul className="list-disc list-inside space-y-1 text-slate-400 text-[11px]">
									<li>Duration: <strong>{quickDuration} minutes</strong> countdown timer with auto-submission when time expires.</li>
									<li>Questions: <strong>{quickDuration === 30 ? 40 : 20} mixed questions</strong> drawn randomly across all available years from your chosen subject(s).</li>
									<li>Navigation: Streamlined numbered question grid (no subject tabs) with full Q&amp;A review and correct answers immediately after submission.</li>
								</ul>
							</div>

							{/* Submit Launch CTA */}
							<div className="pt-1 sm:pt-2">
								<Button
									type="submit"
									disabled={isLoading || quickSubjects.length < 1}
									className="w-full h-11 sm:h-12 text-sm font-bold bg-cyan-600 hover:bg-cyan-700 text-white shadow-lg shadow-cyan-950/50 transition-all cursor-pointer flex items-center justify-center gap-2"
								>
									{isLoading ? (
										<>
											<Loader2 className="h-4 w-4 animate-spin" />
											Generating Quick Test...
										</>
									) : (
										<>
											<Zap className="h-4 w-4" />
											Start {quickDuration}-Minute Quick Test
											<ArrowRight className="h-4 w-4" />
										</>
									)}
								</Button>
							</div>
						</>
					) : (
						<>
							{/* Target UTME Year Selector */}
							<div className="space-y-1.5 sm:space-y-2 pt-2 border-t border-slate-800/80">
								<label htmlFor="exam-year" className="text-xs font-bold uppercase tracking-wider text-slate-300 block">
									Step 1: Select Target Exam Year
								</label>
								<select
									id="exam-year"
									value={selectedYear}
									onChange={(e) => setSelectedYear(e.target.value)}
									className="w-full h-10 sm:h-11 rounded-lg border border-slate-800 bg-slate-950 px-3 text-xs sm:text-sm text-white focus:outline-none focus:ring-1 focus:ring-orange-500 cursor-pointer font-semibold"
								>
									{metadata.years.map((y) => (
										<option key={y} value={y}>
											{y} JAMB UTME Past Questions
										</option>
									))}
								</select>
							</div>

							{/* Subject Selection */}
							<div className="space-y-2.5 sm:space-y-3 pt-2 border-t border-slate-800/80">
								<div className="flex items-center justify-between">
									<label className="text-xs font-bold uppercase tracking-wider text-slate-300 block">
										Step 2: Choose 3 Elective Subjects
									</label>
									<span
										className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${selectedElectives.length === 3
											? 'bg-emerald-950 text-emerald-300 border border-emerald-800'
											: 'bg-slate-800 text-slate-400'
											}`}
									>
										Selected: {selectedElectives.length} / 3
									</span>
								</div>

								{/* Compulsory Subject Pill */}
								<div className="p-2.5 sm:p-3 rounded-lg border border-emerald-900/60 bg-emerald-950/20 flex items-center justify-between gap-2 text-xs">
									<div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
										<CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
										<span className="font-bold text-white truncate">Use of English</span>
										<span className="text-[11px] text-emerald-300/80 font-medium hidden sm:inline">(Compulsory for all candidates)</span>
									</div>
									<div className="flex items-center gap-1.5 shrink-0">
										<span className="text-[10px] text-emerald-300/80 font-medium sm:hidden">Compulsory</span>
										<span className="text-[10px] uppercase font-bold text-emerald-400 bg-emerald-950 px-2 py-0.5 rounded border border-emerald-800">
											Included
										</span>
									</div>
								</div>

								{/* Elective Grid */}
								<div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-2.5 pt-1">
									{electiveSubjects.map((subject) => {
										const isSelected = selectedElectives.includes(subject);
										const isDisabled = !isSelected && selectedElectives.length >= 3;

										return (
											<button
												key={subject}
												type="button"
												disabled={isDisabled}
												onClick={() => handleElectiveToggle(subject)}
												className={`p-2.5 sm:p-3 rounded-lg text-xs font-semibold border text-left transition-all cursor-pointer flex items-center justify-between gap-1.5 ${isSelected
													? 'border-orange-500 bg-orange-950/30 text-white font-bold ring-1 ring-orange-500'
													: isDisabled
														? 'border-slate-800/50 bg-slate-950/30 text-slate-600 cursor-not-allowed'
														: 'border-slate-800 bg-slate-950/60 hover:bg-slate-800 text-slate-300 hover:text-white'
													}`}
											>
												<span className="truncate">{subject}</span>
												{isSelected && <CheckCircle2 className="h-3.5 w-3.5 text-orange-400 shrink-0" />}
											</button>
										);
									})}
								</div>
							</div>

							{/* Pre-Exam Briefing Box */}
							<div className="p-3 sm:p-4 rounded-lg bg-slate-950/80 border border-slate-800 text-xs text-slate-300 space-y-1.5 sm:space-y-2">
								<span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
									<Clock className="h-3.5 w-3.5 text-orange-400" />
									Examination Instructions &amp; Parameters
								</span>
								<ul className="list-disc list-inside space-y-1 text-slate-400 text-[11px]">
									<li>Duration: <strong>120 minutes (2 Hours)</strong> countdown timer.</li>
									<li>Full JAMB UTME subject combination with subject tabs and detailed performance analytics.</li>
									<li>Answers are securely registered in real-time. Automatic submission occurs if the timer reaches zero.</li>
								</ul>
							</div>

							{/* Submit Launch CTA */}
							<div className="pt-1 sm:pt-2">
								<Button
									type="submit"
									disabled={isLoading || selectedElectives.length !== 3}
									className="w-full h-11 sm:h-12 text-sm font-bold bg-orange-600 hover:bg-orange-700 text-white shadow-lg shadow-orange-950/50 transition-all cursor-pointer flex items-center justify-center gap-2"
								>
									{isLoading ? (
										<>
											<Loader2 className="h-4 w-4 animate-spin" />
											Initializing Exam Session...
										</>
									) : (
										<>
											Launch CBT Exam Simulator
											<ArrowRight className="h-4 w-4" />
										</>
									)}
								</Button>
							</div>
						</>
					)}
				</form>
			</CardContent>
		</Card>
	);
}
