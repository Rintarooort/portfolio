import Link from "next/link";
import Image from "next/image";
import { getFeaturedProjects, type Project } from "@/data/projects";

const skillGroups = [
  {
    title: "Backend",
    badgeClass: "bg-emerald-100 text-emerald-700",
    barClass: "bg-gradient-to-r from-emerald-500 to-emerald-400",
    skills: [
      { name: "Python", level: 4, note: "4年ほど継続して使用" },
      { name: "FastAPI", level: 3, note: "約1年、API実装経験あり" },
      { name: "Django", level: 2, note: "基本的な実装・運用が可能" },
      { name: "MySQL", level: 3, note: "クエリ効率まで考えて設計できる" },
    ],
  },
  {
    title: "Frontend",
    badgeClass: "bg-cyan-100 text-cyan-700",
    barClass: "bg-gradient-to-r from-cyan-500 to-sky-400",
    skills: [
      { name: "TypeScript", level: 1, note: "簡単なコードが少し分かる" },
      { name: "React", level: 1, note: "基本的な仕組みを少し理解" },
    ],
  },
  {
    title: "AI / ML",
    badgeClass: "bg-indigo-100 text-indigo-700",
    barClass: "bg-gradient-to-r from-indigo-500 to-violet-400",
    skills: [
      { name: "LLM", level: 3, note: "プロンプト設計・活用経験あり" },
      { name: "機械学習", level: 2, note: "基礎実装・評価・チューニング" },
    ],
  },
] as const;

function ProjectCard({ project }: { project: Project }) {
  return (
    <Link href={`/projects/${project.slug}`} className="group block h-full">
      <article className="card p-6 h-full flex flex-col">
        {project.image && (
          <div className="relative w-full h-36 mb-4 rounded-xl overflow-hidden bg-gray-100">
            <Image
              src={project.image}
              alt={project.title}
              fill
              className={`${project.imageFit === "contain" ? "object-contain p-4" : "object-cover"} group-hover:scale-105 transition-transform duration-300`}
            />
          </div>
        )}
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
        </div>
      </article>
    </Link>
  );
}

export default function Home() {
  const featuredProjects = getFeaturedProjects();

  return (
    <div className="max-w-5xl mx-auto px-6">
      {/* Hero Section */}
      <section className="min-h-[75vh] flex flex-col justify-center py-20">
        <div className="grid md:grid-cols-5 gap-12 items-center">
          <div className="md:col-span-3">
            <p className="text-indigo-600 font-medium mb-4 animate-fade-in-up">
              Rintaro Toyama / 京都大学
            </p>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 leading-[1.1] mb-6 animate-fade-in-up delay-100">
              Building the
              <br />
              <span className="gradient-text">Future</span> with
              <br />
              Code & AI
            </h1>
            <p className="text-xl text-gray-500 leading-relaxed mb-10 animate-fade-in-up delay-200">
              AI・機械学習とモダンなWeb技術を組み合わせて、
              <br className="hidden sm:block" />
              価値あるプロダクトを創り出すことに情熱を注いでいます。
            </p>
            <div className="flex flex-wrap gap-4 animate-fade-in-up delay-300">
              <Link
                href="/projects"
                className="px-8 py-4 bg-gray-900 text-white rounded-full font-medium hover:bg-gray-800 hover:shadow-lg hover:shadow-gray-900/20 transition-all duration-300"
              >
                View Projects
              </Link>
              <Link
                href="/about"
                className="px-8 py-4 border border-gray-200 text-gray-700 rounded-full font-medium hover:border-gray-300 hover:bg-gray-50 transition-all duration-300"
              >
                About Me
              </Link>
            </div>
          </div>
          <div className="md:col-span-2 flex justify-center animate-fade-in-up delay-200">
            <div className="relative w-64 h-64 md:w-72 md:h-72 lg:w-80 lg:h-80">
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-200 via-purple-200 to-pink-200 rounded-3xl rotate-6 opacity-60" />
              <div className="absolute inset-0 bg-white rounded-3xl shadow-xl overflow-hidden">
                <Image
                  src="/images/profile/A0D255CC-1874-4115-A766-E58C9EF9E40F_1_105_c.jpeg"
                  alt="Rintaro Toyama"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-24 border-t border-gray-100">
        <div className="flex items-baseline gap-4 mb-12">
          <h2 className="text-sm font-medium text-gray-500 uppercase tracking-wider">
            Skills
          </h2>
          <div className="flex-1 h-px bg-gray-100" />
        </div>

        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-gray-500">
            自己評価ベースのスキルレベルです。
          </p>
          <p className="text-xs text-gray-400">
            Lv.1 基礎理解 / Lv.3 実装可能 / Lv.5 専門性高
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {skillGroups.map((group) => (
            <div key={group.title} className="card p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-gray-900">
                  {group.title}
                </h3>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-medium ${group.badgeClass}`}
                >
                  Self Rating
                </span>
              </div>

              <div className="space-y-5">
                {group.skills.map((skill) => (
                  <div key={skill.name}>
                    <div className="flex items-start justify-between gap-3 mb-2">
                      <div>
                        <p className="font-medium text-gray-900">{skill.name}</p>
                        <p className="text-xs text-gray-400">{skill.note}</p>
                      </div>
                      <span className="text-sm font-semibold text-gray-500 whitespace-nowrap">
                        Lv.{skill.level} / 5
                      </span>
                    </div>
                    <div className="h-2 rounded-full bg-gray-100 overflow-hidden">
                      <div
                        className={`h-full rounded-full ${group.barClass}`}
                        style={{ width: `${skill.level * 20}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Projects Section */}
      <section className="py-24 border-t border-gray-100">
        <div className="flex items-center justify-between mb-12">
          <div className="flex items-baseline gap-4">
            <h2 className="text-sm font-medium text-gray-500 uppercase tracking-wider">
              Featured Projects
            </h2>
            <div className="hidden sm:block w-24 h-px bg-gray-100" />
          </div>
          <Link
            href="/projects"
            className="text-sm text-gray-500 hover:text-gray-900 transition-colors flex items-center gap-2 group"
          >
            View all
            <svg
              className="w-4 h-4 group-hover:translate-x-1 transition-transform"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </Link>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {featuredProjects.slice(0, 4).map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>
    </div>
  );
}
