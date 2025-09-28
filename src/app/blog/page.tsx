import BlogCard from "@/components/BlogCard";

export default function BlogPage() {
  const blogs = [
    { title: "How AI is Changing SaaS", date: "Sep 2025", image: "/images/blog1.jpg" },
    { title: "Top 10 Cloud Security Practices", date: "Aug 2025", image: "/images/blog2.jpg" },
    { title: "Scaling Startups with SaaS", date: "Jul 2025", image: "/images/blog3.jpg" },
  ];

  return (
    <section className="container py-20">
      <h1 className="text-5xl font-bold text-center mb-6">Our Blog</h1>
      <p className="text-lg text-gray-600 text-center mb-12">
        Insights and resources to help you grow.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        {blogs.map((b, i) => (
          <BlogCard key={i} {...b} />
        ))}
      </div>
    </section>
  );
}
