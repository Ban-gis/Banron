const categories = [
  { name: "SHIRTS", img: "/images/cat1.jpg" },
  { name: "SHORTS", img: "/images/cat2.jpg" },
  { name: "HOODIES", img: "/images/cat3.jpg" },
  { name: "TANKS", img: "/images/cat4.jpg" },
  { name: "JOGGERS", img: "/images/cat5.jpg" },
  { name: "HATS", img: "/images/cat6.jpg" },
  { name: "ALL PRODUCTS", img: "/images/cat7.jpg" },
];

export default function ShopByProduct() {
  return (
    <section className="max-w-7xl mx-auto px-4 py-16">
      <h2 className="text-3xl font-bold mb-6">SHOP BY PRODUCT</h2>

      <div className="flex gap-6 overflow-x-auto scrollbar-none py-4">
        {categories.map((cat) => (
          <div
            key={cat.name}
            className="min-w-[250px] md:min-w-[300px] flex-shrink-0 group relative cursor-pointer"
          >
            {/* Image */}
            <img
              src={cat.img}
              alt={cat.name}
              className="w-full h-[350px] object-cover rounded-xl transition-transform duration-300 group-hover:scale-105"
            />

            {/* Overlay Text at bottom-left */}
            <div className="absolute bottom-4 left-4 flex flex-col text-white">
              <p className="text-sm md:text-base font-semibold mb-1 opacity-90 group-hover:opacity-100 transition">
                VIEW PRODUCTS
              </p>
              <p className="text-lg md:text-xl font-bold uppercase opacity-90 group-hover:opacity-100 transition">
                {cat.name}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
