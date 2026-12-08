import {
	CONTACT_EMAIL,
	COPYRIGHT_YEAR,
	SITE_TITLE,
	SOCIAL_LINKS,
	getSupportHref,
} from "@constants";

function SocialIcon({ name }: { name: string }) {
	switch (name) {
		case "X":
			return (
				<svg
					aria-hidden="true"
					className="h-6 w-6"
					fill="currentColor"
					viewBox="0 0 24 24"
				>
					<path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
				</svg>
			);
		case "Instagram":
			return (
				<svg
					aria-hidden="true"
					className="h-6 w-6"
					fill="currentColor"
					viewBox="0 0 24 24"
				>
					<path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
				</svg>
			);
		case "TikTok":
			return (
				<svg
					aria-hidden="true"
					className="h-6 w-6"
					fill="currentColor"
					viewBox="0 0 24 24"
				>
					<path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.38 1.04-.45 1.58-.14 1.33.96 2.49 2.27 2.59 1.07.06 2.1-.31 2.84-1.06.59-.58.99-1.35 1.11-2.16.06-.47.09-.94.1-1.42.01-2.96 0-5.92.02-8.88z" />
				</svg>
			);
		case "Mail":
			return (
				<svg
					aria-hidden="true"
					className="h-6 w-6"
					fill="currentColor"
					viewBox="0 0 24 24"
				>
					<path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z" />
				</svg>
			);
		default:
			return null;
	}
}

const iconLinkClassName =
	"inline-flex min-h-11 min-w-11 items-center justify-center rounded-sm text-foreground/80 transition-colors hover:text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground";

export function SiteFooter() {
	return (
		<footer className="mt-auto w-full px-4 pt-10 pb-2.5 sm:px-6">
			<p className="mb-4 text-center">
				<a
					className="link-classic inline-flex items-center gap-2 py-2"
					href={getSupportHref("footer")}
					rel="noopener noreferrer"
					target="_blank"
				>
					<span>Support the story</span>
					<span className="sr-only"> (opens in a new tab)</span>
					<svg
						aria-hidden="true"
						className="h-4 w-4 shrink-0 text-red-700 dark:text-red-400"
						fill="currentColor"
						viewBox="0 0 24 24"
					>
						<path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
					</svg>
				</a>
			</p>
			<nav aria-label="Social media">
				<ul className="flex flex-wrap items-center justify-center gap-6">
					{SOCIAL_LINKS.map((link) => (
						<li key={link.name}>
							<a
								className={iconLinkClassName}
								href={link.href}
								rel="noopener noreferrer"
								target="_blank"
							>
								<span className="sr-only">{link.name}</span>
								<SocialIcon name={link.name} />
							</a>
						</li>
					))}
					<li>
						<a className={iconLinkClassName} href={`mailto:${CONTACT_EMAIL}`}>
							<span className="sr-only">Email {CONTACT_EMAIL}</span>
							<SocialIcon name="Mail" />
						</a>
					</li>
				</ul>
			</nav>
			<p className="mt-3 text-center text-sm text-foreground">
				© {COPYRIGHT_YEAR} {SITE_TITLE}. All rights reserved.
			</p>
			<p hidden>
				<a
					href="https://icons8.com/icon/zPzvtPRxYIfS/magic-crystal-ball"
					rel="noopener noreferrer"
					target="_blank"
				>
					Magic
				</a>{" "}
				icon by{" "}
				<a href="https://icons8.com" rel="noopener noreferrer" target="_blank">
					Icons8
				</a>
			</p>
		</footer>
	);
}
