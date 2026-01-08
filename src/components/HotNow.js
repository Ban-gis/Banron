const products = [
  { id: 1, name: "AOT Shadow Tee", price: "$35", image: "/images/p1.jpeg", desc: "Heavyweight cotton, vintage wash" },
  { id: 2, name: "Blue Lock Core Tee", price: "$38", image: "/images/p2.jpeg", desc: "Street-fit silhouette" },
  { id: 3, name: "Solo Leveling Hoodie", price: "$70", image: "/images/p3.jpeg", desc: "Oversized premium hoodie" },
  { id: 4, name: "Demon Slayer Tank", price: "$30", image: "/images/p4.jpeg", desc: "Breathable summer fit" },
  { id: 5, name: "Chainsaw Black Tee", price: "$36", image: "/images/p5.jpeg", desc: "Minimal anime graphic" },
  { id: 6, name: "JJK Curse Tee", price: "$40", image: "/images/p6.jpeg", desc: "Limited edition drop" },
  { id: 7, name: "BANRON Joggers", price: "$55", image: "/images/p7.jpeg", desc: "Relaxed street cut" },
  { id: 8, name: "Anime Utility Shorts", price: "$42", image: "/images/p8.jpeg", desc: "Tactical pockets" },
  { id: 9, name: "Red Flame Cap", price: "$28", image: "/images/p9.jpeg", desc: "Embroidered logo" },
  { id: 10, name: "BANRON Tank", price: "$32", image: "/images/p10.jpeg", desc: "Soft stretch fabric" },
];

export default function HotNow() {
  return (
    <section className="max-w-7xl mx-auto px-4 py-16">
      <h2 className="text-3xl font-bold mb-6">HOT NOW</h2>

      {/* Horizontal scroll container */}
      <div className="flex gap-6 overflow-x-auto scrollbar-none py-4">
        {products.map((product) => (
          <div
            key={product.id}
            className="min-w-[250px] md:min-w-[300px] flex-shrink-0 group"
          >
            <div className="relative overflow-hidden rounded-lg">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-[350px] object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>

            <div className="mt-3 space-y-1">
              <p className="font-semibold text-lg">{product.name}</p>
              <p className="text-gray-600 text-sm">{product.desc}</p>
              <p className="font-bold">{product.price}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
