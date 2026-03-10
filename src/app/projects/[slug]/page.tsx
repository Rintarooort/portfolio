import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
  getProjectBySlug,
  getAllProjects,
  categoryConfig,
} from "@/data/projects";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const projects = getAllProjects();
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return { title: "Project Not Found" };
  }

  return {
    title: `${project.title} | Projects`,
    description: project.description,
  };
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const category = categoryConfig.find((c) => c.key === project.category);
  const allProjects = getAllProjects();
  const relatedProjects = allProjects
    .filter((p) => p.category === project.category && p.slug !== slug)
    .slice(0, 2);

  return (
    <div className="max-w-4xl mx-auto px-6 py-16">
      {/* Back Link */}
      <Link
        href="/projects"
        className="inline-flex items-center gap-2 text-gray-400 hover:text-gray-900 transition-colors mb-12 group"
      >
        <svg
          className="w-4 h-4 group-hover:-translate-x-1 transition-transform"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M7 16l-4-4m0 0l4-4m-4 4h18"
          />
        </svg>
        Back to Projects
      </Link>

      {/* Header */}
      <header className="mb-12">
        {/* Category & Date */}
        <div className="flex flex-wrap items-center gap-3 mb-6">
          {category && (
            <span className="px-4 py-2 bg-indigo-50 text-indigo-700 rounded-full font-medium flex items-center gap-2">
              <span>{category.icon}</span>
              {category.label}
            </span>
          )}
          <span className="text-gray-400">
            {project.date.split("-")[0]}年{project.date.split("-")[1]}月
          </span>
        </div>

        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 leading-tight">
          {project.title}
        </h1>

        <p className="text-xl text-gray-500 mb-6">{project.description}</p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1.5 bg-gray-100 text-gray-700 rounded-full text-sm"
            >
              {tag}
            </span>
          ))}
        </div>

        {project.links && project.links.length > 0 && (
          <div className="mt-8 card p-5 md:p-6 bg-gradient-to-br from-indigo-50 to-white border-indigo-100">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-indigo-600 mb-4">
              Open Link
            </p>
            <div className="flex flex-wrap gap-3">
              {project.links.map((link) => (
                <a
                  key={link.url}
                  href={link.url}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex min-w-[220px] items-center justify-between gap-4 px-5 py-4 rounded-2xl bg-gray-900 text-white font-semibold shadow-lg shadow-gray-900/15 hover:bg-indigo-600 hover:-translate-y-0.5 transition-all duration-200"
                >
                  <div>
                    <p>{link.label}</p>
                    <p className="text-xs font-medium text-white/70 group-hover:text-white/80">
                      Tap to open
                    </p>
                  </div>
                  <svg
                    className="w-5 h-5 flex-shrink-0"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M7 17L17 7M17 7H7M17 7V17"
                    />
                  </svg>
                </a>
              ))}
            </div>
          </div>
        )}
      </header>

      {/* Hero Image */}
      {project.image && (
        <div className="relative w-full h-64 md:h-80 mb-12 rounded-2xl overflow-hidden">
          <Image
            src={project.image}
            alt={project.title}
            fill
            className={project.imageFit === "contain" ? "object-contain p-6" : "object-cover"}
          />
        </div>
      )}

      {project.detailImages && project.detailImages.length > 0 && (
        <section className="mb-12">
          <div className="grid gap-4 md:grid-cols-2">
            {project.detailImages.map((imageSrc, index) => (
              <div
                key={imageSrc}
                className="relative h-56 rounded-2xl overflow-hidden bg-gray-100"
              >
                <Image
                  src={imageSrc}
                  alt={`${project.title} ${index + 1}`}
                  fill
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </section>
      )}

      {project.detailVideos && project.detailVideos.length > 0 && (
        <section className="mb-12">
          <div className="grid gap-4">
            {project.detailVideos.map((videoSrc) => (
              <div
                key={videoSrc}
                className="w-full max-w-2xl mx-auto rounded-2xl overflow-hidden bg-gray-100 border border-gray-200"
              >
                <video
                  controls
                  playsInline
                  preload="metadata"
                  className="w-full h-auto"
                >
                  <source src={videoSrc} />
                  お使いのブラウザでは動画を再生できません。
                </video>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Content */}
      <div className="space-y-8">
        {/* Overview */}
        <section className="card p-8">
          <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
            <span className="w-8 h-8 rounded-lg bg-indigo-100 flex items-center justify-center text-indigo-600">
              📋
            </span>
            Overview
          </h2>
          <p className="text-gray-600 leading-relaxed">{project.overview}</p>
        </section>

        {/* Background */}
        {project.background && (
          <section className="card p-8">
            <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
              <span className="w-8 h-8 rounded-lg bg-amber-100 flex items-center justify-center text-amber-600">
                💡
              </span>
              Background
            </h2>
            <p className="text-gray-600 leading-relaxed">{project.background}</p>
          </section>
        )}

        {/* Role */}
        {project.role && project.role.length > 0 && (
          <section className="card p-8">
            <h2 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
              <span className="w-8 h-8 rounded-lg bg-emerald-100 flex items-center justify-center text-emerald-600">
                👤
              </span>
              My Role
            </h2>
            <div className="grid gap-4 md:grid-cols-2">
              {project.role.map((r, i) => (
                <div
                  key={i}
                  className="p-4 bg-gradient-to-br from-gray-50 to-white rounded-xl border border-gray-100"
                >
                  <p className="font-bold text-gray-900 mb-1">{r.area}</p>
                  <p className="text-gray-500 text-sm">{r.detail}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Tech Stack */}
        <section className="card p-8">
          <h2 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
            <span className="w-8 h-8 rounded-lg bg-purple-100 flex items-center justify-center text-purple-600">
              🛠
            </span>
            Tech Stack
          </h2>
          <div className="space-y-4">
            {project.techStack.map((stack, i) => (
              <div key={i} className="flex items-start gap-4">
                <span className="text-sm font-medium text-gray-400 w-24 flex-shrink-0">
                  {stack.category}
                </span>
                <div className="flex flex-wrap gap-2">
                  {stack.items.map((item) => (
                    <span
                      key={item}
                      className="px-3 py-1 bg-purple-50 text-purple-700 rounded-full text-sm"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Features */}
        {project.features && project.features.length > 0 && (
          <section className="card p-8">
            <h2 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
              <span className="w-8 h-8 rounded-lg bg-cyan-100 flex items-center justify-center text-cyan-600">
                ✨
              </span>
              Features
            </h2>
            <div className="grid gap-3 md:grid-cols-2">
              {project.features.map((feature, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl"
                >
                  <span className="w-6 h-6 rounded-full bg-cyan-100 text-cyan-600 flex items-center justify-center text-xs font-bold">
                    {i + 1}
                  </span>
                  <span className="text-gray-700">{feature}</span>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Challenges */}
        {project.challenges && project.challenges.length > 0 && (
          <section className="card p-8">
            <h2 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
              <span className="w-8 h-8 rounded-lg bg-rose-100 flex items-center justify-center text-rose-600">
                🎯
              </span>
              Challenges
            </h2>
            <ul className="space-y-3">
              {project.challenges.map((challenge, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="text-rose-500 mt-1">•</span>
                  <span className="text-gray-600">{challenge}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Outcome */}
        {project.outcome && project.outcome.length > 0 && (
          <section className="card p-8 bg-gradient-to-br from-indigo-50 to-purple-50 border-indigo-100">
            <h2 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
              <span className="w-8 h-8 rounded-lg bg-white flex items-center justify-center">
                🎉
              </span>
              Outcome
            </h2>
            <ul className="space-y-3">
              {project.outcome.map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="text-indigo-500 mt-1">✓</span>
                  <span className="text-gray-700 font-medium">{item}</span>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>

      {/* Related Projects */}
      {relatedProjects.length > 0 && (
        <section className="mt-16 pt-12 border-t border-gray-100">
          <h2 className="text-xl font-bold text-gray-900 mb-6">
            Related Projects
          </h2>
          <div className="grid gap-4 md:grid-cols-2">
            {relatedProjects.map((p) => (
              <Link
                key={p.slug}
                href={`/projects/${p.slug}`}
                className="card p-6 group hover:border-indigo-200"
              >
                <h3 className="font-bold text-gray-900 group-hover:text-indigo-600 transition-colors mb-2">
                  {p.title}
                </h3>
                <p className="text-sm text-gray-500 line-clamp-2">
                  {p.description}
                </p>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Back to Projects */}
      <div className="mt-12 pt-8 border-t border-gray-100">
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 text-indigo-600 hover:text-indigo-800 transition-colors group font-medium"
        >
          <svg
            className="w-4 h-4 group-hover:-translate-x-1 transition-transform"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M7 16l-4-4m0 0l4-4m-4 4h18"
            />
          </svg>
          他のプロジェクトを見る
        </Link>
      </div>
    </div>
  );
}
