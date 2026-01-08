const bestSellers = [
  { id: 1, name: "Ryuko Storm Tee", price: "$35", image: "/images/g1.jpeg", desc: "Heavyweight cotton" },
  { id: 2, name: "Akira Night Hoodie", price: "$38", image: "/images/g2.jpeg", desc: "Street-fit silhouette" },
  { id: 3, name: "Shinigami Shadow Jacket", price: "$70", image: "/images/g3.jpeg", desc: "Oversized premium hoodie" },
  { id: 4, name: "Kitsune Flame Tank", price: "$30", image: "/images/g4.jpeg", desc: "Breathable summer fit" },
  { id: 5, name: "Mecha Titan Tee", price: "$36", image: "/images/g5.jpeg", desc: "Minimal anime graphic" },
  { id: 6, name: "Spirit Blade Hoodie", price: "$40", image: "/images/g6.jpeg", desc: "Limited edition drop" },
  { id: 7, name: "Neo Tokyo Joggers", price: "$55", image: "/images/g7.jpeg", desc: "Relaxed street cut" },
  { id: 8, name: "Celestial Samurai Shorts", price: "$42", image: "/images/g8.jpeg", desc: "Tactical pockets" },
  { id: 9, name: "Red Oni Cap", price: "$28", image: "/images/g9.jpeg", desc: "Embroidered logo" },
  { id: 10, name: "Dragon Soul Tank", price: "$32", image: "/images/g10.jpeg", desc: "Soft stretch fabric" },
];


export default function BestSellers() {
  return (
    <section className="max-w-7xl mx-auto px-4 py-16">
      <h2 className="text-3xl font-bold mb-6">BEST SELLERS</h2>

      <div className="flex gap-6 overflow-x-auto scrollbar-none py-4">
        {bestSellers.map((prod) => (
          <div key={prod.id} className="min-w-[250px] md:min-w-[300px] flex-shrink-0 group">
            <div className="overflow-hidden rounded-lg">
              <img
                src={prod.image}
                alt={prod.name}
                className="w-full h-[350px] object-cover group-hover:scale-105 transition"
              />
            </div>
            <div className="mt-2 space-y-1">
              <p className="font-semibold text-lg">{prod.name}</p>
              <p className="text-gray-600 text-sm">{prod.desc}</p>
              <p className="font-bold">{prod.price}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
