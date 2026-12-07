import Link from 'next/link';
import {
	Award,
	ArrowRight,
	BookOpen,
	CheckCircle2,
	GraduationCap,
	MapPin,
	Monitor,
	PhoneCall,
	Sparkles,
	Trophy,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ExamFlyerPreview } from '@/components/exam-flyer-preview';
import {
	EXAM_PROMO_CONTACT,
	TOP_2026_UTME_SCORERS,
} from '@/lib/exam-promo-config';

interface ExamPromoSectionProps {
	flyerUrl?: string;
}

export function ExamPromoSection({ flyerUrl }: ExamPromoSectionProps) {
	const pathways = [
		{
			title: 'O-Level Intensive (WAEC / NECO / GCE)',
			description:
				'Master core Sciences, Arts & Commercial subjects with practical lab coaching and past-question mastery.',
			icon: BookOpen,
			badge: 'O-Level Track',
		},
		{
			title: 'A-Level & Direct Entry (JUPEB / IJMB)',
			description:
				'Fast-track 200-Level university admission with structured A-Level lectures and admission support.',
			icon: GraduationCap,
			badge: 'A-Level Track',
		},
		{
			title: '2027 JAMB / UTME Registration & Prep',
			description:
				'Guided 2027 JAMB registration, weekly evaluation tests, and monthly mocks built for 300+ scores.',
			icon: Award,
			badge: '2027 UTME',
		},
		{
			title: 'FREE Hands-On CBT Training',
			description:
				'Practice. Prepare. Excel! Enjoy free CBT training in our conducive computer lab to eliminate exam anxiety.',
			icon: Monitor,
			badge: 'FREE CBT',
		},
	];

	return (
		<section className="relative overflow-hidden bg-slate-900 py-16 lg:py-24 text-white">
			{/* Background Subtle Gradient Accents */}
			<div className="absolute -top-24 -left-24 h-96 w-96 rounded-full bg-primary/20 blur-3xl pointer-events-none" />
			<div className="absolute -bottom-24 -right-24 h-96 w-96 rounded-full bg-orange-600/20 blur-3xl pointer-events-none" />

			<div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
				{/* Top 2-Column Campaign Spotlight with Official Flyer */}
				<div className="grid gap-10 lg:grid-cols-12 lg:items-center">
					<div className="lg:col-span-7 space-y-6">
						<span className="inline-flex items-center gap-2 rounded-full border border-orange-500/30 bg-orange-500/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-orange-400">
							<Sparkles className="h-3.5 w-3.5 animate-pulse" />
							2027 JAMB Registration Is Now Ongoing
						</span>

						<h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl text-white leading-tight">
							Free CBT Practice,{' '}
							<span className="bg-gradient-to-r from-orange-400 to-amber-300 bg-clip-text text-transparent">
								O-Level &amp; A-Level
							</span>{' '}
							Exam Coaching
						</h2>

						<p className="text-base sm:text-lg text-slate-300 leading-relaxed">
							Get hands-on CBT training in a conducive environment alongside intensive, affordable coaching for{' '}
							<strong className="text-white">O-Level (WAEC, NECO, GCE)</strong>,{' '}
							<strong className="text-white">A-Level (JUPEB, IJMB)</strong>, and{' '}
							<strong className="text-white">2027 JAMB UTME</strong>.
						</p>

						<div className="grid gap-2.5 sm:grid-cols-2 text-xs sm:text-sm text-slate-200">
							<div className="flex items-center gap-2">
								<CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
								<span>FREE CBT Training &amp; Mock Simulations</span>
							</div>
							<div className="flex items-center gap-2">
								<CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
								<span>2027 JAMB Registration &amp; Admission Support</span>
							</div>
							<div className="flex items-center gap-2">
								<CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
								<span>Weekly Tests &amp; Monthly Mock Exams</span>
							</div>
							<div className="flex items-center gap-2">
								<CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
								<span>Affordable Tuition Across All Tracks</span>
							</div>
						</div>

						{/* 2026 Proven UTME Top Scorers Strip */}
						<div className="rounded-xl border border-amber-500/25 bg-slate-800/70 p-4">
							<div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-300 mb-2.5">
								<Trophy className="h-4 w-4 text-amber-400" />
								<span>Our 2026 Top 5 UTME Scores</span>
							</div>
							<div className="flex flex-wrap gap-2">
								{TOP_2026_UTME_SCORERS.map((student) => (
									<div
										key={student.rank}
										className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900/90 px-2.5 py-1 text-xs"
									>
										<span className="font-bold text-amber-400">#{student.rank}</span>
										<span className="font-medium text-slate-200">{student.name}</span>
										<span className="font-extrabold text-white">{student.score}</span>
									</div>
								))}
							</div>
						</div>

						{/* Info Pills */}
						<div className="flex flex-wrap gap-3 text-xs font-semibold text-slate-200">
							<div className="flex items-center gap-2 rounded-full bg-slate-800/80 px-3.5 py-2 border border-slate-700">
								<MapPin className="h-3.5 w-3.5 text-orange-400 shrink-0" />
								<span>{EXAM_PROMO_CONTACT.address}</span>
							</div>
							<div className="flex items-center gap-2 rounded-full bg-slate-800/80 px-3.5 py-2 border border-slate-700">
								<PhoneCall className="h-3.5 w-3.5 text-orange-400 shrink-0" />
								<span>
									{EXAM_PROMO_CONTACT.primaryPhone} / {EXAM_PROMO_CONTACT.secondaryPhone}
								</span>
							</div>
						</div>
					</div>

					<div className="lg:col-span-5">
						<ExamFlyerPreview flyerUrl={flyerUrl} compact />
					</div>
				</div>

				{/* 4 Pathway Cards */}
				<div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
					{pathways.map((item) => {
						const Icon = item.icon;
						return (
							<Link
								key={item.badge}
								href="/exam-coaching"
								className="group relative flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-800/50 p-6 backdrop-blur-xs transition-all duration-300 hover:-translate-y-1 hover:border-orange-500/50 hover:bg-slate-800 hover:shadow-xl hover:shadow-orange-500/10"
							>
								<div>
									<div className="flex items-center justify-between">
										<div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-500/10 text-orange-400 border border-orange-500/20 group-hover:scale-110 transition-transform">
											<Icon className="h-6 w-6" />
										</div>
										<span className="rounded-md bg-slate-700/80 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-300">
											{item.badge}
										</span>
									</div>

									<h3 className="mt-5 text-lg font-bold text-white group-hover:text-orange-400 transition-colors">
										{item.title}
									</h3>

									<p className="mt-2 text-xs sm:text-sm text-slate-400 leading-relaxed">
										{item.description}
									</p>
								</div>

								<div className="mt-6 pt-4 border-t border-slate-700/50 flex items-center gap-2 text-xs font-semibold text-orange-400 group-hover:translate-x-1 transition-transform">
									<span>Explore coaching details</span>
									<ArrowRight className="h-3.5 w-3.5" />
								</div>
							</Link>
						);
					})}
				</div>

				{/* Conversion CTA Bar */}
				<div className="mt-12 rounded-2xl bg-gradient-to-r from-orange-600 via-amber-600 to-orange-700 p-8 text-center sm:flex sm:items-center sm:justify-between sm:text-left shadow-2xl">
					<div>
						<h3 className="text-xl font-bold text-white sm:text-2xl">
							{EXAM_PROMO_CONTACT.tagline}
						</h3>
						<p className="mt-1 text-sm text-orange-100">
							Start your 2027 JAMB registration, Free CBT training, and affordable O-Level or A-Level classes today.
						</p>
					</div>

					<div className="mt-6 flex flex-col sm:flex-row gap-3 sm:mt-0 shrink-0">
						<Button
							asChild
							className="w-full sm:w-auto bg-white text-orange-700 hover:bg-slate-100 font-bold px-6 py-3 rounded-lg shadow-md cursor-pointer transition-transform hover:scale-105"
						>
							<Link href="/exam-coaching">Full Program &amp; Flyer</Link>
						</Button>

						<Button
							asChild
							className="w-full sm:w-auto bg-slate-900 text-white hover:bg-slate-950 font-bold px-6 py-3 rounded-lg shadow-md cursor-pointer transition-transform hover:scale-105"
						>
							<Link href="/register">Register Now</Link>
						</Button>
					</div>
				</div>
			</div>
		</section>
	);
}
