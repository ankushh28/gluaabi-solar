import Link from "next/link";
import PageHero from "@/components/PageHero";
import JsonLd from "@/components/JsonLd";
import { POSTS } from "@/lib/posts";
import { abs, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Rooftop Solar Guides for Jaipur",
  description: "Plain-language guides on rooftop solar in Jaipur: JVVNL net metering, costs, subsidy rules and upkeep.",
  path: "/blog/",
});

export default function BlogIndex() {
  const list = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: "Gulaabi Solar guides",
    url: abs("/blog/"),
    blogPost: POSTS.map(p => ({
      "@type": "BlogPosting",
      headline: p.title,
      url: abs(`/blog/${p.slug}/`),
      datePublished: p.published,
      dateModified: p.updated,
    })),
  };

  return (
    <>
      <JsonLd data={list} />
      <PageHero crumbs={[{ name: "Guides", path: "/blog/" }]} title="Solar guides for Jaipur">
        <p className="lead">Short, honest answers to common rooftop solar questions in Jaipur.</p>
      </PageHero>

      <section style={{ paddingTop: 48 }}>
        <div className="wrap">
          <div className="posts">
            {POSTS.map(({ slug, title, description, tag, thumb: { bg, color, Icon } }) => (
              <Link className="post" href={`/blog/${slug}/`} key={slug}>
                <div className="thumb" style={{ background: bg }}>
                  <Icon width={64} height={64} stroke={color} strokeWidth={1.6} />
                </div>
                <div className="body">
                  <span className="tag">{tag}</span>
                  <h2 className="h3-like">{title}</h2>
                  <p>{description}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
