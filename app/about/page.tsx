import Link from "next/link";

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">About Us</h1>
        <p className="text-gray-600 text-lg leading-relaxed mb-6">
          We are dedicated to building fast, responsive, and intuitive web
          applications. Our modern stack utilizes Next.js with the latest App
          Router features, providing high performance, search engine
          optimization, and an exceptional user experience.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
          <div className="p-4 bg-gray-50 rounded-xl border border-gray-200">
            <h3 className="font-semibold text-gray-900 mb-1">Our Mission</h3>
            <p className="text-sm text-gray-600">
              Deliver top-tier digital products with sleek interfaces and clean,
              scalable code architectures.
            </p>
          </div>
          <div className="p-4 bg-gray-50 rounded-xl border border-gray-200">
            <h3 className="font-semibold text-gray-900 mb-1">Our Vision</h3>
            <p className="text-sm text-gray-600">
              Innovate constantly while prioritizing user accessibility,
              responsive layouts, and lightning speed.
            </p>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-gray-100 flex gap-4">
          <Link
            href="/contact"
            className="inline-flex items-center text-blue-600 font-semibold hover:underline"
          >
            Get in touch with us &rarr;
          </Link>
        </div>
      </div>
    </div>
  );
}
