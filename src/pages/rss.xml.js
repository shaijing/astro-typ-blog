import { getCollection } from 'astro:content';
import rss from '@astrojs/rss';
import { SITE_DESCRIPTION, SITE_TITLE } from '../consts';

export async function GET(context) {
	const mdPosts = await getCollection('blog');
	const typPosts = await getCollection('typ', ({ data }) => !data.draft);

	const mdItems = mdPosts.map((post) => ({
		title: post.data.title,
		description: post.data.description,
		pubDate: post.data.pubDate,
		link: `/blog/${post.id}/`,
	}));

	const typItems = typPosts.map((post) => ({
		title: post.data.title,
		description: post.data.description ?? '',
		pubDate: post.data.pubDate,
		link: `/typ/${post.id}/`,
	}));

	// Most recent first.
	const items = [...mdItems, ...typItems].sort(
		(a, b) => b.pubDate.valueOf() - a.pubDate.valueOf(),
	);

	return rss({
		title: SITE_TITLE,
		description: SITE_DESCRIPTION,
		site: context.site,
		items,
	});
}
