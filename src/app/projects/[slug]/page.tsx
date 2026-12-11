import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllPosts } from "@/lib/posts";
import { getAllProjects, getProject } from "@/lib/projects";
import { SITE, absoluteUrl } from "@/lib/site";
import ProjectGallery from "./ProjectGallery";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function generateStaticParams() {
  return getAllProjects().map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};

  const url = `/projects/${project.slug}/`;
  const cover = project.cover ? absoluteUrl(project.cover) : absoluteUrl("/images/profile.jpg");

  return {
    title: `${project.title} — Parth Sarthi`,
    description: project.summary,
    keywords: [project.title, project.role, ...project.stack],
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      title: project.title,
      description: project.summary,
      url,
      authors: [SITE.name],
      images: [{ url: cover, width: 1200, height: 630, alt: project.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: project.title,
      description: project.summary,
      images: [cover],
    },
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const resolveSrc = (src: string) =>
    /^https?:\/\//.test(src) ? src : `${basePath}${src}`;
  const gallery = (
    project.gallery.length > 0
      ? project.gallery
      : project.cover
        ? [project.cover]
        : []
  ).map(resolveSrc);

  const posts = getAllPosts().filter((post) =>
    post.tags.some((tag) => tag.toLowerCase() === project.title.toLowerCase())
  );

  return (
    <article className="px-6 lg:px-10 pt-24 pb-24">
      <div className="max-w-4xl mx-auto">
        <Link
          href="/#projects"
          className="font-mono text-[10px] tracking-widest uppercase opacity-60 hover:text-sakura transition-colors"
        >
          ← Back to selected work
        </Link>

        <div className="mt-8 flex items-center gap-3 font-mono text-[10px] tracking-widest uppercase opacity-60">
          <span>{project.role}</span>
          <span>·</span>
          <span>{project.year}</span>
        </div>

        <h1 className="font-display text-4xl lg:text-6xl mt-3 leading-[0.95]">
          {project.title}
        </h1>

        <p className="mt-5 max-w-3xl text-lg text-foreground/75 leading-relaxed">
          {project.summary}
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.stack.map((item) => (
            <span
              key={item}
              className="font-mono text-[10px] tracking-widest uppercase px-2.5 py-1 bg-card border border-foreground/10 rounded-full"
            >
              {item}
            </span>
          ))}
        </div>

        {gallery.length > 0 && (
          <ProjectGallery images={gallery} title={project.title} />
        )}

        <div
          className="blog-prose mt-12"
          dangerouslySetInnerHTML={{ __html: project.html }}
        />

        {posts.length > 0 && (
          <section className="mt-16">
            <h2 className="font-display text-3xl lg:text-4xl">Blogs</h2>
            <div className="mt-6 space-y-5">
              {posts.map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}/`}
                  className="group block p-6 sm:p-8 bg-card rounded-3xl border border-foreground/5 hover:-translate-y-1 hover:shadow-2xl transition-all duration-500"
                >
                  <div className="flex flex-wrap items-center gap-3 font-mono text-[10px] tracking-widest uppercase opacity-60">
                    <span>{post.dateLabel}</span>
                  </div>
                  <h3 className="font-display text-3xl mt-2 group-hover:text-sakura transition-colors">
                    {post.title}
                  </h3>
                  <p className="mt-3 text-foreground/75 leading-relaxed">{post.excerpt}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {post.tags.map((tag) => (
                      <span
                        key={tag}
                        className="font-mono text-[10px] tracking-widest uppercase px-2.5 py-1 bg-background border border-foreground/10 rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        <div className="mt-14 pt-8 border-t border-foreground/10">
          <Link
            href="/#projects"
            className="font-mono text-[10px] tracking-widest uppercase opacity-60 hover:text-sakura transition-colors"
          >
            ← Back to selected work
          </Link>
        </div>
      </div>
    </article>
  );
}
