import Image from 'next/image'

const Quality = () => {
  return (
    <section id="quality" className="section-padding bg-black text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-gradient-to-r from-primary-green to-secondary-gold"></div>
      </div>

      <div className="container-custom relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-8">
            <span className="text-secondary-gold">KAALAR</span> RICE
          </h2>
          <p className="text-xl md:text-2xl font-light mb-8 max-w-3xl mx-auto">
            Excellence in every grain, from our fields to your table. Experience the difference 
            that premium quality and traditional craftsmanship make.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Left Content - Quality Points */}
          <div className="space-y-8">
            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0 w-8 h-8 bg-secondary-gold rounded-full flex items-center justify-center mt-1">
                <div className="w-3 h-3 bg-white rounded-full"></div>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Premium Grain Selection</h3>
                <p className="text-gray-300">
                  Each grain is handpicked from the finest basmati fields, ensuring only the 
                  highest quality rice reaches our processing facilities.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0 w-8 h-8 bg-secondary-gold rounded-full flex items-center justify-center mt-1">
                <div className="w-3 h-3 bg-white rounded-full"></div>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">State-of-the-Art Processing</h3>
                <p className="text-gray-300">
                  Our modern facilities combine traditional techniques with advanced technology 
                  to preserve the natural aroma and texture of basmati rice.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0 w-8 h-8 bg-secondary-gold rounded-full flex items-center justify-center mt-1">
                <div className="w-3 h-3 bg-white rounded-full"></div>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">International Standards</h3>
                <p className="text-gray-300">
                  All our products meet and exceed international quality certifications, 
                  ensuring safety and excellence in every package.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0 w-8 h-8 bg-secondary-gold rounded-full flex items-center justify-center mt-1">
                <div className="w-3 h-3 bg-white rounded-full"></div>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Sustainable Practices</h3>
                <p className="text-gray-300">
                  We are committed to environmentally responsible farming and processing 
                  methods that protect our planet for future generations.
                </p>
              </div>
            </div>

            <div className="pt-8">
              <button className="bg-secondary-gold text-black px-8 py-3 rounded-md font-semibold hover:bg-yellow-400 transition-colors duration-300">
                Quality Certifications
              </button>
            </div>
          </div>

          {/* Right Content - Image */}
          <div className="relative">
            <div className="relative w-full h-96 rounded-2xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                alt="Premium Quality Rice Processing"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
              
              {/* Floating Quality Badge */}
              <div className="absolute top-6 right-6 bg-secondary-gold text-black p-4 rounded-lg">
                <div className="text-center">
                  <div className="text-2xl font-bold">ISO</div>
                  <div className="text-sm">Certified</div>
                </div>
              </div>
            </div>
            
            {/* Decorative Elements */}
            <div className="absolute -top-4 -left-4 w-24 h-24 border-2 border-secondary-gold rounded-full opacity-30"></div>
            <div className="absolute -bottom-4 -right-4 w-16 h-16 bg-secondary-gold rounded-full opacity-20"></div>
          </div>
        </div>

        {/* Bottom Stats */}
        <div className="mt-20 grid md:grid-cols-4 gap-8 text-center">
          <div className="border-r border-gray-700 last:border-r-0">
            <div className="text-3xl font-bold text-secondary-gold mb-2">99.9%</div>
            <div className="text-sm text-gray-400">Purity Level</div>
          </div>
          <div className="border-r border-gray-700 last:border-r-0">
            <div className="text-3xl font-bold text-secondary-gold mb-2">24/7</div>
            <div className="text-sm text-gray-400">Quality Control</div>
          </div>
          <div className="border-r border-gray-700 last:border-r-0">
            <div className="text-3xl font-bold text-secondary-gold mb-2">100+</div>
            <div className="text-sm text-gray-400">Quality Tests</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-secondary-gold mb-2">0</div>
            <div className="text-sm text-gray-400">Compromise</div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Quality