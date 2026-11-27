import { useEffect } from 'react';

export default function Seo({ title, description }) {
  useEffect(() => {
    document.title = `${title} | Aryan Gupta`;
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute('content', description);
  }, [title, description]);
  return null;
}
