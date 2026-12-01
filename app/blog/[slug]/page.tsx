import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import JsonLd from "@/components/JsonLd";
import { POSTS, getPost } from "@/lib/posts";
import { SITE, waLink } from "@/lib/site";
import { abs, ORG_ID, pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return POSTS.map(p => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return pageMeta({
    title: post.title,
    description: post.description,
    path: `/blog/${post.slug}/`,
    type: "article",
    publishedTime: post.published,
    modifiedTime: post.updated,
  });
}

const fmt = (d: string) =>
  new Date(d + "T00:00:00+05:30").toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const { Body } = post;

  const article = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.published,
    dateModified: post.updated,
    inLanguage: "en-IN",
    mainEntityOfPage: abs(`/blog/${post.slug}/`),
    image: abs("/opengraph-image"),
    author: { "@type": "Organization", name: SITE.name, url: abs("/") },
    publisher: { "@id": ORG_ID },
  };

  return (
    <>
      <JsonLd data={article} />
      <PageHero
        crumbs={[{ name: "Guides", path: "/blog/" }, { name: post.tag, path: `/blog/${post.slug}/` }]}
        title={post.title}
      >
        <p className="article-meta">
          Updated <time dateTime={post.updated}>{fmt(post.updated)}</time> · {post.readMins} min read
        </p>
      </PageHero>

      <section style={{ paddingTop: 48 }}>
        <div className="wrap two-col">
          <article className="prose">
            <Body />
          </article>
          <aside className="side-card">
            <h2 className="h3-like">Want us to handle it?</h2>
            <p className="muted small">We take care of the paperwork, installation and JVVNL net meter for you.</p>
            <div style={{ display: "grid", gap: 10, marginTop: 16 }}>
              <a className="btn btn-sun btn-block" href="/#quote">Book free site visit</a>
              <a className="btn btn-wa btn-block" href={waLink(`Hi, I have a question about: ${post.title}`)} target="_blank" rel="noopener">Ask on WhatsApp</a>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
