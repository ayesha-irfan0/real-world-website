import Image from "next/image";

export default function TestimonialCard({
  name,
  role,
  feedback,
  image,
}: {
  name: string;
  role: string;
  feedback: string;
  image: string;
}) {
  return (
    <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
      <Image
        src={image}
        alt={name}
        width={60}
        height={60}
        className="rounded-full mb-4"
      />
      <p className="italic mb-4 text-gray-700">“{feedback}”</p>
      <h4 className="font-bold">{name}</h4>
      <span className="text-sm text-gray-500">{role}</span>
    </div>
  );
}
