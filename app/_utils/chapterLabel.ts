const CHAPTER_PREFIX = /^Chapter \d+:\s*/;

/** Reader page heading — the story title without the "Chapter N:" list prefix. */
export function chapterReaderTitle(label: string): string {
	return label.replace(CHAPTER_PREFIX, "");
}
