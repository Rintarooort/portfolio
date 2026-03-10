import Link from "next/link";

type ProjectCardProps = {
  slug: string;
  title: string;
  description: string;
  tags: string[];
};

export default function ProjectCard({
  slug,
  title,
  description,
  tags,
}: ProjectCardProps) {
  return (
    <Link href={`/projects/${slug}`} className="group block h-full">
      <article className="card p-6 h-full flex flex-col">
        <div className="flex items-start justify-between gap-4 mb-3">
          <h3 className="text-lg font-semibold text-gray-900 group-hover:text-indigo-600 transition-colors">
            {title}
          </h3>
          <svg
            className="w-5 h-5 text-gray-300 group-hover:text-indigo-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all flex-shrink-0 mt-0.5"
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
        <p className="text-gray-500 text-sm mb-4 flex-grow line-clamp-2">
          {description}
        </p>
        <div className="flex flex-wrap gap-1.5">
          {tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-1 bg-gray-100 text-gray-600 text-xs rounded-full"
            >
              {tag}
            </span>
          ))}
          {tags.length > 3 && (
            <span className="px-2.5 py-1 text-gray-400 text-xs">
              +{tags.length - 3}
            </span>
          )}
        </div>
      </article>
    </Link>
  );
}
