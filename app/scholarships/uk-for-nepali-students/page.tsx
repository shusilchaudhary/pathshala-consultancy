import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { ChevronRight } from 'lucide-react';
import FAQAccordion from './components/FAQAccordion';

export const revalidate = 86400;

export const metadata: Metadata = {
  title: 'Scholarships in UK for Nepali Students 2026 | Chevening, Commonwealth & More',
  description: 'Scholarships in UK for Nepali students 2026: Chevening, Commonwealth, GREAT, university merit scholarships. Student visa, IELTS, cost in NPR. Free consultation Baneshwor.',
  keywords: 'scholarships in uk for nepali students, uk scholarship nepal, chevening scholarship nepal, commonwealth scholarship nepal, study in uk with scholarship nepal',
  alternates: { canonical: 'https://www.pathshalaeducation.edu.np/scholarships/uk-for-nepali-students/' },
  robots: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large' },
  openGraph: {
    type: 'article',
    url: 'https://www.pathshalaeducation.edu.np/scholarships/uk-for-nepali-students/',
    title: 'Scholarships in UK for Nepali Students 2026 | Chevening & Full Funding',
    description: 'Chevening, Commonwealth, GREAT scholarships for Nepali students. UK student visa, IELTS requirements, cost in NPR.',
    siteName: 'Pathsala Education Consultancy',
  },
};

const pageData = {
  faqs: [
    {
      question: 'What scholarships are available in UK for Nepali students?',
      answer: 'Top scholarships in UK for Nepali students: Chevening Scholarship (fully funded Master\'s, ~£18,000+), Commonwealth Scholarship (full funding for developing country students), GREAT Scholarship (£10,000 towards tuition), and university-specific merit awards. Many UK universities also offer partial scholarships of £2,000–£10,000.',
    },
    {
      question: 'How do I apply for Chevening Scholarship from Nepal?',
      answer: 'Chevening Scholarship opens annually in August and closes in November. Eligibility: Nepali citizen, bachelor\'s degree, 2+ years work experience, IELTS 6.5+. Apply online at chevening.org, get 3 references, and secure conditional university offers. Results announced in June. Pathsala can guide you through SOP and application.',
    },
    {
      question: 'What is the IELTS requirement for UK universities?',
      answer: 'Most UK universities require IELTS 6.0–6.5 for undergraduate and 6.5–7.0 for postgraduate. Top universities (Oxford, Cambridge, Imperial) may require 7.0–7.5. Some universities accept TOEFL or PTE as alternatives.',
    },
    {
      question: 'What is the cost of studying in UK for Nepali students?',
      answer: 'Tuition: £10,000–£38,000/year. Living costs: £12,000–£15,000/year in London, £8,000–£12,000 outside London. Total first year: £22,000–£53,000 (NPR 37–90 lakhs). UK student visa: £490 + IHS surcharge £776/year. Work rights: 20 hrs/week during term.',
    },
    {
      question: 'Can Nepali students work while studying in UK?',
      answer: 'Yes. UK Tier 4/Student visa allows 20 hours/week during term time and full-time during holidays. Post-study: Graduate Route visa allows 2 years work (3 years for PhD graduates) after completing a degree at a recognised UK university.',
    },
  ],
};

export default function UKScholarshipsPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline: 'Scholarships in UK for Nepali Students 2026',
        datePublished: '2026-04-01',
        dateModified: '2026-04-01',
        author: { '@type': 'Organization', name: 'Pathsala Education Consultancy', url: 'https://www.pathshalaeducation.edu.np' },
        publisher: { '@type': 'Organization', name: 'Pathsala Education Consultancy', logo: { '@type': 'ImageObject', url: 'https://www.pathshalaeducation.edu.np/assets/pathsala_01.jpeg' } },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.pathshalaeducation.edu.np/' },
          { '@type': 'ListItem', position: 2, name: 'Scholarships', item: 'https://www.pathshalaeducation.edu.np/scholarships/' },
          { '@type': 'ListItem', position: 3, name: 'UK Scholarships', item: 'https://www.pathshalaeducation.edu.np/scholarships/uk-for-nepali-students/' },
        ],
      },
    ],
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-white via-blue-50 to-blue-100">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="pt-28 pb-2">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="text-sm text-gray-600" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-[#001F3F] font-medium">Home</Link>
            <ChevronRight className="inline mx-1.5 align-middle" size={14} />
            <Link href="/scholarships/" className="hover:text-[#001F3F] font-medium">Scholarships</Link>
            <ChevronRight className="inline mx-1.5 align-middle" size={14} />
            <span className="text-[#001F3F] font-semibold">UK</span>
          </nav>
        </div>
      </section>

      <section className="pt-6 pb-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative h-64 rounded-2xl overflow-hidden mb-10">
            <Image src="/assets/london.jpg" alt="Study in UK" fill className="object-cover" priority />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-8">
              <h1 className="text-4xl md:text-5xl font-bold text-white">Scholarships in UK for Nepali Students 2026</h1>
            </div>
          </div>
          <div className="max-w-4xl mx-auto">
            <p className="text-xl text-gray-600 leading-relaxed mb-6">
              The UK offers world-class education with prestigious scholarships for Nepali students. From the fully-funded <strong>Chevening Scholarship</strong> to the <strong>Commonwealth Scholarship</strong> and <strong>GREAT Scholarship</strong>, there are multiple pathways to fund your UK degree. Explore our <Link href="/study-abroad/uk/" className="text-blue-600 hover:underline">UK study guide</Link> for full visa and university details.
            </p>
            <div className="grid md:grid-cols-3 gap-6 mb-10">
              {[
                { name: 'Chevening Scholarship', amount: 'Full funding (tuition + £18k living)', deadline: 'November annually' },
                { name: 'Commonwealth Scholarship', amount: 'Full funding for developing countries', deadline: 'October–December' },
                { name: 'GREAT Scholarship', amount: '£10,000 towards tuition', deadline: 'Varies by university' },
              ].map((s, i) => (
                <div key={i} className="bg-blue-50 p-5 rounded-xl border border-blue-100">
                  <h3 className="font-bold text-[#001F3F] mb-2">{s.name}</h3>
                  <p className="text-sm text-gray-600 mb-1"><span className="font-semibold">Amount:</span> {s.amount}</p>
                  <p className="text-sm text-gray-600"><span className="font-semibold">Deadline:</span> {s.deadline}</p>
                </div>
              ))}
            </div>
            <h2 className="text-2xl font-bold text-[#001F3F] mb-6">Frequently Asked Questions</h2>
            <FAQAccordion faqs={pageData.faqs} />
            <div className="mt-10 p-6 bg-[#001F3F] rounded-2xl text-center">
              <h2 className="text-2xl font-bold text-white mb-3">Get Free UK Scholarship Guidance</h2>
              <p className="text-blue-200 mb-5">Our QEAC-certified counsellors at Baneshwor, Kathmandu will match you to the right UK scholarship based on your profile.</p>
              <Link href="/consultation/" className="inline-block px-8 py-3 rounded-xl font-bold text-[#001F3F]" style={{ background: 'linear-gradient(90deg,#FFB300,#FFC933)' }}>
                Book Free Consultation
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
