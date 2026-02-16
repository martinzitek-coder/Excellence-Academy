import Link from "next/link";
import { getFeaturedCourses, courses } from "@/data/courses";

function StarRating({ rating }: { rating: number }) {
  return (
    <span className="text-sm font-medium text-amber-500">
      {"★".repeat(Math.round(rating))} {rating.toFixed(1)}
    </span>
  );
}

export default function HomePage() {
  const featured = getFeaturedCourses();
  const totalStudents = courses.reduce((sum, c) => sum + c.studentsEnrolled, 0);

  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-indigo-600 to-purple-700 px-6 py-24 text-white">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="text-5xl font-bold leading-tight tracking-tight">
            Unlock Your Potential with
            <br />
            <span className="text-indigo-200">Excellence Academy</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-indigo-100">
            Learn from industry experts with hands-on courses in development,
            design, data science, marketing, and more. Start your journey today.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <Link
              href="/courses"
              className="rounded-lg bg-white px-8 py-3 font-semibold text-indigo-600 transition-colors hover:bg-indigo-50"
            >
              Browse Courses
            </Link>
            <Link
              href="/courses"
              className="rounded-lg border-2 border-white px-8 py-3 font-semibold text-white transition-colors hover:bg-white/10"
            >
              Learn More
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-b border-gray-200 bg-white px-6 py-12">
        <div className="mx-auto flex max-w-4xl flex-wrap justify-center gap-12 text-center">
          <div>
            <div className="text-3xl font-bold text-indigo-600">
              {courses.length}+
            </div>
            <div className="mt-1 text-sm text-gray-600">Expert Courses</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-indigo-600">
              {totalStudents.toLocaleString()}+
            </div>
            <div className="mt-1 text-sm text-gray-600">Students Enrolled</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-indigo-600">4.8</div>
            <div className="mt-1 text-sm text-gray-600">Average Rating</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-indigo-600">50+</div>
            <div className="mt-1 text-sm text-gray-600">Expert Instructors</div>
          </div>
        </div>
      </section>

      {/* Featured Courses */}
      <section className="px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-gray-900">
              Featured Courses
            </h2>
            <p className="mt-2 text-gray-600">
              Our highest-rated courses to get you started
            </p>
          </div>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((course) => (
              <Link
                key={course.id}
                href={`/courses/${course.id}`}
                className="group rounded-xl border border-gray-200 bg-white p-6 transition-shadow hover:shadow-lg"
              >
                <div className="mb-4 flex h-40 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-50 to-purple-50 text-4xl">
                  {course.category === "Development"
                    ? "< />"
                    : course.category === "Data Science"
                      ? "{ }"
                      : course.category === "Design"
                        ? "Aa"
                        : "..."}
                </div>
                <span className="inline-block rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-600">
                  {course.category}
                </span>
                <h3 className="mt-3 text-lg font-semibold text-gray-900 group-hover:text-indigo-600">
                  {course.title}
                </h3>
                <p className="mt-2 line-clamp-2 text-sm text-gray-600">
                  {course.description}
                </p>
                <div className="mt-4 flex items-center justify-between">
                  <StarRating rating={course.rating} />
                  <span className="text-lg font-bold text-gray-900">
                    ${course.price}
                  </span>
                </div>
                <div className="mt-2 text-xs text-gray-500">
                  {course.instructor} &middot; {course.duration} &middot;{" "}
                  {course.lessonsCount} lessons
                </div>
              </Link>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link
              href="/courses"
              className="inline-block rounded-lg bg-indigo-600 px-8 py-3 font-semibold text-white transition-colors hover:bg-indigo-700"
            >
              View All Courses
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gray-50 px-6 py-20">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold text-gray-900">
            Ready to Start Learning?
          </h2>
          <p className="mt-4 text-gray-600">
            Join thousands of students already learning on Excellence Academy.
            Get access to all courses and start building your skills today.
          </p>
          <Link
            href="/courses"
            className="mt-8 inline-block rounded-lg bg-indigo-600 px-8 py-3 font-semibold text-white transition-colors hover:bg-indigo-700"
          >
            Get Started for Free
          </Link>
        </div>
      </section>
    </>
  );
}
