import { useState, useRef, useEffect } from "react";
import Shopicon from "../IMG/Shop_logo.svg";
import "../index.css";

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isShopOpenDesktop, setIsShopOpenDesktop] = useState(false);
  const [isShopOpenMobile, setIsShopOpenMobile] = useState(false);

  const menuRef = useRef<HTMLDivElement>(null);
  const desktopShopRef = useRef<HTMLDivElement>(null);
  const mobileShopRef = useRef<HTMLDivElement>(null);

  // 🔹 Tutup dropdown kalau klik di luar
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      const target = e.target as Node;

      if (
        menuRef.current &&
        !menuRef.current.contains(target) &&
        desktopShopRef.current &&
        !desktopShopRef.current.contains(target) &&
        mobileShopRef.current &&
        !mobileShopRef.current.contains(target)
      ) {
        setIsMenuOpen(false);
        setIsShopOpenDesktop(false);
        setIsShopOpenMobile(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <nav className="bg-white shadow-sm fixed top-0 left-0 w-full z-50 backdrop-blur-sm bg-opacity-90">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-14 sm:h-16">
          {/* 🔹 Logo */}
          <span
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="text-lg sm:text-xl font-bold hover-creamy logo-baloo cursor-pointer"
          >
            Mioubaby
          </span>

          {/* ====================== DESKTOP MENU ====================== */}
          <div className="hidden md:flex items-center space-x-8">
            <a href="#collection" className="hover-creamy-black font-medium">
              Collection
            </a>
            <a href="#about" className="hover-creamy-black font-medium">
              About
            </a>
            <a
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({
                  top: document.body.scrollHeight,
                  behavior: "smooth",
                });
              }}
              href="#"
              className="hover-creamy-black font-medium cursor-pointer"
            >
              Contact
            </a>

            {/* 🔹 Shop button (Desktop) */}
            <div className="relative" ref={desktopShopRef}>
              <button
                onClick={() => setIsShopOpenDesktop(!isShopOpenDesktop)}
                style={{
                  backgroundColor: "#E4DCD1",
                  color: "#333",
                  padding: "0.5rem 1.5rem",
                  borderRadius: "9999px",
                  fontWeight: 500,
                  fontSize: "0.875rem",
                  transition: "background-color 0.3s ease",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.backgroundColor = "#d4ccc2")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.backgroundColor = "#E4DCD1")
                }
              >
                <h6>SHOP NOW</h6>
              </button>

              {isShopOpenDesktop && (
                <div className="absolute right-0 mt-3 w-48 bg-white text-gray-800 rounded-xl shadow-lg border border-gray-200 overflow-hidden animate-fadeIn z-50">
                  <a
                    href="https://shopee.co.id/mioubaby"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 w-full text-left px-4 py-2 hover:bg-blue-50"
                  >
                    <img
                      src="/public/image/shopee_logo.svg"
                      className="w-6 h-auto object-contain"
                    />
                    Shopee
                  </a>
                  <a
                    href="https://www.tokopedia.com/miou-baby"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 w-full text-left px-4 py-2 hover:bg-blue-50"
                  >
                    <img
                      src="/public/image/tokped_logo.svg"
                      className="w-6 h-auto object-contain"
                    />
                    Tokopedia
                  </a>
                  <a
                    href="https://www.lazada.co.id/shop/mioubaby/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 w-full text-left px-4 py-2 hover:bg-blue-50"
                  >
                    <img
                      src="/public/image/lazada_logo.svg"
                      className="w-6 h-auto object-contain"
                    />
                    Lazada
                  </a>
                </div>
              )}
            </div>
          </div>

          {/* ====================== MOBILE MENU ====================== */}
          <div className="md:hidden flex items-center gap-4">
            {/* 🔹 Mobile Shop Icon */}
            <div className="relative" ref={mobileShopRef}>
              <button
                onClick={() => setIsShopOpenMobile(!isShopOpenMobile)}
                className="p-1.5"
              >
                <img
                  src={Shopicon}
                  className="w-6 h-6 object-contain"
                  alt="Shop"
                />
              </button>

              {isShopOpenMobile && (
                <div className="absolute right-0 mt-2 w-44 bg-white rounded-xl shadow-lg border border-gray-200 animate-fadeIn z-50">
                  <a
                    href="https://shopee.co.id/mioubaby"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 px-4 py-2 hover:bg-blue-50 w-full"
                  >
                    <img
                      src="/public/image/shopee_logo.svg"
                      className="w-6 h-6 object-contain"
                    />
                    Shopee
                  </a>
                  <a
                    href="https://www.tokopedia.com/miou-baby"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 px-4 py-2 hover:bg-blue-50 w-full"
                  >
                    <img
                      src="/public/image/tokped_logo.svg"
                      className="w-5 h-5 object-contain"
                    />
                    Tokopedia
                  </a>
                  <a
                    href="https://www.lazada.co.id/shop/mioubaby/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 px-4 py-2 hover:bg-blue-50 w-full"
                  >
                    <img
                      src="/public/image/lazada_logo.svg"
                      className="w-6 h-6 object-contain"
                    />
                    Lazada
                  </a>
                </div>
              )}
            </div>

            {/* 🔹 Hamburger Icon */}
            <div ref={menuRef}>
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="p-1.5"
              >
                <svg
                  className="w-7 h-7"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d={
                      isMenuOpen
                        ? "M6 18L18 6M6 6l12 12"
                        : "M4 6h16M4 12h16M4 18h16"
                    }
                  />
                </svg>
              </button>

              {/* 🔽 Mobile dropdown */}
              {isMenuOpen && (
                <div className="absolute right-4 mt-3 w-48 bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden animate-fadeIn z-50">
                  <a
                    href="#collection"
                    className="block px-4 py-2 text-gray-700 hover:bg-blue-50"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Collection
                  </a>
                  <a
                    href="#about"
                    className="block px-4 py-2 text-gray-700 hover:bg-blue-50"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    About
                  </a>
                  <a
                    onClick={(e) => {
                      e.preventDefault();
                      setIsMenuOpen(false);
                      window.scrollTo({
                        top: document.body.scrollHeight,
                        behavior: "smooth",
                      });
                    }}
                    href="#"
                    className="block px-4 py-2 text-gray-700 hover:bg-blue-50 cursor-pointer"
                  >
                    Contact
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
