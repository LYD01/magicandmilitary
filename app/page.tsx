import { BookmarkList, ChapterList, SiteFooter, TitleHero } from "@components";
import { IMAGES_ENABLED } from "@constants";
import {
	getLinkableChapterSlugs,
	getPublishedChapters,
} from "@/lib/publishedChapters";

export default async function Home() {
	const chapters = await getPublishedChapters();
	const linkableSlugs = await getLinkableChapterSlugs();

	return (
		<div className="flex min-h-full flex-1 flex-col bg-canvas">
			<main className="flex flex-1 flex-col items-center px-4 pb-6 pt-4 sm:px-6 sm:pt-6">
				<div className="flex w-full max-w-4xl flex-col items-center gap-12 sm:gap-14 md:gap-16">
					<TitleHero />
					{IMAGES_ENABLED ? (
						<BookmarkList
							chapters={chapters.map(({ slug, label, pageCount }) => ({
								slug,
								label,
								pageCount,
							}))}
						/>
					) : null}
					<ChapterList linkableSlugs={linkableSlugs} />
				</div>
			</main>
			<SiteFooter />
		</div>
	);
}
