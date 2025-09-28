export default function ContactPage() {
  return (
    <section className="container py-20">
      <h1 className="text-5xl font-bold mb-6">Contact Us</h1>
      <p className="text-lg text-gray-600 mb-12">
        Have questions? Get in touch with our team.
      </p>
      <form className="max-w-2xl mx-auto space-y-6">
        <div>
          <label className="block mb-2 font-medium">Name</label>
          <input
            type="text"
            className="w-full border rounded px-4 py-2"
            placeholder="Your Name"
          />
        </div>
        <div>
          <label className="block mb-2 font-medium">Email</label>
          <input
            type="email"
            className="w-full border rounded px-4 py-2"
            placeholder="you@example.com"
          />
        </div>
        <div>
          <label className="block mb-2 font-medium">Message</label>
          <textarea
            className="w-full border rounded px-4 py-2"
            rows={5}
            placeholder="Your message..."
          />
        </div>
        <button
          type="submit"
          className="bg-brand text-white px-6 py-2 rounded hover:bg-brand-dark"
        >
          Send Message
        </button>
      </form>
    </section>
  );
}
