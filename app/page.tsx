import { ExamPromoBanner } from "@/components/exam-promo-banner"
import { ExamPromoSection } from "@/components/exam-promo-section"
import { Hero, HeroSlide, defaultSlides } from "@/components/hero"
import { ExamPreparation } from "@/components/exam-preparation"
import { Advantages } from "@/components/advantages"
import { Testimonials } from "@/components/testimonials"
import { getSiteAssets } from "@/core/services/siteAssetService"
import { EXAM_COACHING_FLYER_PATH } from "@/lib/exam-promo-config"

export default async function HomePage() {
	let heroSlides: HeroSlide[] = defaultSlides;
	let flyerUrl = EXAM_COACHING_FLYER_PATH;
	try {
		const [assets, seoAssets] = await Promise.all([
			getSiteAssets('home'),
			getSiteAssets('seo')
		]);
		if (assets && assets.length > 0) {
			heroSlides = assets.map((a, i) => ({
				id: a.sortOrder || i + 1,
				label: a.title || defaultSlides[i]?.label || `Facility ${i + 1}`,
				description: a.caption || defaultSlides[i]?.description || '',
				image: a.imageUrl || defaultSlides[i]?.image || '/images/image-1.jpeg'
			}));
		}
		const flyerAsset = seoAssets?.find((a) => a.key === 'seo.og.exam_coaching');
		if (flyerAsset?.imageUrl && !flyerAsset.imageUrl.endsWith('/trailblazer.jpg')) {
			flyerUrl = flyerAsset.imageUrl;
		}
	} catch {
		heroSlides = defaultSlides;
	}

	return (
		<div className="flex min-h-screen flex-col">
			<main className="flex-1">
				{/* 2027 JAMB, O-Level & A-Level Announcement Banner */}
				<ExamPromoBanner />

				<Hero slides={heroSlides} />

				{/* 2027 JAMB, Free CBT, O-Level & A-Level Feature Section */}
				<ExamPromoSection flyerUrl={flyerUrl} />

				<ExamPreparation />
				<Advantages />
				<Testimonials />
			</main>
		</div>
	);
}
