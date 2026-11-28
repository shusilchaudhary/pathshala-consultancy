import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { ChevronRight } from 'lucide-react';
import FAQAccordion from './components/FAQAccordion';

export const revalidate = 86400;

export const metadata: Metadata = {
  title: 'Scholarships in Japan for Nepali Students 2026 | MEXT & University Scholarships',
  description: 'Scholarships in Japan for Nepali students 2026: MEXT (Monbukagakusho), JASSO, university merit scholarships. Student visa, JLPT, cost in NPR. Free consultation Baneshwor.',
  keywords: 'scholarships in japan for nepali students, mext scholarship nepal, japan scholarship nepal, jasso scholarship nepal, study in japan with scholarship',
  alternates: { canonical: 'https://www.pathshalaeducation.edu.np/scholarships/japan-for-nepali-students/' },
  robots: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large' },
  openGraph: {
    type: 'article',
    url: 'https://www.pathshalaeducation.edu.np/scholarships/japan-for-nepali-students/',
    title: 'Scholarships in Japan for Nepali Students 2026 | MEXT',
    description: 'MEXT, JASSO, university scholarships for Nepali students in Japan. Cost in NPR, student visa, JLPT requirements.',
    siteName: 'Pathsala Education Consultancy',
  },
};

const pageData = {
  faqs: [
    {
      question: 'What scholarships are available in Japan for Nepali students?',
      answer: 'Top scholarships in Japan for Nepali students: MEXT (Monbukagakusho) — fully funded: full tuition + JPY 117,000–145,000/month living allowance + airfare. JASSO Scholarship (JPY 48,000/month). University-specific JASSO: JPY 80,000/month for top students. Many Japanese universities also offer partial tuition waivers of 30–100%.',
    },
    {
      question: 'How do I apply for MEXT scholarship from Nepal?',
      answer: 'MEXT has two tracks: Embassy Recommendation (apply through Japanese Embassy Kathmandu, deadline May–June) and University Recommendation (apply through a Japanese university, deadline varies). Requirements: bachelor\'s degree, age under 35, medical certificate, research proposal (for research student track). Results: October. Pathsala provides full MEXT application guidance.',
    },
    {
      question: 'Do I need Japanese language skills for study in Japan?',
      answer: 'For Japanese-taught programmes: JLPT N2 or higher. Many top universities (Tokyo, Osaka, Kyoto, Tohoku) offer English-taught programmes requiring IELTS 6.0–7.0 or TOEFL 80+. MEXT includes Japanese language training. Pathsala offers Japanese language (JLPT N5/N4) classes in Kathmandu.',
    },
    {
      question: 'What is the cost of studying in Japan for Nepali students?',
      answer: 'Tuition: JPY 535,000–1,100,000/year (NPR 5.3–11 lakhs). Living: JPY 80,000–130,000/month (NPR 80k–1.3 lakhs). MEXT covers all costs. National universities are significantly cheaper than private. Part-time work: 28 hrs/week with college permission (Resource Activity Permission).',
    },
    {
      question: 'What is the Japan student visa process from Nepal?',
      answer: 'Apply through the Japanese Embassy in Kathmandu. Required: Certificate of Eligibility (CoE) from Japan, admission letter, financial proof, valid passport. CoE is obtained by the university in Japan. Processing: 4–8 weeks. MEXT scholars receive full visa support. Pathsala guides you through the complete COE and visa process.',
    },
  ],
};

export default function JapanScholarshipsPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline: 'Scholarships in Japan for Nepali Students 2026',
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
          { '@type': 'ListItem', position: 3, name: 'Japan Scholarships', item: 'https://www.pathshalaeducation.edu.np/scholarships/japan-for-nepali-students/' },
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
            <span className="text-[#001F3F] font-semibold">Japan</span>
          </nav>
        </div>
      </section>

      <section className="pt-6 pb-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative h-64 rounded-2xl overflow-hidden mb-10">
            <Image src="/assets/tokyo.jpg" alt="Study in Japan" fill className="object-cover" priority />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-8">
              <h1 className="text-4xl md:text-5xl font-bold text-white">Scholarships in Japan for Nepali Students 2026</h1>
            </div>
          </div>
          <div className="max-w-4xl mx-auto">
            <p className="text-xl text-gray-600 leading-relaxed mb-6">
              Japan offers the prestigious <strong>MEXT (Monbukagakusho) Scholarship</strong> — one of the most sought-after fully-funded scholarships in Asia — alongside JASSO and university merit awards. Explore our <Link href="/study-abroad/jp/" className="text-blue-600 hover:underline">Japan study guide</Link> and our <Link href="/services/test-prep/japanese/" className="text-blue-600 hover:underline">JLPT language classes</Link>.
            </p>
            <div className="grid md:grid-cols-3 gap-6 mb-10">
              {[
                { name: 'MEXT Scholarship', amount: 'Full: tuition + JPY 145k/month + airfare', deadline: 'Embassy: May–Jun | University: varies' },
                { name: 'JASSO Scholarship', amount: 'JPY 48,000–80,000/month', deadline: 'Rolling' },
                { name: 'University Tuition Waiver', amount: '30–100% tuition reduction', deadline: 'Varies' },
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
              <h2 className="text-2xl font-bold text-white mb-3">Get Free Japan Scholarship Guidance</h2>
              <p className="text-blue-200 mb-5">Pathsala offers JLPT language classes and expert MEXT application guidance. Visit us at Baneshwor, Kathmandu.</p>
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
