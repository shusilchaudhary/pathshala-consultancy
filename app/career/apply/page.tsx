import type { Metadata } from 'next';
import CareerApplyClient from './CareerApplyClient';

export const metadata: Metadata = {
  title: 'Apply for a Job | Content Creator, Europe Counsellor - Pathsala Nepal',
  description: 'Apply for Content Creator or Europe Counsellor at Pathsala. Kathmandu. Submit your application online.',
  keywords: 'jobs pathsala nepal, apply education consultancy, content creator job kathmandu',
  alternates: {
    canonical: 'https://www.pathshalaeducation.edu.np/career/apply/',
  },
  openGraph: {
    title: 'Apply for a Job | Pathsala Nepal',
    description: 'Content Creator & Europe Counsellor openings. Kathmandu.',
    url: 'https://www.pathshalaeducation.edu.np/career/apply/',
  },
};

export default function ApplyPage() {
  return <CareerApplyClient />;
}
