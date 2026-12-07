import { assets, categoryPages, css, html, js } from './content.js';

export default {
  fetch(request) {
    if (request.method !== 'GET' && request.method !== 'HEAD') {
      return new Response(null, { status: 405, headers: { Allow: 'GET, HEAD' } });
    }
    const { pathname } = new URL(request.url);
    const head = request.method === 'HEAD';
    if (pathname === '/' || pathname === '/index.html') {
      return new Response(head ? null : html, { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
    }
    const categoryPath = pathname.replace(/\/$/, '');
    if (Object.hasOwn(categoryPages, categoryPath)) {
      return new Response(head ? null : categoryPages[categoryPath], {
        headers: { 'Content-Type': 'text/html; charset=utf-8' },
      });
    }
    if (pathname === '/style.css' || pathname === '/catalog.js') {
      const isCss = pathname === '/style.css';
      return new Response(head ? null : (isCss ? css : js), {
        headers: { 'Content-Type': isCss ? 'text/css; charset=utf-8' : 'text/javascript; charset=utf-8' },
      });
    }
    if (Object.hasOwn(assets, pathname)) {
      const image = head ? null : Uint8Array.from(atob(assets[pathname]), character => character.charCodeAt(0));
      return new Response(image, {
        headers: { 'Content-Type': 'image/webp', 'Cache-Control': 'public, max-age=3600' },
      });
    }
    return new Response(head ? null : 'Page not found', { status: 404 });
  },
};
