'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Download, Expand, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
	Dialog,
	DialogContent,
	DialogHeader,
	DialogTitle,
	DialogDescription,
} from '@/components/ui/dialog';
import { EXAM_COACHING_FLYER_PATH } from '@/lib/exam-promo-config';

interface ExamFlyerPreviewProps {
	flyerUrl?: string;
	compact?: boolean;
}

export function ExamFlyerPreview({ flyerUrl, compact = false }: ExamFlyerPreviewProps) {
	const [isOpen, setIsOpen] = useState(false);
	const resolvedSrc = flyerUrl || EXAM_COACHING_FLYER_PATH;

	return (
		<>
			<div className="group relative rounded-2xl border border-orange-500/30 bg-slate-900/90 p-2.5 sm:p-3 shadow-2xl shadow-orange-950/40 backdrop-blur-sm">
				<div className="flex items-center justify-between px-1.5 pb-2 text-xs text-slate-300">
					<span className="inline-flex items-center gap-1.5 font-semibold text-amber-300">
						<Sparkles className="h-3.5 w-3.5" />
						Official 2027 Admissions Flyer
					</span>
					<button
						type="button"
						onClick={() => setIsOpen(true)}
						className="inline-flex items-center gap-1 rounded-md bg-slate-800 px-2 py-1 text-[11px] font-medium text-slate-200 hover:bg-slate-700 hover:text-white transition-colors cursor-pointer"
					>
						<Expand className="h-3 w-3" />
						<span>Enlarge</span>
					</button>
				</div>

				<button
					type="button"
					onClick={() => setIsOpen(true)}
					className="relative block w-full overflow-hidden rounded-xl border border-slate-800 bg-slate-950 cursor-zoom-in focus:outline-none focus:ring-2 focus:ring-orange-500"
					aria-label="Open full size campaign flyer"
				>
					<Image
						src={resolvedSrc}
						alt="Trailblazer Academy 2027 JAMB Registration, Free CBT Training, and O-Level & A-Level Exam Coaching Flyer"
						width={900}
						height={1024}
						priority={!compact}
						className={`w-full h-auto object-contain transition-transform duration-300 group-hover:scale-[1.01] ${
							compact ? 'max-h-[420px]' : 'max-h-[540px]'
						}`}
					/>
				</button>

				<div className="mt-2.5 flex items-center justify-between gap-2 px-1">
					<span className="text-[11px] text-slate-400">
						Click flyer to zoom or save for reference
					</span>
					<a
						href={resolvedSrc}
						download="Trailblazer-Academy-2027-JAMB-CBT-Flyer.jpg"
						className="inline-flex items-center gap-1.5 rounded-lg bg-orange-600/15 hover:bg-orange-600/25 border border-orange-500/30 px-2.5 py-1 text-[11px] font-semibold text-orange-300 transition-colors"
					>
						<Download className="h-3 w-3" />
						<span>Save Flyer</span>
					</a>
				</div>
			</div>

			<Dialog open={isOpen} onOpenChange={setIsOpen}>
				<DialogContent className="max-w-2xl bg-slate-950 border-slate-800 text-slate-100 flex flex-col max-h-[85vh] p-4 sm:p-6">
					<DialogHeader className="shrink-0 border-b border-slate-800 pb-3">
						<DialogTitle className="text-base sm:text-lg font-bold text-white">
							2027 JAMB Registration &amp; Free CBT Campaign Flyer
						</DialogTitle>
						<DialogDescription className="text-xs text-slate-400">
							Trailblazer Academy &amp; Edukonsult — O-Level, A-Level &amp; UTME Exam Coaching
						</DialogDescription>
					</DialogHeader>

					<div className="flex-1 overflow-y-auto custom-scrollbar min-h-0 py-2">
						<div className="overflow-hidden rounded-xl border border-slate-800 bg-slate-900">
							<Image
								src={resolvedSrc}
								alt="Trailblazer Academy 2027 JAMB Registration and Free CBT Flyer"
								width={1080}
								height={1228}
								className="w-full h-auto object-contain"
							/>
						</div>
					</div>

					<div className="shrink-0 flex justify-end gap-2 border-t border-slate-800 pt-3">
						<Button
							asChild
							size="sm"
							className="bg-orange-600 hover:bg-orange-700 text-white font-semibold cursor-pointer"
						>
							<a
								href={resolvedSrc}
								download="Trailblazer-Academy-2027-JAMB-CBT-Flyer.jpg"
							>
								<Download className="mr-1.5 h-4 w-4" />
								Download Flyer
							</a>
						</Button>
					</div>
				</DialogContent>
			</Dialog>
		</>
	);
}
