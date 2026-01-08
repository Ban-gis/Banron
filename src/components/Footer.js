export default function Footer() {
  return (
    <footer className="bg-black text-white pt-12 pb-6">
      <div className="max-w-7xl mx-auto px-4 space-y-12">
        
        {/* Join / Newsletter */}
        <div className="text-center md:text-left">
          <h2 className="text-3xl md:text-4xl font-bold mb-2">JOIN THE BANRON</h2>
          <p className="text-gray-300 mb-4">
            Get early access, exclusive drops, member-only discounts, and more.
          </p>
          <form className="flex flex-col sm:flex-row justify-center md:justify-start gap-2">
            <input
              type="email"
              placeholder="E-mail"
              className="px-4 py-2 rounded-md text-black flex-1"
            />
            <button className="bg-red-600 hover:bg-red-700 px-6 py-2 rounded-md font-semibold transition">
              Subscribe
            </button>
          </form>
        </div>

        {/* Links */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-gray-300">
          <div className="space-y-2">
            <p className="font-semibold">Company</p>
            <p className="hover:text-red-600 cursor-pointer">Affiliate</p>
            <p className="hover:text-red-600 cursor-pointer">Contact</p>
            <p className="hover:text-red-600 cursor-pointer">FAQ</p>
            <p className="hover:text-red-600 cursor-pointer">Our Story</p>
          </div>

          <div className="space-y-2">
            <p className="font-semibold">Policies</p>
            <p className="hover:text-red-600 cursor-pointer">Refund policy</p>
            <p className="hover:text-red-600 cursor-pointer">Privacy policy</p>
            <p className="hover:text-red-600 cursor-pointer">Terms of service</p>
            <p className="hover:text-red-600 cursor-pointer">Shipping policy</p>
          </div>

          <div className="space-y-2">
            <p className="font-semibold">Contact</p>
            <p className="hover:text-red-600 cursor-pointer">Contact information</p>
          </div>

          <div className="space-y-2">
            <p className="font-semibold">Region</p>
            <p>Nigeria (NGN ₦)</p>
            <p>© 2026, BANRON</p>
          </div>
        </div>

        {/* Social Media Icons */}
        <div className="flex justify-center md:justify-start gap-6 text-white text-2xl">
          <a href="#" target="_blank" rel="noopener noreferrer" className="hover:text-red-600">
            <i className="fab fa-facebook-f"></i>
          </a>
          <a href="https://www.instagram.com/banroncollective/" target="_blank" rel="noopener noreferrer" className="hover:text-red-600">
            <i className="fab fa-instagram"></i>
          </a>
          <a href="#" target="_blank" rel="noopener noreferrer" className="hover:text-red-600">
            <i className="fab fa-tiktok"></i>
          </a>
          <a href="#" target="_blank" rel="noopener noreferrer" className="hover:text-red-600">
            <i className="fab fa-reddit-alien"></i>
          </a>
        </div>
      </div>
    </footer>
  );
}
