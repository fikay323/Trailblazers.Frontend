export interface ExamPromoPathway {
	id: string;
	category: 'O-Level' | 'A-Level' | 'UTME / JAMB' | 'CBT Practice';
	title: string;
	subtitle: string;
	badge: string;
	colorClasses: string;
	badgeClasses: string;
	highlights: string[];
}

export interface TopUtmeScorer {
	rank: number;
	name: string;
	score: number;
}

export interface ExamPromoFaq {
	question: string;
	answer: string;
}

export interface ExamPromoContactInfo {
	primaryPhone: string;
	secondaryPhone: string;
	whatsappUrl: string;
	address: string;
	motto: string;
	tagline: string;
}

export const EXAM_COACHING_FLYER_PATH = '/images/exam-coaching-flyer.jpg';

export const EXAM_PROMO_CONTACT: ExamPromoContactInfo = {
	primaryPhone: '08165999425',
	secondaryPhone: '08034227817',
	whatsappUrl:
		'https://wa.me/2348165999425?text=Hello%20Trailblazer%20Academy,%20I%20would%20like%20to%20inquire%20about%202027%20JAMB%20Registration,%20Free%20CBT,%20O-Level%20and%20A-Level%20coaching.',
	address: 'Opposite Ajorosun Garden City, Beside Central Mosque, Odo-Oba along Moniya–Iseyin Road, Ibadan',
	motto: 'Honesty, Integrity and Excellence Is Our Hallmark!',
	tagline: 'Your admission journey begins with us!',
};

export const TOP_2026_UTME_SCORERS: TopUtmeScorer[] = [
	{ rank: 1, name: 'Ayomiposi', score: 305 },
	{ rank: 2, name: 'Oluwasemilore', score: 300 },
	{ rank: 3, name: 'Taofeeqoh', score: 300 },
	{ rank: 4, name: 'Splendid', score: 297 },
	{ rank: 5, name: 'Success', score: 290 },
];

export const EXAM_PROMO_SERVICES: string[] = [
	'2027 JAMB Registration Guidance',
	'Free CBT Training and Practice',
	'Admission Support & Course Advisory',
	'Professional Guidance and Support',
	'Weekly Evaluation Tests',
	'Monthly Mock Examinations',
	'O-Level, A-Level & UTME Preparation for Outstanding Results',
];

export const EXAM_PROMO_PATHWAYS: ExamPromoPathway[] = [
	{
		id: 'o-level',
		category: 'O-Level',
		title: 'O-Level Intensive Coaching',
		subtitle: 'WAEC, NECO & GCE Candidates',
		badge: 'O-Level Mastery',
		colorClasses: 'from-amber-500/10 to-orange-500/10 border-amber-500/20',
		badgeClasses: 'bg-amber-500/10 text-amber-600 dark:text-amber-400',
		highlights: [
			'Full syllabus coverage for WAEC, NECO & GCE (May/June & Nov/Dec)',
			'Core Sciences, Commercial & Arts classes taught by subject specialists',
			'Hands-on Science practicals, essay writing & structured past-question drills',
			'Affordable tuition designed to support families without sacrificing quality',
		],
	},
	{
		id: 'a-level',
		category: 'A-Level',
		title: 'A-Level & Direct Entry Prep',
		subtitle: 'JUPEB & IJMB Programmes',
		badge: '200-Level Entry',
		colorClasses: 'from-purple-500/10 to-indigo-500/10 border-purple-500/20',
		badgeClasses: 'bg-purple-500/10 text-purple-600 dark:text-purple-400',
		highlights: [
			'Gain 200-Level Direct Entry admission into top Nigerian universities',
			'Structured JUPEB & IJMB coaching across Science, Management & Humanities',
			'Dedicated academic mentorship, university placement & admission support',
			'Affordable, flexible enrollment plans for post-secondary candidates',
		],
	},
	{
		id: 'utme-jamb',
		category: 'UTME / JAMB',
		title: '2027 JAMB / UTME Registration & Prep',
		subtitle: 'Score 290–300+ With Strategy',
		badge: 'Registration Ongoing',
		colorClasses: 'from-orange-500/10 to-red-500/10 border-orange-500/20',
		badgeClasses: 'bg-orange-500/10 text-orange-600 dark:text-orange-400',
		highlights: [
			'Step-by-step 2027 JAMB registration support & correct subject combination checks',
			'Weekly tests and monthly mock exams mirroring real JAMB difficulty',
			'Proven blueprint that produced multiple 290–305 UTME scorers in 2026',
			'Focused time-management and topic-by-topic mastery at an affordable rate',
		],
	},
	{
		id: 'free-cbt',
		category: 'CBT Practice',
		title: 'FREE Hands-On CBT Training',
		subtitle: 'Practice. Prepare. Excel!',
		badge: 'FREE CBT Access',
		colorClasses: 'from-emerald-500/10 to-cyan-500/10 border-emerald-500/20',
		badgeClasses: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
		highlights: [
			'Free hands-on CBT training in a calm, conducive computer laboratory',
			'Real exam-interface simulation so you conquer computer anxiety early',
			'Instant performance analytics and targeted speed-building drills',
			'Open guidance from CBT instructors for beginners and repeat candidates',
		],
	},
];

export const EXAM_PROMO_FAQS: ExamPromoFaq[] = [
	{
		question: 'Is the CBT training and practice really free?',
		answer:
			'Yes! As highlighted on our campaign flyer, Trailblazer Academy provides FREE hands-on CBT training and practice in a conducive environment so candidates can master computer navigation, speed, and exam confidence.',
	},
	{
		question: 'Which O-Level and A-Level exams do you coach students for?',
		answer:
			'Our O-Level classes prepare candidates thoroughly for WAEC, NECO, and GCE, while our A-Level tracks cover JUPEB and IJMB for 200-Level Direct Entry university admission — alongside intensive 2027 JAMB/UTME preparation.',
	},
	{
		question: 'Can you assist with 2027 JAMB registration and admission guidance?',
		answer:
			'Yes. We provide complete 2027 JAMB registration guidance, subject combination counseling, admission support, weekly tests, and monthly mock examinations to keep every candidate on track.',
	},
	{
		question: 'Are tuition and coaching fees affordable?',
		answer:
			'Yes! Our exam coaching programmes are structured to be highly affordable for students and parents, with quality instruction, weekly assessments, and free CBT access included. Contact or visit our Moniya campus for enrollment details.',
	},
	{
		question: 'Where is Trailblazer Academy located and how can I make enquiries?',
		answer:
			'We are located Opposite Ajorosun Garden City, Beside Central Mosque, Odo-Oba along Moniya–Iseyin Road, Ibadan. You can call or WhatsApp 08165999425 or 08034227817, or register online directly.',
	},
];
