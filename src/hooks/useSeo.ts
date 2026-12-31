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
  const schemaJson = structuredData ? JSON.stringify(structuredData) : null;
  const pageType = structuredData?.['@type'] === 'BlogPosting' ? 'article' : 'website';

  useEffect(() => {
    document.title = title;
    upsertMeta('meta[name="description"]', 'name', 'description', description);
    upsertMeta('meta[property="og:title"]', 'property', 'og:title', title);
    upsertMeta('meta[property="og:description"]', 'property', 'og:description', description);
    upsertMeta('meta[property="og:type"]', 'property', 'og:type', pageType);
    if (image) upsertMeta('meta[property="og:image"]', 'property', 'og:image', image);
    else document.head.querySelector('meta[property="og:image"]')?.remove();

    let schema = document.head.querySelector<HTMLScriptElement>('script[data-lexclaws-schema]');
    if (schemaJson) {
      if (!schema) {
        schema = document.createElement('script');
        schema.type = 'application/ld+json';
        schema.dataset.lexclawsSchema = 'true';
        document.head.appendChild(schema);
      }
      schema.text = schemaJson;
    } else {
      schema?.remove();
    }
  }, [title, description, image, pageType, schemaJson]);
}
