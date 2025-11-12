import { notFound } from 'next/navigation'
import { getAllPosts, getPostBySlug } from '@/lib/mdx'
import { formatDate } from '@/lib/utils'
import GlassCard from '@/components/ui/GlassCard'
import Link from 'next/link'

export async function generateStaticParams() {
  const posts = getAllPosts()
  return posts.map((post) => ({
    slug: post.slug,
  }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = getPostBySlug(slug)

  if (!post) {
    return {
      title: 'Post Not Found',
    }
  }

  return {
    title: `${post.metadata.title} | Digital Garden`,
    description: post.metadata.excerpt,
  }
}

export default async function BlogPost({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = getPostBySlug(slug)

  if (!post) {
    notFound()
  }

  const { metadata, content } = post

  return (
    <div className="container mx-auto px-4 py-20">
      <article className="max-w-4xl mx-auto">
        <Link
          href="/blog"
          className="inline-flex items-center text-sage-400 hover:text-cyan-neon transition-colors mb-8 font-mono text-sm"
        >
          ← Back to Transmissions
        </Link>

        <GlassCard className="mb-8">
          <h1 className="text-4xl font-display font-bold text-sage-100 mb-4">
            {metadata.title}
          </h1>

          <div className="flex items-center gap-4 text-sage-400 text-sm font-mono mb-4">
            <span>{formatDate(metadata.date)}</span>
            <span>•</span>
            <span>{metadata.readingTime}</span>
          </div>

          <div className="flex gap-2 flex-wrap">
            {metadata.tags.map((tag: string) => (
              <span
                key={tag}
                className="text-xs px-2 py-1 bg-sage-800/50 text-sage-400 rounded-md border border-sage-700/30"
              >
                {tag}
              </span>
            ))}
          </div>
        </GlassCard>

        <GlassCard hover={false}>
          <div className="prose prose-invert prose-lg max-w-none">
            <div dangerouslySetInnerHTML={{ __html: content }} />
          </div>
        </GlassCard>
      </article>
    </div>
  )
}
