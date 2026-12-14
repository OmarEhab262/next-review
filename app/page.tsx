import Link from "next/link";

export default function Home() {
  return (
    <div className="space-y-8">
      <section className="bg-blue-600 text-white rounded-2xl p-8 sm:p-12 text-center shadow-lg">
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-4">
          Welcome to NextApp
        </h1>
        <p className="text-blue-100 text-lg max-w-2xl mx-auto mb-8">
          A sleek, modern web application built with Next.js App Router and
          Tailwind CSS. Explore our pages to see nice styles and layouts!
        </p>
        <div className="flex justify-center gap-4 flex-wrap">
          <Link
            href="/products"
            className="bg-white text-blue-600 font-semibold px-6 py-3 rounded-lg shadow hover:bg-blue-50 transition-colors"
          >
            Explore Products
          </Link>
          <Link
            href="/about"
            className="bg-blue-700 text-white font-semibold px-6 py-3 rounded-lg hover:bg-blue-800 transition-colors"
          >
            About Us
          </Link>
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
          <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center font-bold text-xl mb-4">
            ⚡
          </div>
          <h2 className="text-xl font-bold mb-2 text-gray-900">
            Fast Performance
          </h2>
          <p className="text-gray-600">
            Built using Next.js App Router, leveraging Server Components for
            maximum speed and efficiency.
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
          <div className="w-12 h-12 bg-green-100 text-green-600 rounded-lg flex items-center justify-center font-bold text-xl mb-4">
            🎨
          </div>
          <h2 className="text-xl font-bold mb-2 text-gray-900">
            Beautiful Styling
          </h2>
          <p className="text-gray-600">
            Styled with Tailwind CSS for clean, responsive, modern, and
            accessible design out of the box.
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
          <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-lg flex items-center justify-center font-bold text-xl mb-4">
            📁
          </div>
          <h2 className="text-xl font-bold mb-2 text-gray-900">
            Clean Architecture
          </h2>
          <p className="text-gray-600">
            Organized folder structure making it extremely easy to add pages and
            expand functionality.
          </p>
        </div>
      </section>
    </div>
  );
}
