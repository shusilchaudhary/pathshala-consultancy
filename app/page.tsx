import type { Metadata } from 'next';
import HomePage from '@/components/HomePage';

export const metadata: Metadata = {
  title: 'Pathshala Education Consultancy Nepal | Pathsala Foundation',
  description:
    'Pathshala Education Consultancy (Pathsala Educational & Foundation) in Baneshwor, Kathmandu. 1,500+ students placed in Australia, UK, USA, Canada, Japan & Europe. Book free consultation.',
  keywords: [
    'pathshala',
    'pathshala education',
    'pathshala educational',
    'pathshala consultancy',
    'pathshala foundation',
    'pathsala',
    'pathsala education consultancy',
    'best education consultancy in nepal',
    'study abroad nepal',
  ],
  alternates: {
    canonical: 'https://www.pathshalaeducation.edu.np/',
  },
  openGraph: {
    title: 'Pathshala Education Consultancy Nepal | Pathsala Foundation',
    description:
      'Pathshala Education (Pathsala Educational Consultancy & Foundation) in Kathmandu. 1,500+ students placed in Australia, UK, USA, Canada, Japan & Europe.',
    url: 'https://www.pathshalaeducation.edu.np/',
  },
};

const homepageSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': ['EducationalOrganization', 'Organization'],
      '@id': 'https://www.pathshalaeducation.edu.np/#organization',
      name: 'Pathshala Education Consultancy',
      alternateName: [
        'Pathsala Education Consultancy',
        'Pathshala Education',
        'Pathshala Educational',
        'Pathshala Educational Consultancy',
        'Pathshala Consultancy',
        'Pathshala Foundation',
        'Pathsala',
      ],
      url: 'https://www.pathshalaeducation.edu.np',
      logo: 'https://www.pathshalaeducation.edu.np/assets/pathsala_01.jpeg',
      description:
        'Pathshala Education Consultancy (pathshalaeducation.edu.np) — Nepal study abroad consultancy and academic foundation guidance for Australia, UK, USA, Canada, Japan & Europe.',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Baneshwor',
        addressLocality: 'Kathmandu',
        addressRegion: 'Bagmati Province',
        addressCountry: 'NP',
        postalCode: '44600',
      },
      telephone: '+977-9802377372',
      email: 'info@pathsala.edu.np',
      sameAs: [
        'https://www.facebook.com/pathshala.edu.np',
        'https://www.tiktok.com/@pathshala.education',
        'https://www.linkedin.com/company/pathsala-education-consultancy/',
      ],
      areaServed: [{ '@type': 'Country', name: 'Nepal' }],
    },
    {
      '@type': 'LocalBusiness',
      '@id': 'https://www.pathshalaeducation.edu.np/#localbusiness',
      name: 'Pathshala Education Consultancy',
      alternateName: [
        'Pathsala Education Consultancy',
        'Pathshala Education',
        'Pathshala Consultancy',
        'Pathshala Foundation',
      ],
      image: 'https://www.pathshalaeducation.edu.np/assets/pathsala_01.jpeg',
      url: 'https://www.pathshalaeducation.edu.np',
      priceRange: 'Free consultation',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Baneshwor',
        addressLocality: 'Kathmandu',
        addressCountry: 'NP',
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: 27.6878,
        longitude: 85.3494,
      },
      telephone: '+977-9802377372',
      openingHoursSpecification: {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '09:00',
        closes: '18:00',
      },
    },
    {
      '@type': 'WebSite',
      '@id': 'https://www.pathshalaeducation.edu.np/#website',
      url: 'https://www.pathshalaeducation.edu.np',
      name: 'Pathshala Education Consultancy',
      alternateName: [
        'Pathsala Education Consultancy',
        'Pathshala Education',
        'Pathshala Educational',
        'Pathshala Consultancy',
        'Pathshala Foundation',
      ],
      description:
        'Pathshala Education Consultancy (Pathsala) — Nepal study abroad consultancy and academic foundation guidance. 1,500+ students placed.',
      publisher: { '@id': 'https://www.pathshalaeducation.edu.np/#organization' },
    },
    {
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'Are Pathshala Education, Pathshala Educational Consultancy, Pathshala Foundation, and PathshalaEducation.edu.np the same?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes. Pathshala Education Consultancy (commonly searched as Pathshala, Pathshala Education, Pathshala Educational, Pathshala Consultancy, and Pathshala Foundation for study abroad) operates its official website at pathshalaeducation.edu.np in Baneshwor, Kathmandu, Nepal.',
          },
        },
        {
          '@type': 'Question',
          name: 'What is the best education consultancy in Nepal for study abroad?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Pathshala Education Consultancy (Pathsala) is among Nepal’s trusted study abroad consultants, with 1,500+ students placed in Australia, UK, USA, Canada, Japan, and Europe. Located in Baneshwor, Kathmandu, offering free consultation.',
          },
        },
        {
          '@type': 'Question',
          name: 'How does Pathshala Consultancy help Nepali students study abroad?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Pathshala Education Consultancy provides career counselling, academic foundation planning, university selection, visa assistance, IELTS/PTE preparation, and pre-departure support for Australia, UK, USA, Canada, Japan, and Europe.',
          },
        },
        {
          '@type': 'Question',
          name: 'Is the first consultation at Pathshala free?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes. Pathshala Education Consultancy offers a free, no-obligation consultation for students interested in studying abroad.',
          },
        },
      ],
    },
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homepageSchema) }}
      />
      <HomePage />
    </>
  );
}
