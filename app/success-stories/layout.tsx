import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Success Stories | Pathshala Education Consultancy Reviews',
  description: 'Verified student success stories from Pathshala Education Consultancy (Pathsala Foundation): Australia, UK, Canada, Japan, Germany & USA. 1,500+ students placed.',
  keywords: 'pathshala reviews, pathshala education, pathshala consultancy, pathsala reviews, study abroad success stories nepal, student visa success',
  alternates: {
    canonical: 'https://www.pathshalaeducation.edu.np/success-stories/',
  },
  openGraph: {
    title: 'Success Stories | Pathshala Education Consultancy',
    description: 'Real stories from real students. 1,500+ placed. 4.9/5 Google rating.',
    url: 'https://www.pathshalaeducation.edu.np/success-stories/',
  },
};

export default function SuccessStoriesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
