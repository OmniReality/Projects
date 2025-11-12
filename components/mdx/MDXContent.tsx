import { mdxComponents } from './mdx-components'

interface MDXContentProps {
  children: React.ReactNode
}

export default function MDXContent({ children }: MDXContentProps) {
  return (
    <article className="prose prose-invert prose-lg max-w-none">
      {children}
    </article>
  )
}
