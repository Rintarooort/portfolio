import Link from "next/link";
import Image from "next/image";
import {
  getAllProjects,
  categoryConfig,
  type Project,
} from "@/data/projects";

export const metadata = {
  title: "Projects | Rintaro Toyama",
  description: "これまでに取り組んだプロジェクト一覧",
};

function ProjectCard({ project }: { project: Project }) {
  return (
    <Link href={`/projects/${project.slug}`} className="group block h-full">
      <article className="card p-6 h-full flex flex-col">
        {/* Image */}
        {project.image && (
          <div className="relative w-full h-40 mb-4 rounded-xl overflow-hidden bg-gray-100">
            <Image
              src={project.image}
              alt={project.title}
              fill
              className={`${project.imageFit === "contain" ? "object-contain p-4" : "object-cover"} group-hover:scale-105 transition-transform duration-300`}
            />
          </div>
        )}

        {/* Content */}
        <div className="flex-1 flex flex-col">
          <div className="flex items-start justify-between gap-3 mb-2">
            <h3 className="text-lg font-bold text-gray-900 group-hover:text-indigo-600 transition-colors">
              {project.title}
            </h3>
            <svg
              className="w-5 h-5 text-gray-300 group-hover:text-indigo-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all flex-shrink-0 mt-1"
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
          </div>
          <p className="text-gray-500 text-sm mb-4 flex-1 line-clamp-2">
            {project.description}
          </p>
          <div className="flex flex-wrap gap-1.5">
            {project.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-1 bg-gray-100 text-gray-600 text-xs rounded-full"
              >
                {tag}
              </span>
            ))}
            {project.tags.length > 3 && (
              <span className="px-2.5 py-1 text-gray-400 text-xs">
                +{project.tags.length - 3}
              </span>
            )}
          </div>
        </div>
      </article>
    </Link>
  );
}

function CategorySection({
  category,
  projects,
}: {
  category: (typeof categoryConfig)[0];
  projects: Project[];
}) {
  if (projects.length === 0) return null;

  return (
    <section className="mb-20">
      <div className="flex items-center gap-4 mb-8">
        <span className="text-3xl">{category.icon}</span>
        <div>
          <h2 className="text-2xl font-bold text-gray-900">{category.label}</h2>
          <p className="text-sm text-gray-400">{category.labelEn}</p>
        </div>
        <div className="flex-1 h-px bg-gradient-to-r from-gray-200 to-transparent" />
        <span className="text-sm text-gray-400 font-medium">
          {projects.length} projects
        </span>
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </section>
  );
}

export default function ProjectsPage() {
  const allProjects = getAllProjects();

  const projectsByCategory = categoryConfig.map((config) => ({
    category: config,
    projects: allProjects.filter((p) => p.category === config.key),
  }));

  const totalTechs = new Set(allProjects.flatMap((p) => p.tags)).size;

  return (
    <div className="max-w-6xl mx-auto px-6 py-16">
      {/* Header */}
      <div className="text-center mb-16">
        <p className="text-indigo-600 font-medium mb-3 animate-fade-in-up">
          My Work
        </p>
        <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 animate-fade-in-up delay-100">
          Projects
        </h1>
        <p className="text-xl text-gray-500 max-w-2xl mx-auto animate-fade-in-up delay-200">
          これまでに取り組んだプロジェクト。
          <br />
          実務からハッカソン、研究開発まで幅広く取り組んできました。
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-20">
        <div className="card p-6 text-center group hover:border-indigo-200">
          <p className="text-4xl font-bold text-gray-900 mb-1 group-hover:text-indigo-600 transition-colors">
            {allProjects.length}
          </p>
          <p className="text-sm text-gray-400">Total</p>
        </div>
        <div className="card p-6 text-center group hover:border-indigo-200">
          <p className="text-4xl font-bold text-gray-900 mb-1 group-hover:text-indigo-600 transition-colors">
            {allProjects.filter((p) => p.category === "work").length}
          </p>
          <p className="text-sm text-gray-400">Work</p>
        </div>
        <div className="card p-6 text-center group hover:border-indigo-200">
          <p className="text-4xl font-bold text-gray-900 mb-1 group-hover:text-indigo-600 transition-colors">
            {allProjects.filter((p) => p.category === "hackathon").length}
          </p>
          <p className="text-sm text-gray-400">Hackathon</p>
        </div>
        <div className="card p-6 text-center group hover:border-indigo-200">
          <p className="text-4xl font-bold text-gray-900 mb-1 group-hover:text-indigo-600 transition-colors">
            {totalTechs}+
          </p>
          <p className="text-sm text-gray-400">Technologies</p>
        </div>
      </div>

      {/* Projects by Category */}
      {projectsByCategory.map(({ category, projects }) => (
        <CategorySection
          key={category.key}
          category={category}
          projects={projects}
        />
      ))}
    </div>
  );
}
