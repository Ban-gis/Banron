import { useRef, useState, useEffect } from "react";

const slides = [
  {
    id: 1,
    icon: "fas fa-heart",
    title: "30 DAYS MONEY BACK GUARANTEE",
    text: "If it comes to this, we'll be sad to see you go. And lightning-fast with your refund.",
    color: "text-red-600",
  },
  {
    id: 2,
    icon: "fas fa-headphones-alt",
    title: "WORLD CLASS CUSTOMER SUPPORT",
    text: "They're real humans, they’re quick, and they actually like talking to you.",
    color: "text-black",
  },
];

export default function Guarantee() {
  const [active, setActive] = useState(0);
  const containerRef = useRef();

  // Optional: make it scroll when user clicks arrow or swipe
  const handleScroll = () => {
    const scrollLeft = containerRef.current.scrollLeft;
    const width = containerRef.current.offsetWidth;
    const index = Math.round(scrollLeft / width);
    setActive(index);
  };

  return (
    <section className="max-w-7xl mx-auto px-4 py-16">
      {/* Scrollable slides */}
      <div
  ref={containerRef}
  onScroll={handleScroll}
  className="flex overflow-x-auto scroll-smooth snap-x snap-mandatory scrollbar-none -mx-4 px-4"
>
  {slides.map((slide, idx) => (
    <div
      key={slide.id}
      className="flex-shrink-0 w-full flex flex-col items-center justify-center snap-center px-4 text-center"
    >
      <i className={`${slide.icon} text-4xl ${slide.color} mb-4`}></i>
      <p className="font-bold text-xl md:text-2xl mb-2">{slide.title}</p>
      <p className="text-gray-600 max-w-xl">{slide.text}</p>
    </div>
  ))}
</div>


      {/* Dots */}
      <div className="flex justify-center mt-6 gap-2">
        {slides.map((_, idx) => (
          <div
            key={idx}
            className={`w-3 h-3 rounded-full transition-colors ${
              active === idx ? "bg-black" : "bg-gray-300"
            }`}
          ></div>
        ))}
      </div>
    </section>
  );
}
