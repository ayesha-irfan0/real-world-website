interface SectionCardProps {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}

export default function SectionCard({ title, subtitle, children }: SectionCardProps) {
  return (
    <section className="py-16 px-6 bg-gray-50">
      <div className="max-w-6xl mx-auto text-center mb-12">
        <h2 className="text-3xl font-bold">{title}</h2>
        <p className="text-gray-600">{subtitle}</p>
      </div>
      <div className="max-w-6xl mx-auto">{children}</div>
    </section>
  );
}
