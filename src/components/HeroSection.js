import { useEffect, useState } from "react";

const desktopImages = [
  "/images/hero1.jpeg",
  "/images/hero2.jpeg",
  "/images/hero3.jpeg",
];

const mobileImages = [
  "/images/hero4.jpeg",
  "/images/hero5.jpeg",
  "/images/hero6.jpeg",
];

export default function HeroSection() {
  const [current, setCurrent] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const [zoom, setZoom] = useState(1); // zoom level
  const [translateX, setTranslateX] = useState(0); // horizontal shift

  // Detect mobile vs desktop
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Rotate images every 7s
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) =>
        prev + 1 >= (isMobile ? mobileImages.length : desktopImages.length)
          ? 0
          : prev + 1
      );
      setZoom(1);
      setTranslateX(0);
    }, 7000);

    return () => clearInterval(interval);
  }, [isMobile]);

  // Smooth zoom/pan effect
  useEffect(() => {
    let zoomValue = 1;
    let translateValue = 0;
    const step = 0.0008; // zoom speed
    const panStep = 0.02; // horizontal pan speed

    const animate = () => {
      zoomValue += step;
      translateValue += panStep;
      if (translateValue > 2) translateValue = 0; // reset pan
      setZoom(zoomValue);
      setTranslateX(translateValue);
      requestAnimationFrame(animate);
    };
    animate();
  }, [current]); // restart on image change

  const images = isMobile ? mobileImages : desktopImages;

  return (
    <section
      className={`relative w-full overflow-hidden ${
        isMobile ? "h-[80vh]" : "h-[90vh]"
      }`}
    >
      {images.map((img, index) => (
        <img
          key={img}
          src={img}
          alt="BANRON hero"
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 transform hover:scale-105 ${
            index === current ? "opacity-100" : "opacity-0"
          }`}
          style={{
            transform: `scale(${zoom}) translateX(${translateX}px)`,
            transition: "transform 0.1s linear",
          }}
        />
      ))}

      {/* Overlay text at bottom center */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-center px-4">
        <h1 className="text-white text-lg md:text-2xl font-semibold">
          Anime Inspired Clothing You Can Actually Wear
        </h1>
      </div>
    </section>
  );
}
