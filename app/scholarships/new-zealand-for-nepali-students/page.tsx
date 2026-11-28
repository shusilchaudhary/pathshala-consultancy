import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { ChevronRight } from 'lucide-react';
import FAQAccordion from './components/FAQAccordion';

export const revalidate = 86400;

export const metadata: Metadata = {
  title: 'Scholarships in New Zealand for Nepali Students 2026 | NZ Aid & University Merit',
  description: 'Scholarships in New Zealand for Nepali students 2026: NZ Aid, university merit scholarships. Student visa, IELTS, cost in NPR. Free consultation Baneshwor Kathmandu.',
  keywords: 'scholarships in new zealand for nepali students, new zealand scholarship nepal, nz aid scholarship nepal, study in new zealand with scholarship',
  alternates: { canonical: 'https://www.pathshalaeducation.edu.np/scholarships/new-zealand-for-nepali-students/' },
  robots: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large' },
  openGraph: {
    type: 'article',
    url: 'https://www.pathshalaeducation.edu.np/scholarships/new-zealand-for-nepali-students/',
    title: 'Scholarships in New Zealand for Nepali Students 2026',
    description: 'NZ Aid, university merit scholarships for Nepali students. Student visa, IELTS requirements, cost in NPR.',
    siteName: 'Pathsala Education Consultancy',
  },
};

const pageData = {
  faqs: [
    {
      question: 'What scholarships are available in New Zealand for Nepali students?',
      answer: 'Top scholarships for Nepali students in New Zealand: New Zealand Aid Programme (fully funded for developing countries), university excellence scholarships (NZD $5,000–$20,000), Vice-Chancellor\'s Excellence Scholarship, and faculty merit awards at universities like Auckland, Victoria, Canterbury, and Massey.',
    },
    {
      question: 'What is the cost of studying in New Zealand for Nepali students?',
      answer: 'Tuition: NZD $22,000–$45,000/year. Living: NZD $15,000–$20,000/year. Total: NZD $37,000–$65,000 (NPR 31–55 lakhs). Student visa: NZD $375. Work rights: 20 hrs/week during term, full-time in holidays. Post-study: up to 3 years work visa depending on qualification.',
    },
    {
      question: 'What IELTS score is required for New Zealand universities?',
      answer: 'Most NZ universities require IELTS 6.0–6.5. University of Auckland and Victoria University may require 6.5–7.0 for some programmes. PTE Academic is also accepted (50–58 equivalent).',
    },
    {
      question: 'How do I apply for NZ Aid Scholarship from Nepal?',
      answer: 'New Zealand Aid Programme applications are submitted through the New Zealand Embassy in Kathmandu. Applications typically open in March and close in June. Requirements: Nepali citizenship, bachelor\'s degree, work experience in development-related field, and IELTS 6.5+. Pathsala assists with the full application process.',
    },
    {
      question: 'Can Nepali students get PR in New Zealand after studies?',
      answer: 'Yes. After completing a degree, graduates can apply for Post-Study Work Visa (1–3 years). With work experience, they can then apply for Skilled Migrant Category residency. New Zealand is increasingly popular for Nepali graduates seeking PR.',
    },
  ],
};

export default function NewZealandScholarshipsPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline: 'Scholarships in New Zealand for Nepali Students 2026',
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
          { '@type': 'ListItem', position: 3, name: 'New Zealand Scholarships', item: 'https://www.pathshalaeducation.edu.np/scholarships/new-zealand-for-nepali-students/' },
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
            <span className="text-[#001F3F] font-semibold">New Zealand</span>
          </nav>
        </div>
      </section>

      <section className="pt-6 pb-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative h-64 rounded-2xl overflow-hidden mb-10">
            <Image src="/assets/auckland.jpg" alt="Study in New Zealand" fill className="object-cover" priority />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-8">
              <h1 className="text-4xl md:text-5xl font-bold text-white">Scholarships in New Zealand for Nepali Students 2026</h1>
            </div>
          </div>
          <div className="max-w-4xl mx-auto">
            <p className="text-xl text-gray-600 leading-relaxed mb-6">
              New Zealand offers a safe, high-quality education system with growing scholarship opportunities for Nepali students. From the <strong>NZ Aid Programme</strong> to university excellence awards, funding is available at all levels. See our <Link href="/study-abroad/nz/" className="text-blue-600 hover:underline">New Zealand study guide</Link>.
            </p>
            <div className="grid md:grid-cols-3 gap-6 mb-10">
              {[
                { name: 'NZ Aid Programme', amount: 'Full funding (developing countries)', deadline: 'June annually' },
                { name: 'Vice-Chancellor\'s Excellence', amount: 'NZD $10,000–$20,000', deadline: 'Varies by university' },
                { name: 'Faculty Merit Awards', amount: 'NZD $5,000–$15,000', deadline: 'Rolling' },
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
              <h2 className="text-2xl font-bold text-white mb-3">Get Free New Zealand Scholarship Guidance</h2>
              <p className="text-blue-200 mb-5">Visit Pathsala at Baneshwor, Kathmandu for expert guidance on New Zealand scholarships and visa applications.</p>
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
