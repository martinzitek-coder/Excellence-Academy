import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Excellence Academy - Online Learning Platform",
  description:
    "Unlock your potential with expert-led online courses in development, design, data science, and more.",
};

function Header() {
  return (
    <header className="border-b border-gray-200 bg-white">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link href="/" className="text-2xl font-bold text-indigo-600">
          Excellence Academy
        </Link>
        <div className="flex items-center gap-8">
          <Link
            href="/courses"
            className="text-gray-600 transition-colors hover:text-indigo-600"
          >
            Courses
          </Link>
          <button className="rounded-lg bg-indigo-600 px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-indigo-700">
            Sign In
          </button>
        </div>
      </nav>
    </header>
  );
}

function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-gray-50">
      <div className="mx-auto max-w-7xl px-6 py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <div>
            <h3 className="text-lg font-bold text-gray-900">
              Excellence Academy
            </h3>
            <p className="mt-2 text-sm text-gray-600">
              Empowering learners worldwide with high-quality online education.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-gray-900">Platform</h4>
            <ul className="mt-2 space-y-2 text-sm text-gray-600">
              <li>
                <Link href="/courses" className="hover:text-indigo-600">
                  Browse Courses
                </Link>
              </li>
              <li>
                <Link href="/" className="hover:text-indigo-600">
                  Become an Instructor
                </Link>
              </li>
              <li>
                <Link href="/" className="hover:text-indigo-600">
                  Pricing
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-gray-900">Support</h4>
            <ul className="mt-2 space-y-2 text-sm text-gray-600">
              <li>
                <Link href="/" className="hover:text-indigo-600">
                  Help Center
                </Link>
              </li>
              <li>
                <Link href="/" className="hover:text-indigo-600">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/" className="hover:text-indigo-600">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t border-gray-200 pt-8 text-center text-sm text-gray-500">
          &copy; {new Date().getFullYear()} Excellence Academy. All rights
          reserved.
        </div>
      </div>
    </footer>
  );
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col bg-white text-gray-900 antialiased">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
