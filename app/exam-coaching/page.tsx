import type { Metadata } from 'next';
import Link from 'next/link';
import {
	ArrowRight,
	Award,
	BookOpen,
	Calendar,
	CheckCircle2,
	Clock,
	GraduationCap,
	HelpCircle,
	MapPin,
	Monitor,
	PhoneCall,
	ShieldCheck,
	Sparkles,
	Trophy,
	Users,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ExamFlyerPreview } from '@/components/exam-flyer-preview';
import { getSiteAssets } from '@/core/services/siteAssetService';
import {
	EXAM_COACHING_FLYER_PATH,
	EXAM_PROMO_CONTACT,
	EXAM_PROMO_FAQS,
	EXAM_PROMO_PATHWAYS,
	EXAM_PROMO_SERVICES,
	TOP_2026_UTME_SCORERS,
} from '@/lib/exam-promo-config';

export async function generateMetadata(): Promise<Metadata> {
	let ogImageUrl = EXAM_COACHING_FLYER_PATH;
	let ogAlt = 'Trailblazer Academy 2027 JAMB Registration, Free CBT, O-Level & A-Level Exam Coaching Flyer';
	try {
		const assets = await getSiteAssets('seo');
		const match = assets.find((a) => a.key === 'seo.og.exam_coaching');
		if (match?.imageUrl && !match.imageUrl.endsWith('/trailblazer.jpg')) {
			ogImageUrl = match.imageUrl;
			if (match.altText) ogAlt = match.altText;
		}
	} catch {
		ogImageUrl = EXAM_COACHING_FLYER_PATH;
	}

	return {
		title: '2027 JAMB Registration, Free CBT, O-Level & A-Level Coaching | Trailblazer Academy',
		description:
			'2027 JAMB registration is ongoing at Trailblazer Academy, Moniya, Ibadan. Enjoy FREE CBT training plus affordable O-Level (WAEC, NECO, GCE) and A-Level (JUPEB, IJMB) coaching.',
		alternates: {
			canonical: 'https://trailblazer-academy.com/exam-coaching',
		},
		openGraph: {
			type: 'website',
			locale: 'en_NG',
			url: 'https://trailblazer-academy.com/exam-coaching',
			siteName: 'Trailblazer Academy & Edukonsult',
			title: '2027 JAMB Registration & FREE CBT | O-Level & A-Level Exam Coaching',
			description:
				'Practice. Prepare. Excel! Get free hands-on CBT training, 2027 JAMB registration support, and affordable O-Level (WAEC/NECO/GCE) & A-Level (JUPEB/IJMB) coaching in Moniya, Ibadan.',
			images: [
				{
					url: ogImageUrl,
					width: 1080,
					height: 1228,
					alt: ogAlt,
				},
			],
		},
		twitter: {
			card: 'summary_large_image',
			title: '2027 JAMB Registration & FREE CBT Coaching – Trailblazer Academy',
			description:
				'Free CBT training + affordable O-Level (WAEC, NECO, GCE), A-Level (JUPEB, IJMB) & UTME prep in Moniya, Ibadan.',
			images: [ogImageUrl],
		},
	};
}

const pathwayIcons = {
	'o-level': BookOpen,
	'a-level': GraduationCap,
	'utme-jamb': Award,
	'free-cbt': Monitor,
} as const;

