import { useEffect } from 'react';

function upsertMeta(selector: string, attribute: 'name' | 'property', key: string, content: string) {
  let element = document.head.querySelector<HTMLMetaElement>(selector);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.content = content;
}

export function useSeo({ title, description, image, structuredData }: {
  title: string;
  description: string;
  image?: string;
  structuredData?: Record<string, unknown>;
}) {
  useEffect(() => {
    document.title = title;
    upsertMeta('meta[name="description"]', 'name', 'description', description);
    upsertMeta('meta[property="og:title"]', 'property', 'og:title', title);
    upsertMeta('meta[property="og:description"]', 'property', 'og:description', description);
    upsertMeta('meta[property="og:type"]', 'property', 'og:type', structuredData?.['@type'] === 'BlogPosting' ? 'article' : 'website');
    if (image) upsertMeta('meta[property="og:image"]', 'property', 'og:image', image);

    let schema = document.head.querySelector<HTMLScriptElement>('script[data-lexclaws-schema]');
    if (structuredData) {
      if (!schema) {
        schema = document.createElement('script');
        schema.type = 'application/ld+json';
        schema.dataset.lexclawsSchema = 'true';
        document.head.appendChild(schema);
      }
      schema.text = JSON.stringify(structuredData);
    }
  }, [title, description, image, structuredData]);
}
