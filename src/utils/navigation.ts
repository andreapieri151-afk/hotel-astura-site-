import type { AppPage } from '../data/hotelData';

export function getInitialPageFromHash(): AppPage {
  if (typeof window === 'undefined') return 'home';
  const hash = window.location.hash.replace('#', '').toLowerCase();
  if (hash === 'territorio' || hash === 'territorio-intro') return 'territorio';
  if (hash === 'esperienza') return 'esperienza';
  if (hash === 'camere' || hash === 'prenotazione') return 'camere';
  if (hash === 'rooftop') return 'rooftop';
  if (hash === 'gallery' || hash === 'galleria') return 'gallery';
  if (hash === 'acquaviva' || hash === 'ristorazione') return 'acquaviva';
  return 'home';
}
