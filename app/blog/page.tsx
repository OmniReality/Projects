import Link from 'next/link'
import { getAllPosts } from '@/lib/mdx'
import GlassCard from '@/components/ui/GlassCard'
import { formatDate } from '@/lib/utils'

export const metadata = {
  title: 'Transmissions | Digital Garden',
  description: 'Insights on massage therapy, biohacking, and the intersection of body and technology',
}

export default function BlogPage() {
  const posts = getAllPosts()

  return (
    <div className="container mx-auto px-4 py-20">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-5xl font-display font-bold text-sage-100 mb-4">
          Transmissions
        </h1>
        <p className="text-xl text-sage-300 mb-12">
          Insights from the intersection of bodywork, biohacking, and consciousness
        </p>

        <div className="space-y-8">
          {posts.length === 0 ? (
            <GlassCard>
              <p className="text-sage-400 text-center py-8">
                No transmissions yet. Check back soon for insights and explorations.
              </p>
            </GlassCard>
          ) : (
            posts.map((post) => (
              <Link key={post.slug} href={`/blog/${post.slug}`}>
                <GlassCard className="group">
                  <div className="flex justify-between items-start mb-3">
                    <h2 className="text-2xl font-display font-semibold text-sage-100 group-hover:text-cyan-neon transition-colors">
                      {post.title}
                    </h2>
                    <span className="text-sm font-mono text-sage-500 whitespace-nowrap ml-4">
                      {post.readingTime}
                    </span>
                  </div>
                  <p className="text-sage-300 mb-4">{post.excerpt}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex gap-2">
                      {post.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-xs px-2 py-1 bg-sage-800/50 text-sage-400 rounded-md border border-sage-700/30"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <span className="text-sm text-sage-500 font-mono">
                      {formatDate(post.date)}
                    </span>
                  </div>
                </GlassCard>
              </Link>
            ))
          )}
        </div>
      </div>
    </div>
  )
}
