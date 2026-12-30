// Slim, dismissible bar above the header. Change `id` whenever the message
// changes, so visitors who closed the old one see the new one. Set `active`
// to false to hide it everywhere.
import type { Lang } from '../i18n/strings';

export const announcement = {
  active: true,
  id: 'project-online-2027-01',
  /** Page the link opens. */
  href: '/products/kaizen-ppm/#migration',
  text: {
    en: { badge: 'Kaizen PPM', text: 'Project Online is gone. Bring the plans you saved.', link: 'See how' },
    de: { badge: 'Kaizen PPM', text: 'Project Online ist abgeschaltet. Bringen Sie Ihre gespeicherten Pläne mit.', link: 'So geht es (Englisch)' },
    ar: { badge: 'Kaizen PPM', text: 'توقفت خدمة Project Online. انقلوا الخطط التي حفظتموها.', link: 'شاهدوا كيف (بالإنجليزية)' },
  } satisfies Record<Lang, { badge: string; text: string; link: string }>,
  close: { en: 'Close announcement', de: 'Hinweis schließen', ar: 'إغلاق الإعلان' } satisfies Record<Lang, string>,
};
