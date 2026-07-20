import Link from 'next/link';
import { blogPosts } from '../../lib/blog-data';

const BlogPage = () => {
    return (
        <div className="blog-page">
            <section className="blog-hero">
                <div className="container blog-hero__inner">
                    <h1>Our Latest Blog &amp; Latest News</h1>
                    <p>
                        Explore Bitcoin Tribe&apos;s Latest Blogs and News for insights, updates, tips, and
                        breakthroughs in Bitcoin, RGB technology, and self-custody. Stay ahead in blockchain
                        innovations!
                    </p>
                </div>
            </section>

            <section className="blog-listing">
                <div className="container blog-listing__inner">
                    {blogPosts.map((post) => (
                        <article key={post.slug} className="blog-card card-surface">
                            <Link className="blog-card__content" href={`/blog/${post.slug}`}>
                                <div className="blog-card__image-wrap">
                                    <img className="blog-card__image" src={post.imageSrc} alt={post.imageAlt} />
                                </div>
                                <h2>
                                    {post.title}
                                </h2>
                                <p>{post.excerpt}</p>
                                <span className="blog-card__link">Read More</span>
                            </Link>
                        </article>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default BlogPage;