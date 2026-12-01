import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { posts } from "@/lib/blog";
type Props = { params: { slug: string } };
export const dynamicParams = false;
export function generateStaticParams() { return posts.map(post => ({ slug: post.slug })); }
export function generateMetadata({ params }: Props): Metadata {
  const post = posts.find(item => item.slug === params.slug);
  if (!post) return {};
  return { title: post.title, description: post.excerpt, alternates: { canonical: `/blog/${post.slug}` }, openGraph: { type: "article", title: post.title, description: post.excerpt, publishedTime: post.date } };
}
export default function BlogArticle({ params }: Props) {
  const post = posts.find(item => item.slug === params.slug);
  if (!post) notFound();
  return <article className="page-shell"><header className="page-hero"><div className="section-label">LEGAL HELP OFFICE / {post.category}</div><h1 className="article-title">{post.title}</h1><p>{post.readTime} · {new Date(`${post.date}T00:00:00`).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}</p></header><div className="article-body page-content">{post.body.map((paragraph, index) => <p key={index}>{paragraph}</p>)}<div className="article-notice">This article is for general legal awareness and educational purposes only. It is not legal advice or a legal opinion. Laws and their interpretation may change; obtain advice based on the facts of your matter.</div><Link className="text-link" href="/blog">← BACK TO ALL ARTICLES</Link></div></article>;
}
