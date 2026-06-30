import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { typstLoader } from '@isomtop/tyhtml-astro';

const blog = defineCollection({
	// Markdown and MDX posts (existing).
	loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			description: z.string(),
			pubDate: z.coerce.date(),
			updatedDate: z.coerce.date().optional(),
			heroImage: z.optional(image()),
		}),
});

const typ = defineCollection({
	// Typst posts (compiled to HTML at build time).
	loader: typstLoader({
		base: './src/content/typ',
		compile: {
			pretty: true,
			bodyOnly: true,
			metadataLabel: 'meta',
        },
        silent: true
	}),
	schema: z.object({
		title: z.string(),
		description: z.string().optional(),
		pubDate: z.coerce.date(),
		tags: z.array(z.string()).default([]),
		draft: z.boolean().default(false),
	}),
});

export const collections = { blog, typ };
