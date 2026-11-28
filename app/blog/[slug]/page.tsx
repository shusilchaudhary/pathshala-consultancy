import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { Calendar, User, ArrowLeft, Clock } from 'lucide-react';
import { notFound } from 'next/navigation';

type BlogPost = { title: string; content: string; slug: string; date: string; author: string; category: string; image: string; readTime: string };

// Replace with your CMS/backend API when integrated
async function getBlogPost(slug: string): Promise<BlogPost | null> {
  // Example: const res = await fetch(`https://your-api.com/api/posts?slug=${slug}`);
  // const data = await res.json();
  // return data;
  return null;
}

// Required for static export – return placeholder until backend has posts
export async function generateStaticParams() {
  return [{ slug: '_placeholder' }];
}

// Generate metadata for each blog post
export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const post = await getBlogPost(params.slug);
  
  if (!post) {
    return {
      title: 'Blog Post Not Found',
    };
  }

  return {
    title: `${post.title} | Pathsala Blog`,
    description: post.content.replace(/<[^>]*>/g, '').substring(0, 160) + '...',
    alternates: {
      canonical: `https://www.pathshalaeducation.edu.np/blog/${post.slug}/`,
    },
    openGraph: {
      title: post.title,
      description: post.content.replace(/<[^>]*>/g, '').substring(0, 160) + '...',
      type: 'article',
      publishedTime: post.date,
      authors: [post.author],
    },
  };
}

export default async function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = await getBlogPost(params.slug);

  if (!post) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-white via-blue-50 to-blue-100">
      {/* Hero Section */}
      <section className="relative pt-32 pb-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link 
            href="/blog/"
            className="inline-flex items-center gap-2 text-blue-600 font-semibold mb-6 hover:gap-3 transition-all"
          >
            <ArrowLeft size={18} />
            Back to Blog
          </Link>
          
          <div className="mb-6">
            <span className="bg-blue-100 text-blue-800 px-4 py-1 rounded-full text-sm font-medium">
              {post.category}
            </span>
          </div>
          
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#001F3F] mb-6">
            {post.title}
          </h1>
          
          <div className="flex flex-wrap items-center gap-6 text-gray-600 mb-8">
            <span className="flex items-center gap-2">
              <User size={18} />
              {post.author}
            </span>
            <span className="flex items-center gap-2">
              <Calendar size={18} />
              {new Date(post.date).toLocaleDateString('en-US', { 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}
            </span>
            <span className="flex items-center gap-2">
              <Clock size={18} />
              {post.readTime}
            </span>
          </div>
        </div>
      </section>

      {/* Featured Image */}
      <section className="relative h-[400px] md:h-[500px]">
        <Image
          src={post.image}
          alt={post.title}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
      </section>

      {/* Article Content */}
      <section className="py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <article 
            className="prose prose-lg prose-blue max-w-none
              prose-headings:text-[#001F3F] 
              prose-headings:font-bold
              prose-p:text-gray-700
              prose-p:leading-relaxed
              prose-li:text-gray-700
              prose-strong:text-[#001F3F]
              prose-a:text-blue-600
              prose-a:no-underline
              hover:prose-a:underline
              prose-ul:list-disc
              prose-ul:pl-6
              prose-ol:list-decimal
              prose-ol:pl-6
              prose-h2:text-2xl
              prose-h2:mt-8
              prose-h2:mb-4
              prose-h3:text-xl
              prose-h3:mt-6
              prose-h3:mb-3"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />
        </div>
      </section>

      {/* Related Posts / CTA */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold text-[#001F3F] mb-4">Need Personalized Guidance?</h2>
          <p className="text-gray-600 mb-8">
            Our expert counselors are here to help you with your study abroad journey.
          </p>
          <Link
            href="/contact/"
            className="inline-flex items-center gap-2 bg-[#001F3F] text-white px-8 py-4 rounded-xl font-bold hover:bg-blue-900 transition-colors"
          >
            Book Free Consultation
          </Link>
        </div>
      </section>
    </main>
  );
}
