import { useEffect, useRef } from 'react';
import { getPageMeta, renderHeadTags } from './meta';

// Keeps <title>, description, canonical, social tags and page schema in step
// with the current route when visitors move around the site without a reload.
export default function useDocumentMeta(pathname) {
  const isFirstLoad = useRef(true);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    const meta = getPageMeta(pathname);
    document.title = meta.title;
    document.head.querySelectorAll('[data-page-meta]').forEach((el) => el.remove());
    const html = renderHeadTags(meta).replace(/<title>[\s\S]*?<\/title>/, '');
    document.head.insertAdjacentHTML('beforeend', html);

    // Google Analytics: the first page view is sent by the tag in index.html.
    // Later in-site navigations are sent here, after the new title is set, so reports show the right page names.
    if (isFirstLoad.current) {
      isFirstLoad.current = false;
    } else if (typeof window.gtag === 'function') {
      window.gtag('event', 'page_view', {
        page_title: meta.title,
        page_location: window.location.href,
        page_path: pathname,
      });
    }
  }, [pathname]);
}
