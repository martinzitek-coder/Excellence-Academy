import Link from "next/link";
import { courses, categories } from "@/data/courses";

export const metadata = {
  title: "Courses - Excellence Academy",
  description: "Browse all courses available on Excellence Academy.",
};

function LevelBadge({ level }: { level: string }) {
  const colors: Record<string, string> = {
    Beginner: "bg-green-50 text-green-700",
    Intermediate: "bg-yellow-50 text-yellow-700",
    Advanced: "bg-red-50 text-red-700",
  };
  return (
    <span
      className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${colors[level] ?? "bg-gray-50 text-gray-700"}`}
    >
      {level}
    </span>
  );
}

export default function CoursesPage() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">All Courses</h1>
        <p className="mt-2 text-gray-600">
          Explore our catalog of {courses.length} expert-led courses
        </p>
      </div>

      {/* Category pills */}
      <div className="mb-8 flex flex-wrap gap-2">
        <span className="rounded-full bg-indigo-600 px-4 py-1.5 text-sm font-medium text-white">
          All
        </span>
        {categories.map((cat) => (
          <span
            key={cat}
            className="rounded-full border border-gray-300 px-4 py-1.5 text-sm font-medium text-gray-600 transition-colors hover:border-indigo-300 hover:text-indigo-600"
          >
            {cat}
          </span>
        ))}
      </div>

      {/* Course grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {courses.map((course) => (
          <Link
            key={course.id}
            href={`/courses/${course.id}`}
            className="group flex flex-col rounded-xl border border-gray-200 bg-white transition-shadow hover:shadow-lg"
          >
            <div className="flex h-44 items-center justify-center rounded-t-xl bg-gradient-to-br from-indigo-50 to-purple-50 text-4xl font-light text-indigo-400">
              {course.category === "Development"
                ? "< />"
                : course.category === "Data Science"
                  ? "{ }"
                  : course.category === "Design"
                    ? "Aa"
                    : course.category === "Marketing"
                      ? "@"
                      : "..."}
            </div>
            <div className="flex flex-1 flex-col p-5">
              <div className="flex items-center gap-2">
                <span className="text-xs font-medium text-indigo-600">
                  {course.category}
                </span>
                <LevelBadge level={course.level} />
              </div>
              <h2 className="mt-2 text-lg font-semibold text-gray-900 group-hover:text-indigo-600">
                {course.title}
              </h2>
              <p className="mt-1 line-clamp-2 flex-1 text-sm text-gray-600">
                {course.description}
              </p>
              <div className="mt-4 flex items-center gap-2 text-sm text-gray-500">
                <span>{course.instructor}</span>
                <span>&middot;</span>
                <span>{course.duration}</span>
                <span>&middot;</span>
                <span>{course.lessonsCount} lessons</span>
              </div>
              <div className="mt-3 flex items-center justify-between border-t border-gray-100 pt-3">
                <span className="text-sm font-medium text-amber-500">
                  {"★".repeat(Math.round(course.rating))} {course.rating}
                </span>
                <span className="text-lg font-bold text-gray-900">
                  ${course.price}
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
