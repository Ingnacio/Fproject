import { useState, useEffect} from "react";
import { ChevronRight} from "lucide-react";
import Navbar from "./Komposisi/Navbar";
import BabyCokelat from "./IMG/Bayi Cokelat.png";
import BoysKoko from "./IMG/Boys Koko.png";
import GirlsPink from "./IMG/Girls Pink.png";
import BabyJapanese from "./IMG/Baby Japanese.png";
import BabyTidur from "./IMG/Bayi Tidur.png";
import BBN0 from "./IMG/BBN0$.png";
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

  const clothes = [
    {
      id: 1,
      category: "Baby",
      name: "Sleepsuit Zipper",
      price: "$49.99",
      image: BabyCokelat ,
      badge: "Best Seller",
    },
    {
      id: 2,
      category: "Boys",
      name: "Koko Dress",
      price: "$79.99",
      image: BoysKoko,
      badge: "New",
    },
    {
      id: 3,
      category: "Girls",
      name: "Pink Tutu Dress",
      price: "$89.99",
      image: GirlsPink ,
      badge: "Top Pick",
    },
    {
      id: 4,
      category: "Girls",
      name: "Ruffle",
      price: "$69.99",
      image: BabyJapanese,
      badge: "Must Have",
    },
    {
      id: 5,
      category: "Baby",
      name: "Basic Kimono",
      price: "$99.99",
      image: BabyTidur,
      badge: "Featured",
    },
    {
      id: 6,
      category: "Baby",
      name: "Stylish Cap",
      price: "$29.99",
      image: BBN0 ,
      badge: "Trending",
    },
  ];

  const filteredClothes =
    activeCategory === "all"
      ? clothes
      : clothes.filter((item) => item.category === activeCategory);

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-blue-50 text-gray-800">
      <Navbar></Navbar>
      <FloatingWhatsapp />;
      <div>
        <img className="pt-10" src="/image/Banner 1.jpg" alt="background" />
      </div>
      {/* ✅ Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-20 pb-12 sm:pb-16 text-center">
        <div
          className={`transition-all duration-1000 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold mb-6 leading-tight">
            Selembut Kulit
            <span className="block text-creamy mt-2 transition-all duration-700 ease-in-out">
              {words[index]}
            </span>
          </h1>

          <p className="text-sm sm:text-lg text-gray-600 mb-8 max-w-xl mx-auto px-2">
            Pakaian bayi yang lembut di kulit, nyaman dipakai, dan manis
            dipandang — sempurna untuk setiap momen kecil si buah hati.
          </p>

          <button
  onClick={() => setIsGalleryOpen(true)}
  className="btn-creamy flex items-center justify-center group mx-auto text-sm sm:text-base"
>
  Explore Collection
  <ChevronRight className="ml-2 w-4 sm:w-5 h-4 sm:h-5 group-hover:translate-x-1 transition-transform" />
</button>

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
        >
          {filteredClothes.map((item, index) => (
            <ClothCard
              key={item.id}
              item={item}
              delay={String(index * 100)}
              isVisible={isVisible}
            />
          ))}
        </div>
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

            {/* 🔹 Kontainer galeri dengan scroll */}
            <div className="max-h-[80vh] overflow-y-auto pr-2">
              <div className="grid grid-cols-3 gap-4">
                {[
                  BabyCokelat,
                  BoysKoko,
                  GirlsPink,
                  BabyJapanese,
                  BabyTidur,
                  BBN0,
                  GirlsPink,
                  BabyJapanese,
                  BabyCokelat,
                  BoysKoko,
                  BabyTidur,
                  BBN0,
                  GirlsPink,
                  BabyJapanese,
                  BabyCokelat,
                  BoysKoko,
                  GirlsPink,
                  BabyTidur,
                  BBN0,
                  BabyJapanese,
                  BabyCokelat,
                  BoysKoko,
                  GirlsPink,
                  BabyJapanese,
                ].map((src, i) => (
                  <img
                    key={i}
                    src={src}
                    alt={`Gallery ${i + 1}`}
                    className="rounded-xl w-full aspect-square object-cover hover:scale-105 transition-transform"
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ✅ Komponen ClothCard */
interface ClothItem {
  id: number;
  category: string;
  name: string;
  price: string;
  image: string;
  badge: string;
}

interface ClothCardProps {
  item: ClothItem;
  delay: string;
  isVisible: boolean;
}

function ClothCard({ item, delay, isVisible }: ClothCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  // 👇 Bagian return kamu taruh di sini
  return (

    <div
      className={`bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transform hover:-translate-y-2 transition-all duration-300 animate-fade-in-up ${
        !isVisible ? "opacity-0" : "opacity-100"
      }`}
      style={{ animationDelay: `${delay}ms` }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative overflow-hidden bg-gray-200 h-56 sm:h-64">
        <img
          src={item.image}
          alt={item.name}
          className={`w-full h-full object-cover transition-transform duration-300 ${
            isHovered ? "scale-110" : "scale-100"
          }`}
        />
        <div className="absolute top-4 right-4 bg-blue-600 text-white px-3 py-1 sm:px-4 sm:py-2 rounded-full text-xs sm:text-sm font-semibold">
          {item.badge}
        </div>
      </div>

      <div className="p-4 sm:p-6">
        <h3 className="text-base sm:text-lg font-bold mb-2">{item.name}</h3>
        <div className="flex justify-between items-center">
          <span className="text-lg sm:text-2xl font-bold text-blue-600">
            {item.price}
          </span>
        </div>
      </div>
    </div>
  );
}

export default App;

