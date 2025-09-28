import SectionCard from "@/components/SectionCard";
import FeatureCard from "@/components/FeatureCard";
import BlogCard from "@/components/BlogCard";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-gray-100">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-center py-16">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Build Smarter Websites
        </h1>
        <p className="text-lg max-w-2xl mx-auto mb-6">
          Next.js 15 + TailwindCSS v4 + TypeScript
        </p>
        <button className="bg-white text-indigo-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-200">
          Get Started
        </button>
      </section>

      {/* Features Section with 2x2 Grid */}
      <SectionCard
        title="Our Features"
        subtitle="Why developers love our platform"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <FeatureCard
            title="Fast Performance"
            description="Blazing fast load times with Next.js."
            image="/performance.jpg"
          />
          <FeatureCard
            title="Modern UI"
            description="Sleek, responsive, and professional design."
            image="/ui.jpg"
          />
          <FeatureCard
            title="Secure"
            description="Enterprise-level security built in."
            image="/secure.jpg"
          />
          <FeatureCard
            title="Scalable"
            description="Handle projects of any size with confidence."
            image="/scalable.jpg"
          />
        </div>
      </SectionCard>

      {/* Blog Section (still 3-wide) */}
      <SectionCard title="Latest Articles" subtitle="Insights & tutorials">
        <div className="grid md:grid-cols-3 gap-6">
          <BlogCard
            title="Top 10 Next.js Features"
            date="Sept 22, 2025"
            image="/blog1.jpeg"
          />
          <BlogCard
            title="TailwindCSS v4 Tricks"
            date="Sept 20, 2025"
            image="/blog2.jpeg"
          />
          <BlogCard
            title="Scaling with TypeScript"
            date="Sept 18, 2025"
            image="/blog3.jpeg"
          />
        </div>
      </SectionCard>
    </main>
  );
}
