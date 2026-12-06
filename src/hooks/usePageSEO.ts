import { useEffect } from 'react';

interface PageSEOProps {
  title: string;
  description: string;
}

export function usePageSEO({ title, description }: PageSEOProps) {
  useEffect(() => {
    document.title = title;

    const updateMeta = (selector: string, attribute: string, content: string) => {
      let el = document.querySelector<HTMLMetaElement>(selector);
      if (!el) {
        el = document.createElement('meta');
        const [attrName, attrValue] = attribute.split('=');
        el.setAttribute(attrName, attrValue);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    updateMeta('meta[name="description"]', 'name=description', description);
    updateMeta('meta[property="og:title"]', 'property=og:title', title);
    updateMeta('meta[property="og:description"]', 'property=og:description', description);
    updateMeta('meta[name="twitter:title"]', 'name=twitter:title', title);
    updateMeta('meta[name="twitter:description"]', 'name=twitter:description', description);

    const canonicalUrl = window.location.origin + window.location.pathname;
    updateMeta('meta[property="og:url"]', 'property=og:url', canonicalUrl);

    let canonicalLink = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', canonicalUrl);
  }, [title, description]);
}
