import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { blogPosts, getBlogPostBySlug } from '../../../lib/blog-data';

type BlogPostPageProps = {
    params: Promise<{
        slug: string;
    }>;
};

export async function generateStaticParams() {
    return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
    const { slug } = await params;
    const post = getBlogPostBySlug(slug);

    if (!post) {
        return { title: 'Blog Post Not Found' };
    }

    return {
        title: `${post.title} | Bitcoin Tribe`,
        description: post.excerpt,
    };
}

const BlogPostPage = async ({ params }: BlogPostPageProps) => {
    const { slug } = await params;
    const post = getBlogPostBySlug(slug);

    if (!post) {
        notFound();
    }

    return (
        <article className="blog-post-page">
            <div className="container blog-post-page__inner">
                <Link className="blog-post-page__back" href="/blog">
                    Back to Blog
                </Link>
                <header className="blog-post-page__header">
                    <h1>{post.title}</h1>
                    <p>{post.excerpt}</p>
                    <div className="blog-post-page__image-wrap">
                        <img className="blog-post-page__image" src={post.imageSrc} alt={post.imageAlt} />
                    </div>
                </header>

                <div className="blog-post-page__content">
                    {post.intro ? <p className="blog-post-page__intro"><strong>{post.intro}</strong></p> : null}
                    {post.sections.map((section, index) => (
                        <section key={`${post.slug}-${index}`} className="blog-post-section">
                            {section.heading ? <h2>{section.heading}</h2> : null}
                            {section.paragraphs?.map((paragraph) => (
                                <p key={paragraph}>{paragraph}</p>
                            ))}
                            {section.bullets?.length ? (
                                <ul className="blog-post-section__list">
                                    {section.bullets.map((item) => (
                                        <li key={item}>{item}</li>
                                    ))}
                                </ul>
                            ) : null}
                        </section>
                    ))}
                </div>
            </div>
        </article>
    );
};

export default BlogPostPage;