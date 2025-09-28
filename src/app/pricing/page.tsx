import PricingCard from "@/components/PricingCard";

export default function PricingPage() {
  const plans = [
    { name: "Starter", price: "$19/mo", features: ["Basic Features", "5 Projects", "Email Support"] },
    { name: "Pro", price: "$49/mo", features: ["All Features", "Unlimited Projects", "Priority Support"] },
    { name: "Enterprise", price: "Custom", features: ["Custom Solutions", "Dedicated Manager", "24/7 Support"] },
  ];

  return (
    <section className="container py-20">
      <h1 className="text-5xl font-bold text-center mb-6">Pricing Plans</h1>
      <p className="text-lg text-gray-600 text-center mb-12">
        Choose a plan that fits your needs.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        {plans.map((plan, i) => (
          <PricingCard key={i} {...plan} />
        ))}
      </div>
    </section>
  );
}
