import Link from "next/link";

export default function Hero() {
  return (
    <section className="bg-gradient-to-r from-brand to-brand-dark text-white text-center py-28 px-6 rounded-lg">
      <h1 className="text-6xl font-bold mb-6 leading-tight">
        Build Smarter with EnterpriseX 🚀
      </h1>
      <p className="mb-8 text-lg max-w-2xl mx-auto">
        The next-gen SaaS platform to streamline your workflow, scale
        effortlessly, and boost productivity.
      </p>
      <div className="space-x-4">
        <Link
          href="/pricing"
          className="bg-white text-brand font-bold px-6 py-3 rounded hover:bg-gray-100"
        >
          Try Free
        </Link>
        <Link
          href="/features"
          className="border border-white px-6 py-3 rounded hover:bg-white hover:text-brand font-bold"
        >
          Explore Features
        </Link>
      </div>
    </section>
  );
}
