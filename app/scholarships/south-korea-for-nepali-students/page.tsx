import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { ChevronRight } from 'lucide-react';
import FAQAccordion from './components/FAQAccordion';

export const revalidate = 86400;

export const metadata: Metadata = {
  title: 'Scholarships in South Korea for Nepali Students 2026 | KGSP & University Scholarships',
  description: 'Scholarships in South Korea for Nepali students 2026: KGSP (GKS), university merit, NIIED scholarships. Student visa, TOPIK, cost in NPR. Free consultation Baneshwor.',
  keywords: 'scholarships in south korea for nepali students, kgsp scholarship nepal, gks scholarship nepal, korea government scholarship nepal, study in korea with scholarship',
  alternates: { canonical: 'https://www.pathshalaeducation.edu.np/scholarships/south-korea-for-nepali-students/' },
  robots: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large' },
  openGraph: {
    type: 'article',
    url: 'https://www.pathshalaeducation.edu.np/scholarships/south-korea-for-nepali-students/',
    title: 'Scholarships in South Korea for Nepali Students 2026 | KGSP',
    description: 'KGSP (GKS), university scholarships for Nepali students in South Korea. Cost in NPR, TOPIK, D-2 visa.',
    siteName: 'Pathsala Education Consultancy',
  },
};

const pageData = {
  faqs: [
    {
      question: 'What scholarships are available in South Korea for Nepali students?',
      answer: 'Top scholarships for Nepali students in South Korea: KGSP (Korean Government Scholarship Program / GKS) — full funding: tuition + KRW 900,000–1,000,000/month living allowance + Korean language training + airfare. University-specific scholarships (50–100% tuition waiver), POSTECH, KAIST, and SNU excellence awards.',
    },
    {
      question: 'How do I apply for KGSP (GKS) scholarship from Nepal?',
      answer: 'KGSP has two tracks: Embassy Track (apply through Korean Embassy in Kathmandu, deadline ~September) and University Track (apply directly to university, deadline February–March). Requirements: age under 25 (undergrad) or under 40 (grad), GPA 80%+, good health. Language training provided. Pathsala helps with full application preparation.',
    },
    {
      question: 'What is the cost of studying in South Korea for Nepali students?',
      answer: 'Tuition: KRW 3,000,000–8,000,000/semester (NPR 2.7–7.2 lakhs). Living: KRW 600,000–1,000,000/month (NPR 54k–90k). KGSP covers full tuition + KRW 900k–1M/month. D-2 student visa: KRW 60,000. Work rights: 20 hrs/week during term with work permit.',
    },
    {
      question: 'Do I need to know Korean to study in South Korea?',
      answer: 'For Korean-taught programmes, TOPIK level 3–4 is required. Many universities offer English-taught programmes (EMI) that do not require Korean. KGSP includes 1 year of Korean language training before the degree begins. Pathsala can help you find English-medium programmes.',
    },
    {
      question: 'What is the D-2 student visa process for South Korea from Nepal?',
      answer: 'Apply at the Korean Embassy in Kathmandu. Required: admission letter, financial proof, passport, Standard Financial Guarantee (SFG) or bank statement. Processing: 2–4 weeks. KGSP scholars receive visa support. For self-funded students, financial proof of KRW 9,000,000+ (NPR ~8.1 lakhs) is required.',
    },
  ],
};

export default function SouthKoreaScholarshipsPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline: 'Scholarships in South Korea for Nepali Students 2026',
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
          { '@type': 'ListItem', position: 3, name: 'South Korea Scholarships', item: 'https://www.pathshalaeducation.edu.np/scholarships/south-korea-for-nepali-students/' },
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
            <span className="text-[#001F3F] font-semibold">South Korea</span>
          </nav>
        </div>
      </section>

      <section className="pt-6 pb-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative h-64 rounded-2xl overflow-hidden mb-10">
            <Image src="/assets/japan_01.jpg" alt="Study in South Korea" fill className="object-cover" priority />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-8">
              <h1 className="text-4xl md:text-5xl font-bold text-white">Scholarships in South Korea for Nepali Students 2026</h1>
            </div>
          </div>
          <div className="max-w-4xl mx-auto">
            <p className="text-xl text-gray-600 leading-relaxed mb-6">
              South Korea offers the prestigious <strong>KGSP (GKS)</strong> — one of the most generous fully-funded scholarships in Asia — along with excellent university merit awards. Explore our <Link href="/study-abroad/kr/" className="text-blue-600 hover:underline">South Korea study guide</Link> for full details.
            </p>
            <div className="grid md:grid-cols-3 gap-6 mb-10">
              {[
                { name: 'KGSP / GKS', amount: 'Full: tuition + KRW 1M/month + airfare', deadline: 'Embassy: Sep | University: Feb–Mar' },
                { name: 'University Merit Scholarships', amount: '50–100% tuition waiver', deadline: 'Rolling' },
                { name: 'KAIST / POSTECH / SNU Awards', amount: 'Full funding for top students', deadline: 'Varies' },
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
              <h2 className="text-2xl font-bold text-white mb-3">Get Free South Korea Scholarship Guidance</h2>
              <p className="text-blue-200 mb-5">Visit Pathsala at Baneshwor, Kathmandu. Our team specialises in Korean university and KGSP applications.</p>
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
