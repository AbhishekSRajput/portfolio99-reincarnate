import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { notes } from "@/lib/content";
import { Arrow } from "@/components/icons";
import { pageMetadata } from "@/lib/seo";
import { siteHref } from "@/lib/site-urls";
type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return notes.map(({ slug }) => ({ slug }));
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const note = notes.find((n) => n.slug === slug);
  return note
    ? pageMetadata({
        title: `${note.title} — CodeCube99`,
        description: note.excerpt,
        url: siteHref(`/journal/${note.slug}/`),
      })
    : {};
}
export default async function NotePage({ params }: Props) {
  const { slug } = await params;
  const note = notes.find((n) => n.slug === slug);
  if (!note) notFound();
  return (
    <main id="main-content" className="inner-page article-page section-wrap">
      <Link href="/journal" className="breadcrumb">
        ← Back to the notebook
      </Link>
      <article>
        <p className="eyebrow">
          {note.category} <span> / {note.date}</span>
        </p>
        <h1 className="page-heading">{note.title}</h1>
        <p className="page-intro">{note.excerpt}</p>
        <div className="article-body">
          {note.body.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <section className="article-ai-guidance" aria-labelledby="ai-guidance-title">
          <h2 id="ai-guidance-title">Working with AI</h2>
          <div className="article-guidance-groups">
            <div>
              <h3>Do</h3>
              <ul>
                {note.aiGuidance.do.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3>Avoid</h3>
              <ul>
                {note.aiGuidance.avoid.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>
        <section className="article-resources" aria-labelledby="resources-title">
          <h2 id="resources-title">Further reading</h2>
          <ul>
            {note.resources.map((resource) => (
              <li key={resource.href}>
                <a href={resource.href}>{resource.title}</a>
                <p>{resource.description}</p>
              </li>
            ))}
          </ul>
        </section>
        <a
          className="text-link"
          href={`mailto:codecube99@gmail.com?subject=${encodeURIComponent(note.title)}`}
        >
          Have a perspective on this? Let’s talk <Arrow diagonal />
        </a>
      </article>
    </main>
  );
}
