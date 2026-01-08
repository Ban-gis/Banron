import { useEffect, useState } from "react";

export default function Countdown() {
  const [count, setCount] = useState(1000);

  useEffect(() => {
    let start = 1000;
    const end = 100000;

    // Determine smooth increment
    const steps = 300; // more steps = smoother
    const increment = Math.ceil((end - start) / steps);

    const interval = setInterval(() => {
      start += increment;
      if (start >= end) {
        start = end;
        clearInterval(interval);
      }
      setCount(start);
    }, 25); // 25ms interval = smooth

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="text-center py-20 bg-white">
      {/* Counter */}
      <h2 className="text-[5rem] md:text-[7rem] font-extrabold mb-6 bg-clip-text text-transparent"
          style={{ backgroundImage: "linear-gradient(to right, red, black)" }}>
        {count.toLocaleString()}+
      </h2>

      {/* Subtitle */}
      <p className="text-2xl md:text-4xl font-semibold text-red-600 mb-8">
        HAPPY ANIME FANS
      </p>

      {/* Button */}
      <button className="bg-black text-white px-8 py-4 text-lg font-semibold rounded-lg transition-transform transform hover:bg-red-600 hover:scale-105">
        READ REVIEWS
      </button>
    </section>
  );
}
