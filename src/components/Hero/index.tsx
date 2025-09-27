"use client";
import { useState, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import {
  Menu,
  X,
  Facebook,
  Instagram,
  Twitter,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
} from "lucide-react";

const Hero = () => {
  const router = useRouter();
  const pathname = usePathname();

  // Header state
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProductsDropdownOpen, setIsProductsDropdownOpen] = useState(false);

  // Hero state
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const navItems = ["HOME", "PRODUCTS", "FACTORY TOUR", "CONTACT US"];

  // Products dropdown items
  const productItems = [
    "KAALAR RICE",
    "PINK SALT",
    "KAALAR B.N. SPICES",
    "KAALAR PICKLE",
    "KAALAR VERMICELLI",
    "KAALAR COOKING OIL",
  ];

  const slides = [
    {
      id: 1,
      background:
        "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
      title: "Kaalar Pickles",
      subtitle: "Fermented, Flavorful and Nutritive",
      description:
        "Traditional mango pickles made with authentic spices and premium quality mangoes, preserving the rich heritage of Indian flavors.",
      products: [
        {
          name: "KAALAR MANGO PICKLE",
          image:
            "https://images.unsplash.com/photo-1607532941433-304659e8198a?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        },
        {
          name: "KAALAR MIXED PICKLE",
          image:
            "https://images.unsplash.com/photo-1606770017725-c2c8e8d2b06f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        },
      ],
    },
    {
      id: 2,
      background:
        "https://images.unsplash.com/photo-1586201375761-83865001e31c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
      title: "Premium Basmati Rice",
      subtitle: "Harvested with Care, Delivered with Pride",
      description: "Premium quality basmati rice cultivated ",
      products: [
        {
          name: "KAALAR BASMATI RICE",
          image:
            "https://images.unsplash.com/photo-1596797038530-2c107229654b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        },
        {
          name: "KAALAR STEAM RICE",
          image:
            "https://images.unsplash.com/photo-1571771019784-3ff35f4f4277?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        },
      ],
    },
    {
      id: 3,
      background:
        "https://images.unsplash.com/photo-1560563465-bb5edef94bd3?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
      title: "Organic Products",
      subtitle: "Natural, Pure and Healthy",
      description:
        "Organic range of products cultivated without harmful chemicals, ensuring the purest taste and maximum nutritional benefits.",
      products: [
        {
          name: "ORGANIC BASMATI",
          image:
            "https://images.unsplash.com/photo-1551782450-a2132b4ba21d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        },
        {
          name: "ORGANIC SPICES",
          image:
            "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        },
      ],
    },
  ];

  const nextSlide = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentSlide((prev) => (prev + 1) % slides.length);
    setTimeout(() => setIsAnimating(false), 800);
  };

  const prevSlide = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
    setTimeout(() => setIsAnimating(false), 800);
  };

  const handleNavigation = (item: any) => {
    console.log(item);

    if (item === "FACTORY TOUR") {
      router.push("/factory-tour");
    }

    if (item === "HOME") {
      router.push("/");
    }

    if (item === "CONTACT US") {
      router.push("/contact-us");
    }

    if (item === "PRODUCTS") {
      router.push("/products");
    }
  };

  const handleProductNavigation = (productItem: any) => {
    console.log("Product selected:", productItem);
    // Close dropdown
    setIsProductsDropdownOpen(false);
    // Navigate to specific product page
    const productSlug = productItem.toLowerCase().replace(/\s+/g, "-");
    router.push(`/products/${productSlug}`);
  };

  // Auto-play functionality - only for home page
  useEffect(() => {
    if (pathname === "/" || !pathname.includes("contact")) {
      const interval = setInterval(nextSlide, 4000);
      return () => clearInterval(interval);
    }
  }, [pathname]);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: any) => {
      if (!event.target.closest(".products-dropdown")) {
        setIsProductsDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const currentSlideData = slides[currentSlide];
  const isContactPage = pathname === "/contact-us" || pathname === "/contact";

  return (
    <div className="relative">
      {" "}
      //data
      {/* Header Component */}
      <header className="bg-transparent absolute w-full top-0 z-50">
        {/* Background overlay for better visibility */}
        <div className="absolute inset-0"></div>

        <div className="mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex items-center justify-between h-20 md:h-24">
            {/* Logo */}
            <div className="flex items-center">
              <div className="relative w-16 h-16 md:w-20 md:h-20">
                {/* Ornate Islamic Star Logo */}
                <div className="w-full h-full bg-gradient-to-br from-green-500 to-green-700 rounded-lg flex items-center justify-center shadow-lg border-2 border-yellow-400">
                  <div className="relative w-12 h-12 md:w-16 md:h-16">
                    {/* Islamic Star Pattern */}
                    <svg
                      viewBox="0 0 100 100"
                      className="w-full h-full text-yellow-400 fill-current"
                    >
                      <path d="M50 10 L58.77 35.11 L85 35.11 L64.62 50.89 L73.39 76 L50 61.22 L26.61 76 L35.38 50.89 L15 35.11 L41.23 35.11 Z" />
                      <path
                        d="M50 25 L54.38 40.56 L70 40.56 L57.31 50.44 L61.69 66 L50 57.12 L38.31 66 L42.69 50.44 L30 40.56 L45.62 40.56 Z"
                        className="text-green-700 fill-current"
                      />
                    </svg>
                  </div>
                </div>
              </div>
              <div className="ml-4 text-white">
                <div className="text-xs md:text-sm text-yellow-400 font-light">
                  Quality is our Motto
                </div>
                <div className="text-2xl md:text-3xl font-bold tracking-wider">
                  BARKAT
                </div>
                <div className="text-xs md:text-sm font-light opacity-90">
                  RICE MILLS PVT LTD
                </div>
                <div className="text-xs opacity-75">EST. 1969</div>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-8">
              {navItems.map((item, index) => (
                <div key={item} className="relative products-dropdown">
                  {item === "PRODUCTS" ? (
                    // Products with dropdown
                    <div className="relative">
                      <button
                        onClick={() =>
                          setIsProductsDropdownOpen(!isProductsDropdownOpen)
                        }
                        className={`cursor-pointer text-sm font-semibold text-white hover:text-yellow-400 transition-colors duration-300 relative group flex items-center space-x-1 ${
                          pathname.includes("/products")
                            ? "text-yellow-400"
                            : ""
                        }`}
                      >
                        <span>{item}</span>
                        <ChevronDown
                          size={16}
                          className={`transition-transform duration-300 ${
                            isProductsDropdownOpen ? "rotate-180" : ""
                          }`}
                        />
                        <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-yellow-400 group-hover:w-full transition-all duration-300"></span>
                      </button>

                      {/* Dropdown Menu */}
                      {isProductsDropdownOpen && (
                        <div className="absolute top-full left-0 mt-2 w-56 bg-white rounded-md shadow-lg border border-gray-200 py-2 z-50">
                          {productItems.map((productItem, productIndex) => (
                            <button
                              key={productIndex}
                              onClick={() =>
                                handleProductNavigation(productItem)
                              }
                              className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-green-600 transition-colors duration-200"
                            >
                              {productItem}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  ) : (
                    // Regular navigation items
                    <span
                      onClick={() => handleNavigation(item)}
                      className={`cursor-pointer text-sm font-semibold text-white hover:text-yellow-400 transition-colors duration-300 relative group ${
                        (item === "HOME" && pathname === "/") ||
                        (item === "CONTACT US" && isContactPage) ||
                        (item === "FACTORY TOUR" &&
                          pathname === "/factory-tour")
                          ? "text-yellow-400"
                          : ""
                      }`}
                    >
                      {item}
                      <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-yellow-400 group-hover:w-full transition-all duration-300"></span>
                    </span>
                  )}
                </div>
              ))}
            </nav>

            {/* Social Media Icons & Mobile Menu */}
            <div className="flex items-center space-x-4">
              {/* Social Media Icons - Desktop Only */}
              <div className="hidden md:flex items-center space-x-3">
                <a
                  href="#"
                  className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white hover:bg-blue-700 transition-colors duration-300"
                  aria-label="Facebook"
                >
                  <Facebook size={16} />
                </a>
                <a
                  href="#"
                  className="w-8 h-8 bg-gradient-to-br from-purple-600 to-pink-600 rounded-full flex items-center justify-center text-white hover:from-purple-700 hover:to-pink-700 transition-colors duration-300"
                  aria-label="Instagram"
                >
                  <Instagram size={16} />
                </a>
                <a
                  href="#"
                  className="w-8 h-8 bg-blue-400 rounded-full flex items-center justify-center text-white hover:bg-blue-500 transition-colors duration-300"
                  aria-label="Twitter"
                >
                  <Twitter size={16} />
                </a>
              </div>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="lg:hidden p-2 text-white hover:text-yellow-400 transition-colors duration-300"
              >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="lg:hidden bg-black/90 backdrop-blur-md border-t border-white/20 rounded-b-lg">
              <nav className="py-6 space-y-4">
                {navItems.map((item, index) => (
                  <div key={item}>
                    {item === "PRODUCTS" ? (
                      // Products with mobile dropdown
                      <div>
                        <button
                          onClick={() =>
                            setIsProductsDropdownOpen(!isProductsDropdownOpen)
                          }
                          className={`w-full flex items-center justify-between text-sm font-medium px-4 py-2 text-white hover:text-yellow-400 hover:bg-white/10 rounded transition-colors duration-300 ${
                            pathname.includes("/products")
                              ? "text-yellow-400 bg-white/10"
                              : ""
                          }`}
                        >
                          <span>{item}</span>
                          <ChevronDown
                            size={16}
                            className={`transition-transform duration-300 ${
                              isProductsDropdownOpen ? "rotate-180" : ""
                            }`}
                          />
                        </button>

                        {/* Mobile Dropdown Items */}
                        {isProductsDropdownOpen && (
                          <div className="ml-4 mt-2 space-y-2">
                            {productItems.map((productItem, productIndex) => (
                              <button
                                key={productIndex}
                                onClick={() => {
                                  handleProductNavigation(productItem);
                                  setIsMenuOpen(false);
                                }}
                                className="block w-full text-left text-sm px-4 py-2 text-gray-300 hover:text-yellow-400 hover:bg-white/10 rounded transition-colors duration-300"
                              >
                                {productItem}
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    ) : (
                      // Regular mobile navigation items
                      <span
                        onClick={() => {
                          handleNavigation(item);
                          setIsMenuOpen(false);
                        }}
                        className={`cursor-pointer block text-sm font-medium px-4 py-2 text-white hover:text-yellow-400 hover:bg-white/10 rounded transition-colors duration-300 ${
                          (item === "HOME" && pathname === "/") ||
                          (item === "CONTACT US" && isContactPage) ||
                          (item === "FACTORY TOUR" &&
                            pathname === "/factory-tour")
                            ? "text-yellow-400 bg-white/10"
                            : ""
                        }`}
                      >
                        {item}
                      </span>
                    )}
                  </div>
                ))}

                {/* Mobile Social Links */}
                <div className="flex items-center justify-center space-x-4 pt-4 border-t border-white/20">
                  <a
                    href="#"
                    className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white hover:bg-blue-700 transition-colors duration-300"
                    aria-label="Facebook"
                  >
                    <Facebook size={18} />
                  </a>
                  <a
                    href="#"
                    className="w-10 h-10 bg-gradient-to-br from-purple-600 to-pink-600 rounded-full flex items-center justify-center text-white hover:from-purple-700 hover:to-pink-700 transition-colors duration-300"
                    aria-label="Instagram"
                  >
                    <Instagram size={18} />
                  </a>
                  <a
                    href="#"
                    className="w-10 h-10 bg-blue-400 rounded-full flex items-center justify-center text-white hover:bg-blue-500 transition-colors duration-300"
                    aria-label="Twitter"
                  >
                    <Twitter size={18} />
                  </a>
                </div>
              </nav>
            </div>
          )}
        </div>
      </header>
      {/* Conditional Content - Contact Page or Hero Slider */}
      {isContactPage ? (
        /* Contact Page Header */
        <section className="relative h-[500px] flex items-center justify-center overflow-hidden">
          {/* Background Image */}
          <div className="absolute inset-0 z-0">
            <img
              src="https://images.unsplash.com/photo-1521791136064-7986c2920216?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
              alt="Contact Background"
              className="w-full h-full object-cover"
            />
            {/* Dark Overlay */}
            <div className="absolute inset-0 bg-black/60"></div>
          </div>

          {/* Contact Content */}
          <div className="relative z-10 text-center text-white px-4">
            <h1 className="text-4xl md:text-6xl font-bold mb-4">Contact Us</h1>
            <p className="text-lg md:text-xl font-light mb-6 uppercase tracking-wider">
              WE WILL HELP YOU TO SOLVE ANY PROBLEM
            </p>

            {/* Breadcrumb */}
            <div className="flex items-center justify-center space-x-2 text-sm uppercase tracking-wide">
              <span
                onClick={() => router.push("/")}
                className="cursor-pointer hover:text-yellow-400 transition-colors"
              >
                HOME
              </span>
              <span>•</span>
              <span className="text-yellow-400">CONTACT US</span>
            </div>
          </div>
        </section>
      ) : (
        /* Hero Slider Component */
        <section className="relative h-[500px] flex items-center overflow-hidden">
          {/* Background Image with Parallax Effect */}
          <div className="absolute inset-0 z-0">
            <div className="relative w-full h-full">
              <img
                src={currentSlideData.background}
                alt="Background"
                className={`w-full h-full object-cover transition-all duration-1000 ease-in-out ${
                  isAnimating ? "scale-110" : "scale-100"
                }`}
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-black/50"></div>

              {/* Nature elements overlay */}
              <div className="absolute inset-0">
                <div className="absolute top-0 left-0 w-full h-full">
                  {/* Tree branches */}
                  <div className="absolute top-0 right-0 w-96 h-96 opacity-20">
                    <img
                      src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
                      alt="Tree branches"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  {/* Leaves */}
                  <div className="absolute top-20 left-10 w-64 h-64 opacity-15">
                    <img
                      src="https://images.unsplash.com/photo-1518709268805-4e9042af2176?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
                      alt="Leaves"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 pt-24">
            <div className="grid md:grid-cols-2 gap-12 items-center min-h-[70vh]">
              {/* Left Content */}
              <div className="text-left text-white">
                <div
                  className={`transition-all duration-800 transform ${
                    isAnimating
                      ? "translate-x-8 opacity-0"
                      : "translate-x-0 opacity-100"
                  }`}
                >
                  <h2 className="text-xl md:text-2xl font-light mb-4 text-yellow-400">
                    {currentSlideData.subtitle}
                  </h2>
                  <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
                    {currentSlideData.title}
                  </h1>
                  <p className="text-lg md:text-xl leading-relaxed mb-8 max-w-lg opacity-90">
                    {currentSlideData.description}
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4">
                    <button className="bg-yellow-500 text-black px-8 py-4 rounded-md font-semibold hover:bg-yellow-400 transition-all duration-300 transform hover:scale-105">
                      Explore Products
                    </button>
                    <button className="border-2 border-white text-white px-8 py-4 rounded-md font-semibold hover:bg-white hover:text-black transition-all duration-300 transform hover:scale-105">
                      Learn More
                    </button>
                  </div>
                </div>
              </div>

              {/* Right Content - Product Images */}
              <div className="relative">
                <div
                  className={`transition-all duration-800 transform ${
                    isAnimating
                      ? "translate-x-8 opacity-0 scale-95"
                      : "translate-x-0 opacity-100 scale-100"
                  }`}
                >
                  <div className="flex items-center justify-center space-x-6">
                    {currentSlideData.products.map((product, index) => (
                      <div
                        key={index}
                        className="relative group cursor-pointer transform hover:scale-105 transition-all duration-500"
                      >
                        {/* Product Image */}
                        <div className="relative w-32 h-64 md:w-40 md:h-80 rounded-2xl overflow-hidden shadow-2xl">
                          <img
                            src={product.image}
                            alt={product.name}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                          />

                          {/* Product overlay */}
                          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                            <div className="absolute bottom-4 left-4 right-4 text-white">
                              <h3 className="font-bold text-xs">
                                {product.name}
                              </h3>
                            </div>
                          </div>
                        </div>

                        {/* Floating elements */}
                        <div className="absolute -top-2 -right-2 w-6 h-6 bg-yellow-500 rounded-full opacity-80 animate-pulse"></div>
                        <div className="absolute -bottom-2 -left-2 w-4 h-4 bg-green-600 rounded-full opacity-60 animate-pulse"></div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Background decorative elements */}
                <div className="absolute -top-10 -right-10 w-32 h-32 bg-yellow-500 rounded-full opacity-10 animate-pulse"></div>
                <div className="absolute -bottom-10 -left-10 w-24 h-24 bg-green-600 rounded-full opacity-10 animate-pulse"></div>
              </div>
            </div>
          </div>

          {/* Navigation Arrows - Only show on non-contact pages */}
          <button
            onClick={prevSlide}
            disabled={isAnimating}
            className="absolute left-6 top-1/2 transform -translate-y-1/2 z-20 bg-black/30 hover:bg-black/50 text-white p-3 rounded-full backdrop-blur-sm transition-all duration-300 hover:scale-110 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <ChevronLeft size={24} />
          </button>

          <button
            onClick={nextSlide}
            disabled={isAnimating}
            className="absolute right-6 top-1/2 transform -translate-y-1/2 z-20 bg-black/30 hover:bg-black/50 text-white p-3 rounded-full backdrop-blur-sm transition-all duration-300 hover:scale-110 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <ChevronRight size={24} />
          </button>

          {/* Slide Indicators */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 flex space-x-3">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  if (!isAnimating) {
                    setIsAnimating(true);
                    setCurrentSlide(index);
                    setTimeout(() => setIsAnimating(false), 800);
                  }
                }}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentSlide
                    ? "bg-yellow-500 w-8"
                    : "bg-white/50 hover:bg-white/80"
                }`}
                disabled={isAnimating}
              />
            ))}
          </div>

          {/* Progress Bar */}
          <div className="absolute bottom-0 left-0 w-full h-1 bg-black/20 z-20">
            <div
              className="h-full bg-yellow-500 transition-all duration-1000 ease-out"
              style={{
                width: `${((currentSlide + 1) / slides.length) * 100}%`,
              }}
            />
          </div>
        </section>
      )}
    </div>
  );
};

export default Hero;
