const categories = [
  { name: "SHIRTS", img: "/images/cat1.jpeg" },
  { name: "SHORTS", img: "/images/cat2.jpeg" },
  { name: "HOODIES", img: "/images/cat3.jpeg" },
  { name: "TANKS", img: "/images/cat4.jpeg" },
  { name: "JOGGERS", img: "/images/cat5.jpeg" },
  { name: "HATS", img: "/images/cat6.jpeg" },
  { name: "ALL PRODUCTS", img: "/images/cat7.jpeg" },
];

export default function ShopByProduct() {
  return (
    <section className="max-w-7xl mx-auto px-4 py-16">
      <h2 className="text-3xl font-bold mb-6">SHOP BY PRODUCT</h2>

      <div className="flex gap-6 overflow-x-auto scrollbar-none py-4">
        {categories.map((cat) => (
          <div
            key={cat.name}
            className="min-w-[300px] md:min-w-[350px] flex-shrink-0 group"
          >
            <div className="relative overflow-hidden rounded-xl">
              <img
                src={cat.img}
                alt={cat.name}
                className="w-full h-[400px] md:h-[450px] object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute bottom-4 left-4">
                <p className="text-white text-sm font-semibold">VIEW PRODUCTS</p>
                <p className="text-white font-bold mt-1 uppercase text-lg">{cat.name}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

