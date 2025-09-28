import Button from "./Button";

export default function PricingCard({
  name,
  price,
  features,
}: {
  name: string;
  price: string;
  features: string[];
}) {
  return (
    <div className="bg-white rounded-lg shadow hover:shadow-lg transition p-6 text-center">
      <h3 className="text-2xl font-bold mb-2">{name}</h3>
      <p className="text-3xl font-extrabold mb-4">{price}</p>
      <ul className="text-gray-600 mb-6 space-y-2">
        {features.map((f, i) => (
          <li key={i}>✔ {f}</li>
        ))}
      </ul>
      <Button>Choose Plan</Button>
    </div>
  );
}
