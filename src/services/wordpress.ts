import axios from 'axios';
import { BlogPost } from '../types';

interface WordPressPostResponse {
  id: number;
  slug: string;
  date: string;
  title: { rendered: string };
  excerpt: { rendered: string };
  content: { rendered: string };
  _embedded?: {
    'wp:term'?: Array<Array<{ name: string }>>;
    'wp:featuredmedia'?: Array<{
      source_url?: string;
      alt_text?: string;
      media_details?: {
        sizes?: Record<string, { source_url?: string }>;
      };
    }>;
  };
}

const configuredSiteUrl = import.meta.env.VITE_WORDPRESS_SITE_URL?.trim();

// Accept either a site root or a full wp-json URL so setup is forgiving.
const apiBaseUrl = configuredSiteUrl
  ?.replace(/\/$/, '')
  .replace(/\/wp-json(?:\/wp\/v2)?$/, '');

const client = apiBaseUrl
  ? axios.create({
      baseURL: `${apiBaseUrl}/wp-json/wp/v2`,
      timeout: 10000,
    })
  : null;

export const isWordPressConfigured = Boolean(client);

function htmlToText(html: string) {
  if (typeof document === 'undefined') return html.replace(/<[^>]*>/g, '');
  const element = document.createElement('div');
  element.innerHTML = html;
  return (element.textContent || '').replace(/\u00a0/g, ' ').trim();
}

function htmlToArticleText(html: string) {
  if (typeof document === 'undefined') return htmlToText(html);
  const element = document.createElement('div');
  element.innerHTML = html;

  // textContent drops <br>, which would run separate lines together.
  element.querySelectorAll('br').forEach((lineBreak) => {
    lineBreak.replaceWith(lineBreak.closest('h1, h2, h3, h4, h5, h6, li') ? ' ' : '\n');
  });

  // Preserve useful reading structure while keeping untrusted WordPress HTML out
  // of the React render tree.
  element.querySelectorAll('h1, h2, h3, h4, h5, h6').forEach((heading) => {
    heading.before(`\n\n## ${heading.textContent?.trim() || ''}\n\n`);
    heading.remove();
  });
  element.querySelectorAll('li').forEach((item) => {
    item.before(`\n* ${item.textContent?.trim() || ''}`);
    item.remove();
  });
  element.querySelectorAll('p, blockquote, pre').forEach((block) => {
    block.before(`\n\n${block.textContent?.trim() || ''}\n\n`);
    block.remove();
  });

  return (element.textContent || '')
    .replace(/\u00a0/g, ' ')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

function toBlogPost(post: WordPressPostResponse): BlogPost {
  const terms = post._embedded?.['wp:term']?.flat() ?? [];
  const category = terms[0]?.name || 'Legal Updates';
  const content = htmlToArticleText(post.content.rendered);
  const words = content.split(/\s+/).filter(Boolean).length;
  const featuredMedia = post._embedded?.['wp:featuredmedia']?.[0];
  const coverImage = featuredMedia?.media_details?.sizes?.large?.source_url
    || featuredMedia?.media_details?.sizes?.medium_large?.source_url
    || featuredMedia?.source_url;

  return {
    id: post.slug || String(post.id),
    title: htmlToText(post.title.rendered),
    excerpt: htmlToText(post.excerpt.rendered),
    category,
    date: new Intl.DateTimeFormat('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    }).format(new Date(post.date)),
    publishedAt: post.date,
    readTime: `${Math.max(1, Math.ceil(words / 200))} min read`,
    content,
    coverImage,
    coverImageAlt: featuredMedia?.alt_text || htmlToText(post.title.rendered),
  };
}

function getClient() {
  if (!client) {
    throw new Error('WordPress is not configured. Add VITE_WORDPRESS_SITE_URL to your .env file.');
  }
  return client;
}

export interface WordPressPostsPage {
  posts: BlogPost[];
  totalPages: number;
}

export async function fetchWordPressPosts(page = 1): Promise<WordPressPostsPage> {
  const response = await getClient().get<WordPressPostResponse[]>('/posts', {
    params: { _embed: true, per_page: 6, page, status: 'publish', orderby: 'date', order: 'desc' },
  });
  return {
    posts: response.data.map(toBlogPost),
    totalPages: Number(response.headers['x-wp-totalpages'] || 1),
  };
}

export async function fetchWordPressPost(slug: string): Promise<BlogPost | null> {
  const response = await getClient().get<WordPressPostResponse[]>('/posts', {
    params: { _embed: true, slug, status: 'publish' },
  });
  return response.data[0] ? toBlogPost(response.data[0]) : null;
}

export function getWordPressErrorMessage(error: unknown) {
  if (axios.isAxiosError(error)) {
    if (error.response?.status === 401 || error.response?.status === 403) {
      return 'WordPress did not allow this request. Check that the posts endpoint is public.';
    }
    if (error.code === 'ECONNABORTED') return 'WordPress took too long to respond. Please try again.';
  }
  return 'Unable to load articles from WordPress right now. Please try again shortly.';
}
