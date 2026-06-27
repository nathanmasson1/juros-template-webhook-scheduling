import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';
import { isPostPublic } from '../lib/postVisibility';
import { readData } from '../lib/readData';

export async function GET(context: APIContext) {
  const posts = await getCollection('blog', ({ data }) => isPostPublic(data));
  const site = readData('siteConfig.json', {
    name: 'Juros mais baixos no Brasil',
    description: 'Guias sobre juros, crédito, empréstimos, financiamento, dívidas e educação financeira.',
  });

  return rss({
    title: site.name,
    description: site.description,
    site: context.site!,
    items: posts
      .sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf())
      .map((post) => ({
        title: post.data.title,
        pubDate: post.data.pubDate,
        description: post.data.description,
        link: `/${post.id}/`,
      })),
    customData: '<language>pt-br</language>',
  });
}
