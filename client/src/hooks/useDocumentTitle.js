import { useEffect } from 'react';

const DEFAULT_TITLE = 'Ishika Sinha | Full-Stack & AI Developer — The Idea Observatory';

export function useDocumentTitle(title, description) {
  useEffect(() => {
    document.title = title ? `${title} | Ishika Sinha` : DEFAULT_TITLE;

    if (description) {
      let meta = document.querySelector('meta[name="description"]');
      if (meta) meta.setAttribute('content', description);
    }

    return () => {
      document.title = DEFAULT_TITLE;
    };
  }, [title, description]);
}
