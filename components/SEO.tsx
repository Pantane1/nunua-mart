import React, { useEffect } from 'react';
import { SEOMetadata } from '../types';

interface SEOProps extends SEOMetadata {
  jsonLd?: object;
}

const SEO: React.FC<SEOProps> = ({ title, description, keywords, jsonLd }) => {
  useEffect(() => {
    document.title = `${title} | Nunua Supermarket`;

    // Helper to update or create meta tag
    const setMetaTag = (name: string, content: string) => {
      let element = document.querySelector(`meta[name="${name}"]`);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute('name', name);
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };

    setMetaTag('description', description);
    if (keywords) {
      setMetaTag('keywords', keywords);
    }

    // JSON-LD injection
    if (jsonLd) {
      let script = document.querySelector('script[type="application/ld+json"]');
      if (!script) {
        script = document.createElement('script');
        script.setAttribute('type', 'application/ld+json');
        document.head.appendChild(script);
      }
      script.textContent = JSON.stringify(jsonLd);
    }

    return () => {
        // Cleanup if needed, though usually overwriting is fine for SPAs
    }
  }, [title, description, keywords, jsonLd]);

  return null;
};

export default SEO;
