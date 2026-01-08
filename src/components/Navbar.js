import { useState, useRef, useEffect } from "react";

export default function Navbar() {
  const [openMenu, setOpenMenu] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef(null);

  // Close menus on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const toggleMenu = (menu) => {
    setOpenMenu(openMenu === menu ? null : menu);
  };

  return (
    <nav ref={navRef} className="bg-black text-white border-b border-gray-800 fixed top-0 left-0 w-full z-50" > 
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">

          {/* LOGO */}
          <div className="flex-1 md:flex-none text-center md:text-left">
            <h1 className="font-bold text-2xl tracking-widest">
              <span className="text-red-600">BAN</span>
              <span className="text-white">RON</span>
            </h1>
          </div>

          {/* DESKTOP MENU */}
          <div className="hidden md:flex items-center gap-8 mx-auto text-sm">
            <Dropdown
              label="PRODUCTS"
              isOpen={openMenu === "products"}
              onClick={() => toggleMenu("products")}
              items={[
                "Shirts",
                "Shorts",
                "Hoodies",
                "Jigggers",
                "Tanks",
                "Hats",
                "Others",
                "All Products",
              ]}
            />

            <Dropdown
              label="ANIME"
              isOpen={openMenu === "anime"}
              onClick={() => toggleMenu("anime")}
              items={[
                "Attack on Titan",
                "Blue Lock",
                "Solo Leveling",
                "Demon Slayer",
                "Chainsaw Man",
                "Jujutsu Kaisen",
              ]}
            />

            <Dropdown
              label="NEW RELEASES"
              isOpen={openMenu === "new"}
              onClick={() => toggleMenu("new")}
              items={["Black Friday Drop"]}
            />

            <a href="#" className="hover:text-red-500">CONTACT</a>
            <a href="#" className="hover:text-red-500">REVIEWS</a>
          </div>

          {/* RIGHT ICONS + HAMBURGER */}
          <div className="flex items-center gap-4">
            <i className="fas fa-search hover:text-red-500 cursor-pointer"></i>
            <i className="fas fa-shopping-cart hover:text-red-500 cursor-pointer"></i>

            {/* HAMBURGER */}
            <button
              className="md:hidden"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              <i className="fas fa-bars text-lg"></i>
            </button>
          </div>
        </div>
      </div>

      {/* MOBILE MENU */}
      {mobileOpen && (
        <div className="md:hidden bg-black border-t border-gray-800 px-4 py-6 text-sm space-y-4">
          <MobileDropdown
            label="PRODUCTS"
            isOpen={openMenu === "products"}
            onClick={() => toggleMenu("products")}
            items={[
              "Shirts",
              "Shorts",
              "Hoodies",
              "Jigggers",
              "Tanks",
              "Hats",
              "Others",
              "All Products",
            ]}
          />

          <MobileDropdown
            label="ANIME"
            isOpen={openMenu === "anime"}
            onClick={() => toggleMenu("anime")}
            items={[
              "Attack on Titan",
              "Blue Lock",
              "Solo Leveling",
              "Demon Slayer",
              "Chainsaw Man",
              "Jujutsu Kaisen",
            ]}
          />

          <MobileDropdown
            label="NEW RELEASES"
            isOpen={openMenu === "new"}
            onClick={() => toggleMenu("new")}
            items={["Black Friday Drop"]}
          />

          <a href="#" className="block hover:text-red-500">CONTACT</a>
          <a href="#" className="block hover:text-red-500">REVIEWS</a>
        </div>
      )}
    </nav>
  );
}

/* ================= DESKTOP DROPDOWN ================= */

function Dropdown({ label, isOpen, onClick, items }) {
  return (
    <div className="relative">
      <button
        onClick={onClick}
        className="flex items-center gap-1 hover:text-red-500"
      >
        {label}
        <i
          className={`fas fa-chevron-down text-xs transition-transform ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      {isOpen && (
        <div className="absolute left-0 mt-3 bg-black border border-gray-800 min-w-[220px] z-50">
          {items.map((item) => (
            <a
              key={item}
              href="#"
              className="block px-4 py-2 hover:bg-red-600 hover:text-white"
            >
              {item}
            </a>
          ))}
        </div>
      )}
    </div>
  );
}

/* ================= MOBILE DROPDOWN ================= */

function MobileDropdown({ label, isOpen, onClick, items }) {
  return (
    <div>
      <button
        onClick={onClick}
        className="w-full flex justify-between items-center hover:text-red-500"
      >
        {label}
        <i
          className={`fas fa-chevron-down text-xs transition-transform ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      {isOpen && (
        <div className="mt-2 ml-3 space-y-2">
          {items.map((item) => (
            <a key={item} href="#" className="block text-white/80 hover:text-white">
              {item}
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
