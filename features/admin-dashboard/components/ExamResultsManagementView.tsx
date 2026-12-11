'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import {
	Search,
	RefreshCw,
	Zap,
	GraduationCap,
	Clock,
	Calendar,
	Eye,
	AlertCircle,
	Phone,
	FileText
} from 'lucide-react';
import {
	AdminExamResultsResponse,
	getAdminExamResults
} from '@/core/services/adminService';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { DataPagination } from '@/components/ui/DataPagination';

interface ExamResultsManagementViewProps {
	apiKey: string;
}

type ResultModeTab = 'QuickTest' | 'FullMock' | 'All';

export function ExamResultsManagementView({ apiKey }: ExamResultsManagementViewProps) {
	const [modeTab, setModeTab] = useState<ResultModeTab>('QuickTest');
	const [searchInput, setSearchInput] = useState('');
	const [searchTerm, setSearchTerm] = useState('');
	const [page, setPage] = useState(1);
	const [pageSize, setPageSize] = useState(15);

	const [data, setData] = useState<AdminExamResultsResponse | null>(null);
	const [isLoading, setIsLoading] = useState(true);
	const [error, setError] = useState<string | null>(null);

	const fetchResults = useCallback(async () => {
		setIsLoading(true);
		setError(null);
		try {
			const res = await getAdminExamResults(
				{
					mode: modeTab,
					search: searchTerm,
					page,
					pageSize
				},
				apiKey
			);
			setData(res);
		} catch (err: unknown) {
			const msg = err instanceof Error ? err.message : 'Failed to load exam results.';
			setError(msg);
		} finally {
			setIsLoading(false);
		}
	}, [apiKey, modeTab, searchTerm, page, pageSize]);

	useEffect(() => {
		fetchResults();
	}, [fetchResults]);

	// Debounce search input
	useEffect(() => {
		const timer = setTimeout(() => {
			setSearchTerm(searchInput);
			setPage(1);
		}, 300);
		return () => clearTimeout(timer);
	}, [searchInput]);

	const items = data?.items ?? [];

	return (
		<div className="space-y-6">
			{/* Top Summary KPI Cards: Main Mock Exams vs Quick Tests */}
			<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
				<Card className="border-slate-800 bg-slate-900/50">
					<CardContent className="p-4">
						<div className="flex items-center justify-between">
							<span className="text-[11px] font-bold uppercase tracking-wider text-cyan-400">
								Quick Tests Taken
							</span>
							<Zap className="h-4 w-4 text-cyan-400" />
						</div>
						<div className="text-2xl font-black text-white mt-1.5">
							{data?.quickTestCount ?? 0}
						</div>
						<p className="text-[11px] text-slate-400 mt-0.5">15m &amp; 30m timed drills</p>
					</CardContent>
				</Card>

				<Card className="border-slate-800 bg-slate-900/50">
					<CardContent className="p-4">
						<div className="flex items-center justify-between">
							<span className="text-[11px] font-bold uppercase tracking-wider text-cyan-300">
								Quick Test Avg
							</span>
							<Zap className="h-4 w-4 text-cyan-300" />
						</div>
						<div className="text-2xl font-black text-cyan-400 mt-1.5">
							{data?.quickTestAveragePercentage ?? 0}%
						</div>
						<p className="text-[11px] text-slate-400 mt-0.5">Across all quick tests</p>
					</CardContent>
				</Card>

				<Card className="border-slate-800 bg-slate-900/50">
					<CardContent className="p-4">
						<div className="flex items-center justify-between">
							<span className="text-[11px] font-bold uppercase tracking-wider text-orange-400">
								Main Mock Exams
							</span>
							<GraduationCap className="h-4 w-4 text-orange-400" />
						</div>
						<div className="text-2xl font-black text-white mt-1.5">
							{data?.fullMockCount ?? 0}
						</div>
						<p className="text-[11px] text-slate-400 mt-0.5">Full 2-hour JAMB simulations</p>
					</CardContent>
				</Card>

				<Card className="border-slate-800 bg-slate-900/50">
					<CardContent className="p-4">
						<div className="flex items-center justify-between">
							<span className="text-[11px] font-bold uppercase tracking-wider text-emerald-400">
								Main Mock Avg
							</span>
							<GraduationCap className="h-4 w-4 text-emerald-400" />
						</div>
						<div className="text-2xl font-black text-emerald-400 mt-1.5">
							{data?.fullMockAveragePercentage ?? 0}%
						</div>
						<p className="text-[11px] text-slate-400 mt-0.5">Across full mock sessions</p>
					</CardContent>
				</Card>
			</div>

			{/* Filter Controls: Segregated Mode Tabs + Search */}
			<div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
				<div className="flex rounded-lg border border-slate-800 p-1 bg-slate-900/80 self-start">
					<button
						type="button"
						onClick={() => {
							setModeTab('QuickTest');
							setPage(1);
						}}
						className={`px-3.5 py-1.5 text-xs font-bold rounded-md flex items-center gap-1.5 transition-colors cursor-pointer ${
							modeTab === 'QuickTest'
								? 'bg-cyan-600/20 text-cyan-300 border border-cyan-500/40'
								: 'text-slate-400 hover:text-white'
						}`}
					>
						<Zap className="h-3.5 w-3.5" />
						Quick Tests ({data?.quickTestCount ?? 0})
					</button>
					<button
						type="button"
						onClick={() => {
							setModeTab('FullMock');
							setPage(1);
						}}
						className={`px-3.5 py-1.5 text-xs font-bold rounded-md flex items-center gap-1.5 transition-colors cursor-pointer ${
							modeTab === 'FullMock'
								? 'bg-orange-600/20 text-orange-300 border border-orange-500/40'
								: 'text-slate-400 hover:text-white'
						}`}
					>
						<GraduationCap className="h-3.5 w-3.5" />
						Main Mock Exams ({data?.fullMockCount ?? 0})
					</button>
					<button
						type="button"
						onClick={() => {
							setModeTab('All');
							setPage(1);
						}}
						className={`px-3.5 py-1.5 text-xs font-bold rounded-md transition-colors cursor-pointer ${
							modeTab === 'All'
								? 'bg-slate-800 text-white'
								: 'text-slate-400 hover:text-white'
						}`}
					>
						All ({(data?.quickTestCount ?? 0) + (data?.fullMockCount ?? 0)})
					</button>
				</div>

				<div className="flex items-center gap-2 w-full md:w-auto">
					<div className="relative flex-1 md:w-72">
						<Search className="h-4 w-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
						<Input
							placeholder="Search student, phone, or subject..."
							value={searchInput}
							onChange={(e) => setSearchInput(e.target.value)}
							className="pl-9 border-slate-800 bg-slate-900/80 text-white placeholder-slate-500 text-xs h-9"
						/>
					</div>
					<Button
						variant="outline"
						size="sm"
						onClick={fetchResults}
						className="border-slate-800 bg-slate-900 text-slate-300 hover:bg-slate-800 cursor-pointer h-9"
					>
						<RefreshCw className={`h-4 w-4 ${isLoading ? 'animate-spin' : ''}`} />
					</Button>
				</div>
			</div>

			{error && (
				<Alert variant="destructive" className="border-red-800 bg-red-950/50 text-red-300">
					<AlertCircle className="h-4 w-4" />
					<AlertDescription>{error}</AlertDescription>
				</Alert>
			)}

			{/* Results Table */}
			<Card className="border-slate-800 bg-slate-900/40 backdrop-blur-sm">
				<CardContent className="p-0">
					{isLoading ? (
						<div className="py-16 text-center text-slate-400">
							<RefreshCw className="h-6 w-6 animate-spin mx-auto mb-2 text-cyan-400" />
							<p className="text-sm">Loading completed test submissions...</p>
						</div>
					) : items.length === 0 ? (
						<div className="py-16 text-center text-slate-400 px-4">
							<FileText className="h-10 w-10 mx-auto mb-2.5 text-slate-600" />
							<p className="text-base font-semibold text-slate-300">
								{modeTab === 'QuickTest'
									? 'No Quick Test results found.'
									: modeTab === 'FullMock'
										? 'No Main Mock Exam results found.'
										: 'No exam results found.'}
							</p>
							<p className="text-xs text-slate-500 mt-1">
								{searchTerm
									? 'Try clearing your search query.'
									: 'Completed student test submissions will appear here automatically.'}
							</p>
						</div>
					) : (
						<>
							<div className="overflow-x-auto">
								<table className="w-full text-left text-sm">
									<thead className="bg-slate-950/80 text-xs font-semibold uppercase text-slate-400 border-b border-slate-800">
										<tr>
											<th className="py-3.5 px-4 sm:px-6">Student</th>
											<th className="py-3.5 px-4">Test Mode &amp; Subjects</th>
											<th className="py-3.5 px-4 text-center">Score</th>
											<th className="py-3.5 px-4 text-center">Percentage</th>
											<th className="py-3.5 px-4">Completed At</th>
											<th className="py-3.5 px-4 sm:px-6 text-right">Q&amp;A Review</th>
										</tr>
									</thead>
									<tbody className="divide-y divide-slate-800/60">
										{items.map((item) => {
											const isQuick = item.examMode.toLowerCase() === 'quicktest';
											const isPassing = item.percentage >= 50;
											const displayContact = item.isPhoneAccount
												? item.studentPhoneNumber ||
													item.studentEmail.replace('@student.trailblazer-academy.com', '')
												: item.studentEmail;

											return (
												<tr key={item.sessionId} className="hover:bg-slate-800/30 transition-colors">
													<td className="py-4 px-4 sm:px-6">
														<div className="font-semibold text-white truncate max-w-[200px]">
															{item.studentName}
														</div>
														<div className="text-xs text-slate-400 font-mono truncate max-w-[220px] flex items-center gap-1">
															{item.isPhoneAccount && (
																<Phone className="h-3 w-3 text-orange-400 shrink-0" />
															)}
															<span>{displayContact}</span>
														</div>
													</td>
													<td className="py-4 px-4">
														<div className="flex items-center gap-2">
															{isQuick ? (
																<span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase bg-cyan-950 text-cyan-300 border border-cyan-800/70">
																	<Zap className="h-3 w-3" />
																	Quick Test · {item.durationMinutes}m
																</span>
															) : (
																<span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase bg-orange-950 text-orange-300 border border-orange-800/70">
																	<Calendar className="h-3 w-3" />
																	Main Mock · {item.targetYear}
																</span>
															)}
														</div>
														{item.selectedSubjects && item.selectedSubjects.length > 0 && (
															<div className="text-[11px] text-slate-400 mt-1 truncate max-w-xs">
																{item.selectedSubjects.join(', ')}
															</div>
														)}
													</td>
													<td className="py-4 px-4 text-center font-mono font-bold text-slate-200">
														{item.totalScore} / {item.totalQuestions}
													</td>
													<td className="py-4 px-4 text-center">
														<span
															className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-extrabold ${
																isPassing
																	? 'bg-emerald-950 text-emerald-400 border border-emerald-800'
																	: 'bg-red-950 text-red-400 border border-red-800'
															}`}
														>
															{item.percentage}%
														</span>
													</td>
													<td className="py-4 px-4 text-xs text-slate-400 whitespace-nowrap">
														<div className="flex items-center gap-1.5">
															<Clock className="h-3.5 w-3.5 text-slate-500" />
															{new Date(item.completedAt).toLocaleString()}
														</div>
													</td>
													<td className="py-4 px-4 sm:px-6 text-right">
														<Link href={`/admin/results/${item.sessionId}`}>
															<Button
																variant="outline"
																size="sm"
																className="border-slate-700 bg-slate-900 text-slate-200 hover:bg-slate-800 hover:text-white text-xs cursor-pointer"
															>
																<Eye className="h-3.5 w-3.5 mr-1.5 text-cyan-400" />
																Review Q&amp;A
															</Button>
														</Link>
													</td>
												</tr>
											);
										})}
									</tbody>
								</table>
							</div>

							{data && data.totalCount > pageSize && (
								<div className="p-4 border-t border-slate-800">
									<DataPagination
										currentPage={page}
										totalPages={Math.max(1, Math.ceil(data.totalCount / pageSize))}
										totalCount={data.totalCount}
										pageSize={pageSize}
										onPageChange={setPage}
										onPageSizeChange={(newSize) => {
											setPageSize(newSize);
											setPage(1);
										}}
									/>
								</div>
							)}
						</>
					)}
				</CardContent>
			</Card>
		</div>
	);
}
