import { useState, useEffect} from "react";
import { ChevronRight} from "lucide-react";
import Navbar from "./Komposisi/Navbar";
import FloatingWhatsapp from "./Komposisi/FloatingWhatsapp";
import './index.css'

function App() {
  const [isVisible, setIsVisible] = useState(false);
  const [activeCategory, setActiveCategory] = useState("all");
  const [index, setIndex] = useState(0);
  const [isGalleryOpen, setIsGalleryOpen] = useState(false);

  const words = [
    "Manis di Pandang",
    "Nyaman Dipakai",
    "Hangat di Pelukan",
    "Lucu Setiap Saat",
  ];

  useEffect(() => {
    setIsVisible(true);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % words.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-blue-50 text-gray-800">
      <Navbar></Navbar>
      <FloatingWhatsapp />;
      <div className="relative w-full">
        {/* Gambar */}
        <img src="/image/Banner 1.jpg" alt="Banner" className="w-full h-auto" />

        {/* Button */}
        <button
          className="
          absolute
          top-1/2
          left-1/2
          -translate-x-1/2
          -translate-y-1/2
          bg-[#E4DCD1] rounded-full shadow-md
          px-4 py-2 text-sm
          md:px-12 md:py-3 md:text-lg
          hidden md:block
          font-semibold
          logo-baloo"
        >
          <a href="#hero">CLICK ME</a>
        </button>
      </div>
          {/* ✅ Hero Section */}
<section
  id="hero"
  className="min-h-screen px-4 sm:px-6 lg:px-8 pt-16 sm:pt-20"
>
  <div
    className="
      max-w-7xl mx-auto min-h-screen
      flex flex-col md:flex-row
      items-center
      justify-between
      gap-10
    "
  >
    {/* 🔹 KIRI – HERO CONTENT */}
    <div
      className={`max-w-xl transition-all duration-1000 text-center md:text-left ${
        isVisible
          ? "translate-y-0 opacity-100"
          : "translate-y-10 opacity-0"
      }`}
    >
      <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold mb-6 leading-tight">
        Selembut Kulit
        <span className="block text-creamy mt-2 transition-all duration-700 ease-in-out">
          {words[index]}
        </span>
      </h1>

      <p className="text-sm sm:text-lg text-gray-600 mb-8">
        Pakaian bayi yang lembut di kulit, nyaman dipakai, dan manis
        dipandang — sempurna untuk setiap momen kecil si buah hati.
      </p>

      <button
        className="btn-creamy flex items-center group mx-auto md:mx-0"
      >
        <a href="#collection">Explore Collection</a>
        <ChevronRight className="ml-2 w-4 sm:w-5 h-4 sm:h-5 group-hover:translate-x-1 transition-transform" />
      </button>
    </div>

    {/* 🔹 KANAN – HERO IMAGE */}
    <div
      className={`w-full md:w-1/2 transition-all duration-1000 ${
        isVisible
          ? "translate-x-0 opacity-100"
          : "translate-x-10 opacity-0"
      }`}
    >
      <img
        src="/image/Bayi-Hero.png"
        alt="Baby Clothes"
        className="w-full max-w-md mx-auto md:mx-0 object-contain"
      />
    </div>
  </div>
</section>



      {/* ✅ Koleksi */}
      <section
        id="collection"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16"
      >
        <h2 className="text-3xl sm:text-4xl font-bold mb-10 text-center">
          Our Best Collections
        </h2>

        <div className="flex flex-wrap gap-3 sm:gap-4 justify-center mb-10">
          {[].map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 sm:px-8 py-2 sm:py-3 rounded-full font-semibold transition-all ${
                activeCategory === category
                  ? "bg-blue-600 text-white"
                  : "bg-white text-blue-600 border-2 border-blue-600 hover:bg-blue-50"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div
          key={activeCategory}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
        ></div>
      </section>
      {/* ✅ About */}
      <section id="about" className="py-16 sm:py-20 mt-10 sm:mt-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center sm:text-left">
          <h2 className="text-3xl sm:text-4xl font-bold mb-10 text-center">
            About MiouBaby
          </h2>
          <div className="space-y-6 text-gray-700 text-sm sm:text-lg leading-relaxed text-justify">
            <p>
              Di Miou Baby, kami percaya bahwa setiap bayi pantas mendapatkan
              sentuhan terbaik sejak hari pertama. Karena itu, kami menghadirkan
              koleksi pakaian bayi yang lembut di kulit, nyaman dipakai, dan
              manis dipandang.
            </p>
            <p>
              Setiap produk kami dibuat dengan bahan pilihan yang aman untuk
              kulit sensitif bayi, dirancang dengan cinta agar si kecil tetap
              ceria dan bebas bergerak sepanjang hari.
            </p>
            <p>
              Lebih dari sekadar pakaian, Miou Baby ingin menjadi bagian dari
              setiap momen tumbuh kembang si kecil — dari tawa pertamanya,
              langkah pertamanya, hingga hari-hari penuh cerita bersama
              keluarga. 💖
            </p>
          </div>
        </div>
      </section>
      {/* ✅ Lokasi */}
      <section id="location" className="py-16 sm:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold mb-10 text-center">
            Find Us
          </h2>
          <div className="rounded-2xl overflow-hidden shadow-lg h-64 sm:h-80 md:h-96">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d13757.93843175012!2d110.3697080684064!3d-7.779241218152236!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e7a591a4d553bd5%3A0xc0f964003add568b!2sTugu%20Yogyakarta%20Monument!5e1!3m2!1sen!2sid!4v1762481888508!5m2!1sen!2sid"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
      {/* ✅ Footer */}
      <footer className="bg-gray-900 text-white py-10 mt-16 sm:mt-20 border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* 2 kolom responsif */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 sm:gap-12 text-left">
            {/* Support */}
            <div>
              <h3 className="font-bold text-lg sm:text-xl mb-3">Support</h3>
              <div className="space-y-1.5 text-gray-300 text-sm sm:text-base">
                <p>Email: support@mioubaby.com</p>
                <p>Phone: +62 812 3456 7890</p>
                <p>Hours: Mon–Fri 9AM–6PM</p>
              </div>
            </div>

            {/* Follow Us */}
            <div>
              <h3 className="font-bold text-lg sm:text-xl mb-3">Follow Us</h3>
              <div className="space-y-1.5 text-gray-300 text-sm sm:text-base">
                <p>Instagram: @Miou.Baby</p>
                <p>TikTok: @MiouBaby</p>
              </div>
            </div>
          </div>

          {/* Garis bawah */}
          <div className="border-t border-gray-700 mt-8 pt-6 text-center text-gray-400 text-xs sm:text-sm">
            <p>&copy; 2025 MiouBaby. All rights reserved.</p>
          </div>
        </div>
      </footer>
      {/* ✅ Pop-up Gallery */}
      {isGalleryOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-60 flex justify-center items-center z-50"
          onClick={() => setIsGalleryOpen(false)}
        >
          <div
            className="bg-white rounded-2xl p-6 max-w-4xl w-full mx-4 relative animate-fadeIn"
            onClick={(e) => e.stopPropagation()} // biar klik dalam modal gak nutup
          >
            <button
              className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 text-xl font-bold"
              onClick={() => setIsGalleryOpen(false)}
            >
              ✕
            </button>

            <h3 className="text-2xl font-bold text-center mb-6 text-blue-600">
              Our Gallery
            </h3>
          </div>
        </div>
      )}
    </div>
  );
}



export default App;

