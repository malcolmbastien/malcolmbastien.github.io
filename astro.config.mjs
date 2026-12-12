// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import { unified } from '@astrojs/markdown-remark';
import remarkDirective from 'remark-directive';
import { remarkCallouts } from './src/lib/remark-callouts.mjs';
import { remarkDraftContainer } from './src/lib/remark-draft.mjs';
import { remarkWikiLinks } from './src/lib/remark-wiki-links.mjs';
import { remarkLinkDistinction } from './src/lib/remark-link-distinction.mjs';
import { remarkHashtags } from './src/lib/remark-hashtags.mjs';
import { remarkAssetShortcuts } from './src/lib/remark-asset-shortcuts.mjs';
import { remarkGallery } from './src/lib/remark-gallery.mjs';
import { rehypeOptimizeImages } from './src/lib/rehype-optimize-images.mjs';

// https://astro.build/config
export default defineConfig({
	// Astro 7 defaults to JSX-style whitespace stripping, which joins words
	// around inline elements in this site's templates. Keep Astro 6 behavior.
	compressHTML: true,
	site: 'https://malcolmbastien.com',
	base: '/',
	integrations: [sitemap()],
	prefetch: {
		prefetchAll: true,
		defaultStrategy: 'hover'
	},
	markdown: {
		processor: unified({
			remarkPlugins: [remarkDirective, remarkDraftContainer, remarkCallouts, remarkWikiLinks, remarkLinkDistinction, remarkHashtags, remarkAssetShortcuts, remarkGallery],
			rehypePlugins: [rehypeOptimizeImages],
		}),
	},
	vite: {
		plugins: [tailwindcss()]
	},
	build: {
		format: 'directory'
	}
});
