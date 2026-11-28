import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { ChevronRight } from 'lucide-react';
import FAQAccordion from './components/FAQAccordion';

export const revalidate = 86400;

export const metadata: Metadata = {
  title: 'Scholarships in Australia for Nepali Students 2026 | Australia Awards & More',
  description: 'Scholarships in Australia for Nepali students 2026: Australia Awards, university merit, destination scholarships. Student visa 500, IELTS, cost in NPR. Free consultation Baneshwor.',
  keywords: 'scholarships in australia for nepali students, australia scholarship nepal, australia awards nepal, study in australia with scholarship, university scholarship australia nepal',
  alternates: { canonical: 'https://www.pathshalaeducation.edu.np/scholarships/australia-for-nepali-students/' },
  robots: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large' },
  openGraph: {
    type: 'article',
    url: 'https://www.pathshalaeducation.edu.np/scholarships/australia-for-nepali-students/',
    title: 'Scholarships in Australia for Nepali Students 2026',
    description: 'Australia Awards, university merit scholarships. Subclass 500 visa, IELTS, GTE, cost in NPR.',
    siteName: 'Pathsala Education Consultancy',
  },
};

const pageData = {
  faqs: [
    {
      question: 'What scholarships are available in Australia for Nepali students?',
      answer: 'Top scholarships in Australia for Nepali students: Australia Awards Scholarship (fully funded: tuition + living AUD $30,000+/year), university destination scholarships (AUD $5,000–$30,000), Research Training Program (RTP) for postgraduate research, and faculty-specific merit awards. Many Group of Eight universities offer substantial merit scholarships.',
    },
    {
      question: 'How do I apply for Australia Awards from Nepal?',
      answer: 'Australia Awards open in February and close in April each year. Eligible Nepali citizens apply through the Australian Embassy Kathmandu. Requirements: bachelor\'s degree (minimum 60%), IELTS 6.5+, work experience, strong development focus in application. Results by October. Pathsala can guide you through the complete process.',
    },
    {
      question: 'What is the cost of studying in Australia for Nepali students?',
      answer: 'Tuition: AUD $20,000–$45,000/year. Living: AUD $20,000–$27,000/year. Total: AUD $40,000–$72,000 (NPR 36–65 lakhs). Student visa (Subclass 500): AUD $710. Work rights: 48 hours/fortnight during term, unlimited during holidays. Scholarship can reduce or eliminate tuition costs.',
    },
    {
      question: 'What IELTS score is required for Australian universities?',
      answer: 'Most universities require IELTS 6.0–6.5. Top universities (ANU, Melbourne, Sydney) may require 6.5–7.0. For nursing and teaching: 7.0 overall with no band below 7.0. Some universities accept PTE 50–65 as an alternative.',
    },
    {
      question: 'Can Nepali students get PR in Australia after studying?',
      answer: 'Yes. After completing a degree, graduates can apply for Temporary Graduate visa (subclass 485) — 2 to 6 years depending on study location and qualification. Points-based skilled migration then leads to PR. Regional study adds extra points. Pathsala provides full post-study PR pathway guidance.',
    },
  ],
};

export default function AustraliaScholarshipsPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline: 'Scholarships in Australia for Nepali Students 2026',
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
          { '@type': 'ListItem', position: 3, name: 'Australia Scholarships', item: 'https://www.pathshalaeducation.edu.np/scholarships/australia-for-nepali-students/' },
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
            <span className="text-[#001F3F] font-semibold">Australia</span>
          </nav>
        </div>
      </section>

      <section className="pt-6 pb-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative h-64 rounded-2xl overflow-hidden mb-10">
            <Image src="/assets/perth_city.jpg" alt="Study in Australia" fill className="object-cover" priority />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-8">
              <h1 className="text-4xl md:text-5xl font-bold text-white">Scholarships in Australia for Nepali Students 2026</h1>
            </div>
          </div>
          <div className="max-w-4xl mx-auto">
            <p className="text-xl text-gray-600 leading-relaxed mb-6">
              Australia is the #1 destination for Nepali students. With the prestigious <strong>Australia Awards</strong>, university merit scholarships, and a clear PR pathway, it offers excellent value. Explore our <Link href="/study-abroad/aus/" className="text-blue-600 hover:underline">Australia study guide</Link> for complete visa and university details.
            </p>
            <div className="grid md:grid-cols-3 gap-6 mb-10">
              {[
                { name: 'Australia Awards', amount: 'Full funding (tuition + AUD $30k living)', deadline: 'April annually' },
                { name: 'University Destination Scholarships', amount: 'AUD $5,000–$30,000', deadline: 'Varies' },
                { name: 'Research Training Program (RTP)', amount: 'Full tuition + stipend (postgrad research)', deadline: 'Rolling' },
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
              <h2 className="text-2xl font-bold text-white mb-3">Get Free Australia Scholarship Guidance</h2>
              <p className="text-blue-200 mb-5">Pathsala is QEAC certified for Australia. Visit us at Baneshwor, Kathmandu for a free consultation.</p>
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
