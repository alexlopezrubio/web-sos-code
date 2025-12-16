import { notFound } from 'next/navigation';
import Link from 'next/link';
import { posts } from '@/content/posts';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);

  if (!post) {
    return {
      title: 'Recurso no encontrado',
    };
  }

  return {
    title: `${post.title} | Web SOS Code`,
    description: post.excerpt,
  };
}

export default async function RecursoPage({ params }: PageProps) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="bg-gradient-to-br from-blue-50 via-white to-gray-50 py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/recursos"
            className="text-sm text-blue-600 hover:text-blue-700 mb-4 inline-block"
          >
            ← Volver a recursos
          </Link>
          <div className="flex items-center gap-3 mb-4">
            <span className="text-sm font-medium text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
              {post.category}
            </span>
            <span className="text-sm text-gray-500">
              {new Date(post.publishedAt).toLocaleDateString('es-ES', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </span>
          </div>
          <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
            {post.title}
          </h1>
          <p className="mt-6 text-lg leading-8 text-gray-600 max-w-3xl">
            {post.excerpt}
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="mx-auto max-w-3xl">
          <div className="prose prose-lg max-w-none">
            <p className="text-gray-700 leading-relaxed mb-8">
              {post.content}
            </p>
          </div>

          <div className="mt-8 flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="text-sm font-medium text-gray-700 bg-gray-100 px-3 py-1 rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="mt-12 border-t border-gray-200 pt-8">
            <p className="text-sm text-gray-500 mb-4">
              Por {post.author} · {new Date(post.publishedAt).toLocaleDateString('es-ES')}
            </p>
            <Link
              href="/recursos"
              className="text-sm font-medium text-blue-600 hover:text-blue-700"
            >
              ← Volver a recursos
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

