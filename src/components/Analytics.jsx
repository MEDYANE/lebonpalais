import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Envoie un `page_view` GA4 à chaque changement de route.
 *
 * gtag est configuré avec `send_page_view: false` dans index.html : React Router ne
 * rechargeant pas la page, c'est ici qu'on déclare la vue initiale ET chaque navigation.
 * Sans gtag chargé (bloqueur de pub, ID absent), le composant est simplement inerte.
 */
export default function Analytics() {
  const { pathname, search } = useLocation();

  useEffect(() => {
    if (typeof window.gtag !== 'function') return;

    window.gtag('event', 'page_view', {
      page_path: pathname + search,
      page_location: window.location.href,
      page_title: document.title,
    });
  }, [pathname, search]);

  return null;
}
