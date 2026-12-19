import { useEffect } from 'react';
import { getPageMeta, renderHeadTags } from './meta';

// Keeps <title>, description, canonical, social tags and page schema in step
// with the current route when visitors move around the site without a reload.
export default function useDocumentMeta(pathname) {
  useEffect(() => {
    if (typeof document === 'undefined') return;
    const meta = getPageMeta(pathname);
    document.title = meta.title;
    document.head.querySelectorAll('[data-page-meta]').forEach((el) => el.remove());
    const html = renderHeadTags(meta).replace(/<title>[\s\S]*?<\/title>/, '');
    document.head.insertAdjacentHTML('beforeend', html);
  }, [pathname]);
}