export default async function ExamCoachingPage() {
	let flyerUrl = EXAM_COACHING_FLYER_PATH;
	try {
		const assets = await getSiteAssets('seo');
		const flyerAsset = assets.find((a) => a.key === 'seo.og.exam_coaching');
		if (flyerAsset?.imageUrl && !flyerAsset.imageUrl.endsWith('/trailblazer.jpg')) {
			flyerUrl = flyerAsset.imageUrl;
		}
	} catch {
		flyerUrl = EXAM_COACHING_FLYER_PATH;
	}

	const jsonLd = {
		'@context': 'https://schema.org',
		'@type': 'EducationalOccupationalProgram',
		name: '2027 JAMB Registration, Free CBT, O-Level & A-Level Exam Coaching',
		description:
			'Intensive and affordable coaching for O-Level (WAEC, NECO, GCE), A-Level (JUPEB, IJMB), and 2027 JAMB/UTME candidates with FREE hands-on CBT training in Moniya, Ibadan.',
		url: 'https://trailblazer-academy.com/exam-coaching',
		provider: {
			'@type': 'EducationalOrganization',
			name: 'Trailblazer Academy & Edukonsult',
			url: 'https://trailblazer-academy.com',
			telephone: '+2348165999425',
			address: {
				'@type': 'PostalAddress',
				streetAddress: 'Opposite Ajorosun Garden City, Beside Central Mosque, Odo-Oba along Moniya-Iseyin Road',
				addressLocality: 'Ibadan',
				addressRegion: 'Oyo State',
				addressCountry: 'NG',
			},
		},
	};

	return (
		<div className="flex min-h-screen flex-col bg-background">
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
			/>

			<main className="flex-1">
				{/* Hero Section with Flyer */}
				<section className="relative overflow-hidden bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 py-14 sm:py-20 text-white">
					<div className="absolute top-1/4 left-1/2 -translate-x-1/2 h-96 w-[600px] rounded-full bg-orange-600/15 blur-3xl pointer-events-none" />

					<div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
						<div className="grid gap-12 lg:grid-cols-12 lg:items-center">
							<div className="lg:col-span-7 text-center lg:text-left">
								<span className="inline-flex items-center gap-2 rounded-full border border-orange-500/30 bg-orange-500/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-orange-400 shadow-xs">
									<Sparkles className="h-3.5 w-3.5 animate-pulse" />
									2027 JAMB Registration Is Now Ongoing
								</span>

								<h1 className="mt-5 text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl text-white leading-tight">
									FREE CBT Practice,{' '}
									<span className="bg-gradient-to-r from-orange-400 via-amber-300 to-orange-500 bg-clip-text text-transparent">
										O-Level &amp; A-Level
									</span>{' '}
									Coaching
								</h1>

								<p className="mt-3 text-sm font-semibold italic text-amber-300">
									&ldquo;{EXAM_PROMO_CONTACT.motto}&rdquo;
								</p>

								<p className="mt-5 text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl mx-auto lg:mx-0">
									Practice. Prepare. Excel! Get hands-on <strong className="text-white">FREE CBT training</strong> in a conducive environment alongside intensive, <strong className="text-white">affordable coaching</strong> for <strong className="text-white">O-Level (WAEC, NECO, GCE)</strong>, <strong className="text-white">A-Level (JUPEB, IJMB)</strong>, and <strong className="text-white">2027 JAMB / UTME</strong>.
								</p>

								{/* Quick Details Badges */}
								<div className="mt-7 flex flex-wrap items-center justify-center lg:justify-start gap-3 text-xs sm:text-sm font-semibold text-slate-200">
									<div className="flex items-center gap-2 rounded-xl bg-slate-800/90 px-4 py-2.5 border border-slate-700">
										<Monitor className="h-4 w-4 text-emerald-400" />
										<span>FREE CBT Access</span>
									</div>
									<div className="flex items-center gap-2 rounded-xl bg-slate-800/90 px-4 py-2.5 border border-slate-700">
										<Calendar className="h-4 w-4 text-orange-400" />
										<span>Weekly Tests &amp; Monthly Mocks</span>
									</div>
									<div className="flex items-center gap-2 rounded-xl bg-slate-800/90 px-4 py-2.5 border border-slate-700">
										<ShieldCheck className="h-4 w-4 text-amber-400" />
										<span>Affordable Tuition</span>
									</div>
								</div>

								{/* Action Buttons */}
								<div className="mt-9 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
									<Link href="/register" className="w-full sm:w-auto">
										<Button className="w-full sm:w-auto bg-primary hover:bg-orange-600 text-white font-bold text-base px-8 py-6 rounded-xl shadow-lg transition-transform hover:scale-105 cursor-pointer">
											<span>Enroll / Register Now</span>
											<ArrowRight className="ml-2 h-5 w-5" />
										</Button>
									</Link>

									<a
										href={EXAM_PROMO_CONTACT.whatsappUrl}
										target="_blank"
										rel="noopener noreferrer"
										className="w-full sm:w-auto"
									>
										<Button
											variant="outline"
											className="w-full sm:w-auto border-slate-700 bg-slate-800/80 hover:bg-slate-800 text-white font-semibold text-base px-8 py-6 rounded-xl cursor-pointer"
										>
											<PhoneCall className="mr-2 h-5 w-5 text-emerald-400" />
											<span>WhatsApp Admissions</span>
										</Button>
									</a>
								</div>
							</div>

							{/* Right Column: Official Flyer */}
							<div className="lg:col-span-5">
								<ExamFlyerPreview flyerUrl={flyerUrl} />
							</div>
						</div>
					</div>
				</section>

				{/* Proven 2026 UTME Top Scorers Showcase */}
				<section className="border-y border-border bg-card py-12">
					<div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
						<div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
							<div className="max-w-md">
								<span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
									<Trophy className="h-3.5 w-3.5" />
									Proven Results
								</span>
								<h2 className="mt-2 text-2xl font-bold text-foreground sm:text-3xl">
									Our 2026 Top 5 UTME Scores
								</h2>
								<p className="mt-1.5 text-sm text-muted-foreground">
									Consistent excellence powered by weekly tests, monthly mock exams, and dedicated CBT lab drills.
								</p>
							</div>

							<div className="grid grid-cols-2 sm:grid-cols-5 gap-3 flex-1">
								{TOP_2026_UTME_SCORERS.map((scorer) => (
									<div
										key={scorer.rank}
										className="rounded-xl border border-amber-500/30 bg-gradient-to-b from-amber-500/10 to-orange-500/5 p-3.5 text-center shadow-xs"
									>
										<div className="text-[11px] font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
											Rank #{scorer.rank}
										</div>
										<div className="mt-1 text-2xl font-extrabold text-foreground">
											{scorer.score}
										</div>
										<div className="mt-0.5 text-xs font-semibold text-muted-foreground truncate">
											{scorer.name}
										</div>
									</div>
								))}
							</div>
						</div>
					</div>
				</section>

				{/* O-Level, A-Level & JAMB Coaching Pathways */}
				<section className="py-16 lg:py-24 bg-slate-50 dark:bg-slate-900/50">
					<div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
						<div className="text-center max-w-3xl mx-auto">
							<span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
								O-Level &bull; A-Level &bull; UTME
							</span>
							<h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
								Comprehensive Exam Coaching Tracks
							</h2>
							<p className="mt-4 text-muted-foreground text-base">
								Whether preparing for O-Level (WAEC, NECO, GCE), A-Level Direct Entry (JUPEB, IJMB), or the 2027 JAMB UTME, every programme combines expert instruction, Free CBT practice, and affordable fees.
							</p>
						</div>

						<div className="mt-12 grid gap-8 md:grid-cols-2">
							{EXAM_PROMO_PATHWAYS.map((pathway) => {
								const Icon =
									pathwayIcons[pathway.id as keyof typeof pathwayIcons] || BookOpen;
								return (
									<div
										key={pathway.id}
										className={`relative overflow-hidden rounded-2xl border bg-card p-8 shadow-xs transition-all duration-300 hover:shadow-md hover:-translate-y-1 ${pathway.colorClasses}`}
									>
										<div className="flex items-center justify-between gap-3">
											<div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary shrink-0">
												<Icon className="h-6 w-6" />
											</div>
											<span
												className={`rounded-full px-3 py-1 text-xs font-bold ${pathway.badgeClasses}`}
											>
												{pathway.badge}
											</span>
										</div>

										<h3 className="mt-6 text-xl font-bold text-foreground">
											{pathway.title}
										</h3>
										<p className="mt-1 text-xs font-semibold uppercase tracking-wider text-primary">
											{pathway.subtitle}
										</p>

										<ul className="mt-5 space-y-3">
											{pathway.highlights.map((item, idx) => (
												<li
													key={idx}
													className="flex items-start gap-3 text-sm text-muted-foreground"
												>
													<CheckCircle2 className="h-5 w-5 text-emerald-500 shrink-0 mt-0.5" />
													<span>{item}</span>
												</li>
											))}
										</ul>
									</div>
								);
							})}
						</div>
					</div>
				</section>

				{/* Services Included & Enquiries Summary */}
				<section className="py-16 lg:py-24">
					<div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
						<div className="grid gap-12 lg:grid-cols-2 lg:items-center">
							<div>
								<span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
									What Every Student Gets
								</span>
								<h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
									Our Services Include
								</h2>
								<p className="mt-4 text-muted-foreground leading-relaxed">
									From initial 2027 JAMB registration to university admission clearance, we mentor each student at an affordable tuition rate without hidden costs.
								</p>

								<ul className="mt-6 grid gap-3 sm:grid-cols-2">
									{EXAM_PROMO_SERVICES.map((service) => (
										<li
											key={service}
											className="flex items-start gap-2.5 rounded-xl border border-border/80 bg-card p-3.5 text-sm font-medium text-foreground shadow-2xs"
										>
											<CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
											<span>{service}</span>
										</li>
									))}
								</ul>

								<div className="mt-8 grid gap-4 sm:grid-cols-2">
									<div className="flex gap-3">
										<div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-orange-500/10 text-orange-600">
											<Users className="h-5 w-5" />
										</div>
										<div>
											<h4 className="font-bold text-sm text-foreground">
												Experienced Tutors
											</h4>
											<p className="mt-0.5 text-xs text-muted-foreground">
												Dedicated lecturers and subject specialists across Sciences, Arts &amp; Commercial.
											</p>
										</div>
									</div>

									<div className="flex gap-3">
										<div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-orange-500/10 text-orange-600">
											<Monitor className="h-5 w-5" />
										</div>
										<div>
											<h4 className="font-bold text-sm text-foreground">
												Conducive CBT Hall
											</h4>
											<p className="mt-0.5 text-xs text-muted-foreground">
												Practical computer testing sessions included free of charge.
											</p>
										</div>
									</div>
								</div>
							</div>

							{/* Enquiries & Campus Address Card */}
							<div className="rounded-3xl border border-border/80 bg-card p-8 shadow-xl relative overflow-hidden">
								<h3 className="text-2xl font-bold text-foreground">
									Campus Location &amp; Enquiries
								</h3>
								<p className="mt-2 text-sm text-muted-foreground">
									Visit our Moniya campus or reach our admissions desk directly by phone or WhatsApp.
								</p>

								<div className="mt-7 space-y-4 text-sm">
									<div className="flex items-start gap-3 rounded-xl bg-slate-50 dark:bg-slate-900 p-4 border border-border/50">
										<PhoneCall className="h-5 w-5 text-primary shrink-0 mt-0.5" />
										<div>
											<span className="font-semibold text-foreground block">
												For More Enquiries
											</span>
											<div className="mt-1 flex flex-wrap items-center gap-2 font-mono font-bold text-primary">
												<a href="tel:08165999425" className="hover:underline">
													{EXAM_PROMO_CONTACT.primaryPhone}
												</a>
												<span className="text-muted-foreground">/</span>
												<a href="tel:08034227817" className="hover:underline">
													{EXAM_PROMO_CONTACT.secondaryPhone}
												</a>
											</div>
										</div>
									</div>

									<div className="flex items-start gap-3 rounded-xl bg-slate-50 dark:bg-slate-900 p-4 border border-border/50">
										<MapPin className="h-5 w-5 text-primary shrink-0 mt-0.5" />
										<div>
											<span className="font-semibold text-foreground block">
												Campus Address
											</span>
											<span className="text-muted-foreground">
												{EXAM_PROMO_CONTACT.address}
											</span>
										</div>
									</div>

									<div className="flex items-start gap-3 rounded-xl bg-slate-50 dark:bg-slate-900 p-4 border border-border/50">
										<Clock className="h-5 w-5 text-primary shrink-0 mt-0.5" />
										<div>
											<span className="font-semibold text-foreground block">
												Tuition &amp; Enrollment
											</span>
											<span className="text-muted-foreground">
												Highly affordable tuition for O-Level, A-Level &amp; UTME classes — with FREE CBT practice included.
											</span>
										</div>
									</div>
								</div>

								<div className="mt-8 pt-6 border-t border-border flex flex-col sm:flex-row gap-3">
									<Link href="/register" className="flex-1">
										<Button className="w-full bg-primary hover:bg-orange-600 text-white font-bold py-3 rounded-xl cursor-pointer">
											Register Online Now
										</Button>
									</Link>
									<a
										href={EXAM_PROMO_CONTACT.whatsappUrl}
										target="_blank"
										rel="noopener noreferrer"
										className="flex-1"
									>
										<Button
											variant="outline"
											className="w-full font-semibold py-3 rounded-xl cursor-pointer"
										>
											Chat on WhatsApp
										</Button>
									</a>
								</div>
							</div>
						</div>
					</div>
				</section>

				{/* FAQs */}
				<section className="py-16 lg:py-24 bg-slate-50 dark:bg-slate-900/50">
					<div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
						<div className="text-center">
							<span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
								<HelpCircle className="h-3.5 w-3.5" />
								Frequently Asked Questions
							</span>
							<h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
								Questions From Students &amp; Parents
							</h2>
						</div>

						<div className="mt-12 space-y-4">
							{EXAM_PROMO_FAQS.map((faq, index) => (
								<div
									key={index}
									className="rounded-2xl border border-border bg-card p-6 shadow-xs"
								>
									<h4 className="text-base font-bold text-foreground">
										{faq.question}
									</h4>
									<p className="mt-2 text-sm text-muted-foreground leading-relaxed">
										{faq.answer}
									</p>
								</div>
							))}
						</div>
					</div>
				</section>

				{/* Final CTA Banner */}
				<section className="bg-gradient-to-r from-orange-600 via-amber-600 to-orange-700 py-16 text-white text-center">
					<div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
						<h2 className="text-3xl font-extrabold sm:text-4xl">
							{EXAM_PROMO_CONTACT.tagline}
						</h2>
						<p className="mt-4 text-base sm:text-lg text-orange-100 max-w-2xl mx-auto">
							2027 JAMB registration is now ongoing. Join our affordable O-Level, A-Level, and UTME classes with FREE CBT training today.
						</p>
						<div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
							<Link href="/register">
								<Button className="w-full sm:w-auto bg-white text-orange-700 hover:bg-slate-100 font-extrabold text-base px-8 py-6 rounded-xl cursor-pointer shadow-lg hover:scale-105 transition-transform">
									Register For Exam Coaching
								</Button>
							</Link>
							<Link href="/contact">
								<Button
									variant="outline"
									className="w-full sm:w-auto border-white text-white bg-white/10 hover:scale-105 font-bold text-base px-8 py-6 rounded-xl cursor-pointer"
								>
									Contact Admissions Team
								</Button>
							</Link>
						</div>
					</div>
				</section>
			</main>
		</div>
	);
}
