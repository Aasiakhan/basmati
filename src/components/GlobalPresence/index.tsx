const GlobalPresence = () => {
  const locations = [
    // North America
    { name: "CANADA", x: "20%", y: "25%" },
    { name: "USA", x: "18%", y: "35%" },
    
    // Europe
    { name: "NORWAY", x: "52%", y: "20%" },
    { name: "SWEDEN", x: "54%", y: "22%" },
    { name: "FINLAND", x: "56%", y: "24%" },
    { name: "UK", x: "48%", y: "30%" },
    { name: "NETHERLANDS", x: "52%", y: "32%" },
    { name: "GERMANY", x: "53%", y: "34%" },
    { name: "FRANCE", x: "51%", y: "36%" },
    { name: "SPAIN", x: "49%", y: "40%" },
    { name: "ITALY", x: "53%", y: "42%" },
    
    // Middle East & Asia
    { name: "TURKEY", x: "58%", y: "42%" },
    { name: "UAE", x: "62%", y: "50%" },
    { name: "SAUDI ARABIA", x: "60%", y: "52%" },
    { name: "IRAN", x: "64%", y: "48%" },
    { name: "AFGHANISTAN", x: "68%", y: "46%" },
    { name: "PAKISTAN", x: "70%", y: "48%" },
    { name: "INDIA", x: "72%", y: "52%" },
    { name: "CHINA", x: "78%", y: "40%" },
    { name: "JAPAN", x: "85%", y: "42%" },
    { name: "SOUTH KOREA", x: "83%", y: "40%" },
    
    // Southeast Asia
    { name: "THAILAND", x: "76%", y: "55%" },
    { name: "VIETNAM", x: "78%", y: "55%" },
    { name: "MALAYSIA", x: "76%", y: "58%" },
    { name: "SINGAPORE", x: "76%", y: "59%" },
    { name: "INDONESIA", x: "78%", y: "62%" },
    
    // Africa
    { name: "MOROCCO", x: "48%", y: "48%" },
    { name: "EGYPT", x: "56%", y: "50%" },
    { name: "SOUTH AFRICA", x: "56%", y: "75%" },
    
    // Oceania
    { name: "AUSTRALIA", x: "82%", y: "75%" },
    { name: "NEW ZEALAND", x: "87%", y: "80%" }
  ]

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* World Map Section */}
          <div className="relative">
            <div className="relative w-full max-w-2xl mx-auto">
              {/* World Map Background */}
            <div>
              <img src="/map.png" alt="World Map" className="w-full" />
            </div>
            </div>
          </div>

          {/* Content Section */}
          <div className="lg:pl-8">
            <div className="mb-8">
              <p className="text-sm text-green-600 mb-4 tracking-widest font-medium">INTERNATIONAL</p>
              <div className="w-12 h-0.5 bg-green-600 mb-6"></div>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8">
                PRESENCE
              </h2>
            </div>

            <div className="mb-8">
              <p className="text-gray-600 leading-relaxed text-lg">
                Barkat Rice (Pvt.) Ltd. has established a strong international presence, exporting premium rice and other 
                products for many years. Our commitment to quality and excellence has enabled us to expand our reach to 
                over thirty countries worldwide. By leveraging state-of-the-art technology and rigorous quality control 
                measures, we ensure that our products meet the highest global standards. This dedication has solidified our 
                reputation as a trusted supplier in the international market, consistently delivering superior products to our 
                valued customers.
              </p>
            </div>

            <button className="bg-green-600 text-white px-8 py-4 font-semibold tracking-wider hover:bg-green-700 transition-colors duration-300">
              READ MORE
            </button>

            {/* Stats Section */}
            <div className="mt-12 grid grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600 mb-2">30+</div>
                <div className="text-sm text-gray-600">Countries</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600 mb-2">500+</div>
                <div className="text-sm text-gray-600">Partners</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600 mb-2">15+</div>
                <div className="text-sm text-gray-600">Years</div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Statistics Bar */}
        <div className="mt-16 pt-8 border-t border-gray-200">
          <div className="grid md:grid-cols-5 gap-8 text-center">
            <div>
              <div className="text-2xl font-bold text-gray-900 mb-2">North America</div>
              <div className="text-sm text-gray-600">2 Countries</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900 mb-2">Europe</div>
              <div className="text-sm text-gray-600">11 Countries</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900 mb-2">Asia</div>
              <div className="text-sm text-gray-600">14 Countries</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900 mb-2">Africa</div>
              <div className="text-sm text-gray-600">3 Countries</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900 mb-2">Oceania</div>
              <div className="text-sm text-gray-600">2 Countries</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default GlobalPresence