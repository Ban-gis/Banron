import { useState } from "react";

export default function Waitlist() {
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(email);
    setEmail("");
  };

  return (
    <section className="border-t py-16 px-4">
      <div className="max-w-xl mx-auto text-center">
        <h3 className="text-2xl font-bold mb-4">JOIN THE WAITLIST</h3>

        <p className="text-sm text-gray-600 mb-6">
          Early access to drops & exclusives.
        </p>

        <form onSubmit={handleSubmit} className="flex gap-2">
          <input
            type="email"
            required
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="flex-1 border px-4 py-3"
          />
          <button className="bg-black text-white px-6 hover:opacity-80">
            JOIN
          </button>
        </form>
      </div>
    </section>
  );
}
