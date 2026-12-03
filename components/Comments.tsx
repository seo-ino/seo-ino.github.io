'use client';

import { useEffect, useRef } from 'react';
import { site } from '@/site.config';

export default function Comments() {
  const ref = useRef<HTMLDivElement>(null);
  const { repo, repoId, category, categoryId } = site.giscus;

  useEffect(() => {
    const el = ref.current;
    if (!el || !repoId || !categoryId) return;
    const script = document.createElement('script');
    script.src = 'https://giscus.app/client.js';
    script.async = true;
    script.crossOrigin = 'anonymous';
    const attrs: Record<string, string> = {
      'data-repo': repo,
      'data-repo-id': repoId,
      'data-category': category,
      'data-category-id': categoryId,
      'data-mapping': 'pathname',
      'data-strict': '0',
      'data-reactions-enabled': '1',
      'data-emit-metadata': '0',
      'data-input-position': 'top',
      'data-theme': 'preferred_color_scheme',
      'data-lang': 'fa',
    };
    Object.entries(attrs).forEach(([k, v]) => script.setAttribute(k, v));
    el.appendChild(script);
    return () => {
      el.innerHTML = '';
    };
  }, [repo, repoId, category, categoryId]);

  if (!repoId || !categoryId) return null;
  return (
    <section aria-labelledby="comments-title" style={{ marginTop: '3rem' }}>
      <h2 id="comments-title" className="section-title">نظرات</h2>
      <div ref={ref} />
    </section>
  );
}
