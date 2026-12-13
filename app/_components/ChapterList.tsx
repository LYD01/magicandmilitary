import Link from "next/link";

import { CHAPTERS } from "@constants";

type ChapterListProps = {
	/** Slugs that should render as chapter links (published + readable content). */
	linkableSlugs: readonly string[];
};

export function ChapterList({ linkableSlugs }: ChapterListProps) {
	const linkable = new Set(linkableSlugs);

	return (
		<section
			className="w-full max-w-md px-4 sm:px-6"
			aria-labelledby="chapters-heading"
		>
			<h2 id="chapters-heading" className="sr-only">
				Chapters
			</h2>
			<ol className="list-inside list-decimal space-y-2 text-center text-base leading-relaxed sm:text-lg">
				{CHAPTERS.map((chapter) => (
					<li key={chapter.slug}>
						{linkable.has(chapter.slug) ? (
							<Link className="link-classic" href={`/${chapter.slug}`}>
								{chapter.label}
							</Link>
						) : (
							<span>
								{chapter.label}{" "}
								<span className="text-foreground/75">(Coming soon)</span>
							</span>
						)}
					</li>
				))}
			</ol>
		</section>
	);
}
