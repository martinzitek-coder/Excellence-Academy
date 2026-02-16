import Link from "next/link";
import { notFound } from "next/navigation";
import { getCourseById, courses } from "@/data/courses";

export function generateStaticParams() {
  return courses.map((course) => ({ id: course.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const course = getCourseById(id);
  if (!course) return { title: "Course Not Found" };
  return {
    title: `${course.title} - Excellence Academy`,
    description: course.description,
  };
}

export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const course = getCourseById(id);

  if (!course) {
    notFound();
  }

  const levelColors: Record<string, string> = {
    Beginner: "bg-green-50 text-green-700",
    Intermediate: "bg-yellow-50 text-yellow-700",
    Advanced: "bg-red-50 text-red-700",
  };

  return (
    <div>
      {/* Course hero */}
      <section className="bg-gradient-to-br from-indigo-600 to-purple-700 px-6 py-16 text-white">
        <div className="mx-auto max-w-4xl">
          <Link
            href="/courses"
            className="mb-4 inline-flex items-center text-sm text-indigo-200 hover:text-white"
          >
            &larr; Back to Courses
          </Link>
          <div className="flex items-center gap-3">
            <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-medium">
              {course.category}
            </span>
            <span
              className={`rounded-full px-3 py-1 text-xs font-medium ${levelColors[course.level]}`}
            >
              {course.level}
            </span>
          </div>
          <h1 className="mt-4 text-4xl font-bold">{course.title}</h1>
          <p className="mt-4 max-w-2xl text-lg text-indigo-100">
            {course.description}
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-6 text-sm text-indigo-100">
            <span>By {course.instructor}</span>
            <span className="text-amber-300">
              {"★".repeat(Math.round(course.rating))} {course.rating} rating
            </span>
            <span>
              {course.studentsEnrolled.toLocaleString()} students enrolled
            </span>
            <span>
              {course.duration} &middot; {course.lessonsCount} lessons
            </span>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-4xl px-6 py-12">
        <div className="grid gap-12 lg:grid-cols-3">
          {/* Course content */}
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold text-gray-900">
              About This Course
            </h2>
            <p className="mt-4 leading-relaxed text-gray-600">
              {course.longDescription}
            </p>

            <h2 className="mt-10 text-2xl font-bold text-gray-900">
              Course Lessons
            </h2>
            <div className="mt-4 divide-y divide-gray-200 rounded-xl border border-gray-200">
              {course.lessons.map((lesson, index) => (
                <div
                  key={lesson.id}
                  className="flex items-start gap-4 p-4 transition-colors hover:bg-gray-50"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-indigo-50 text-sm font-semibold text-indigo-600">
                    {index + 1}
                  </span>
                  <div className="flex-1">
                    <h3 className="font-medium text-gray-900">
                      {lesson.title}
                    </h3>
                    <p className="mt-1 text-sm text-gray-500">
                      {lesson.description}
                    </p>
                  </div>
                  <span className="shrink-0 text-sm text-gray-400">
                    {lesson.duration}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <div>
            <div className="sticky top-8 rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
              <div className="text-3xl font-bold text-gray-900">
                ${course.price}
              </div>
              <button className="mt-4 w-full rounded-lg bg-indigo-600 py-3 font-semibold text-white transition-colors hover:bg-indigo-700">
                Enroll Now
              </button>
              <button className="mt-2 w-full rounded-lg border border-gray-300 py-3 font-semibold text-gray-700 transition-colors hover:bg-gray-50">
                Add to Wishlist
              </button>
              <div className="mt-6 space-y-3 text-sm text-gray-600">
                <div className="flex justify-between">
                  <span>Duration</span>
                  <span className="font-medium text-gray-900">
                    {course.duration}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Lessons</span>
                  <span className="font-medium text-gray-900">
                    {course.lessonsCount}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Level</span>
                  <span className="font-medium text-gray-900">
                    {course.level}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Instructor</span>
                  <span className="font-medium text-gray-900">
                    {course.instructor}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
