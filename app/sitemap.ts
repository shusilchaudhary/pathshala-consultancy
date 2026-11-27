import { MetadataRoute } from 'next';

/**
 * sitemap.ts — Auto-generated static sitemap for Pathshala Education Consultancy (Pathsala)
 * Updated: 2026-11-25
 * Only lists verified, existing routes (zero 404s) for static export (`output: 'export'`).
 */

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://www.pathsala.edu.np';
  const now = new Date('2026-11-25');

  const corePages = [
    { path: '/', priority: 1.0, freq: 'daily' },
    { path: '/about/', priority: 0.8, freq: 'monthly' },
    { path: '/contact/', priority: 0.8, freq: 'monthly' },
    { path: '/consultation/', priority: 0.9, freq: 'weekly' },
    { path: '/blog/', priority: 0.8, freq: 'daily' },
    { path: '/services/', priority: 0.8, freq: 'weekly' },
    { path: '/study-abroad/', priority: 0.9, freq: 'weekly' },
    { path: '/scholarships/', priority: 0.9, freq: 'weekly' },
    { path: '/career/', priority: 0.6, freq: 'monthly' },
    { path: '/career/apply/', priority: 0.6, freq: 'monthly' },
    { path: '/events/', priority: 0.7, freq: 'weekly' },
    { path: '/success-stories/', priority: 0.7, freq: 'weekly' },
  ] as const;

  const scholarshipPages = [
    '/scholarships/australia-for-nepali-students/',
    '/scholarships/uk-for-nepali-students/',
    '/scholarships/usa-for-nepali-students/',
    '/scholarships/canada-for-nepali-students/',
    '/scholarships/germany-for-nepali-students/',
    '/scholarships/norway-for-nepali-students/',
    '/scholarships/austria-for-nepali-students/',
    '/scholarships/italy-for-nepali-students/',
    '/scholarships/slovakia-for-nepali-students/',
    '/scholarships/romania-for-nepali-students/',
    '/scholarships/japan-for-nepali-students/',
    '/scholarships/new-zealand-for-nepali-students/',
    '/scholarships/south-korea-for-nepali-students/',
    '/scholarships/austria/',
    '/scholarships/germany/',
    '/scholarships/italy/',
    '/scholarships/norway/',
    '/scholarships/romania/',
    '/scholarships/slovakia/',
    '/scholarships/usa/',
  ];

  const studyAbroadHubs = [
    '/study-abroad/aus/',
    '/study-abroad/uk/',
    '/study-abroad/usa/',
    '/study-abroad/can/',
    '/study-abroad/eur/',
    '/study-abroad/jp/',
    '/study-abroad/nz/',
    '/study-abroad/kr/',
    '/study-abroad/eu/',
    '/study-abroad/georgia/',
    '/study-abroad/greece/',
    '/study-abroad/ireland/',
    '/study-abroad/hungary/',
    '/study-abroad/czech-republic/',
    '/study-abroad/romania/',
  ];

  const eurCountryPages = [
    '/study-abroad/eur/germany/',
    '/study-abroad/eur/austria/',
    '/study-abroad/eur/norway/',
    '/study-abroad/eur/italy/',
    '/study-abroad/eur/fr/',
    '/study-abroad/eur/netherlands/',
    '/study-abroad/eur/spain/',
    '/study-abroad/eur/portugal/',
    '/study-abroad/eur/poland/',
    '/study-abroad/eur/sweden/',
    '/study-abroad/eur/denmark/',
    '/study-abroad/eur/finland/',
    '/study-abroad/eur/switzerland/',
    '/study-abroad/eur/belgium/',
    '/study-abroad/eur/luxembourg/',
    '/study-abroad/eur/estonia/',
    '/study-abroad/eur/latvia/',
    '/study-abroad/eur/cyprus/',
    '/study-abroad/eur/malta/',
    '/study-abroad/eur/georgia/',
  ];

  const servicePages = [
    '/services/online-counselling/',
    '/services/admission/',
    '/services/student-visa-service-nepal/',
    '/services/visa/',
    '/services/personality-test/',
    '/services/free-ielts-preparation-baneshwor/',
    '/services/test-prep/',
    '/services/test-prep/ielts/',
    '/services/test-prep/pte/',
    '/services/test-prep/japanese/',
    '/services/test-prep/german/',
  ];

  const core = corePages.map((p) => ({
    url: `${baseUrl}${p.path}`,
    lastModified: now,
    changeFrequency: p.freq as MetadataRoute.Sitemap[number]['changeFrequency'],
    priority: p.priority,
  }));

  const buildEntries = (paths: string[], priority: number, freq: string) =>
    paths.map((path) => ({
      url: `${baseUrl}${path}`,
      lastModified: now,
      changeFrequency: freq as MetadataRoute.Sitemap[number]['changeFrequency'],
      priority,
    }));

  return [
    ...core,
    ...buildEntries(scholarshipPages, 0.9, 'weekly'),
    ...buildEntries(studyAbroadHubs, 0.8, 'weekly'),
    ...buildEntries(eurCountryPages, 0.7, 'weekly'),
    ...buildEntries(servicePages, 0.7, 'monthly'),
  ];
}
