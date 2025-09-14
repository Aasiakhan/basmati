import Image from 'next/image'

const DomesticBuyers = () => {
  const buyers = [
    {
      name: "Big Basket",
      logo: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80",
      description: "Leading online grocery platform"
    },
    {
      name: "Metro Cash & Carry",
      logo: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80",
      description: "Wholesale distribution network"
    },
    {
      name: "CBD",
      logo: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80",
      description: "Premium retail chain"
    },
    {
      name: "Reliance Retail",
      logo: "https://images.unsplash.com/photo-1556742111-a301076d9d18?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80",
      description: "India's largest retailer"
    },
    {
      name: "Spencer's Retail",
      logo: "https://images.unsplash.com/photo-1556740738-b6a63e27c4df?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80",
      description: "Multi-format retail chain"
    },
    {
      name: "Future Group",
      logo: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80",
      description: "Integrated retail platform"
    },
    {
      name: "D-Mart",
      logo: "https://images.unsplash.com/photo-1556742111-a301076d9d18?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80",
      description: "Value retail supermarket"
    },
    {
      name: "More Retail",
      logo: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80",
      description: "Hypermarket chain"
    }
  ]

  return (
    <section className="section-padding bg-gray-50">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="heading-secondary">DOMESTIC BUYERS</h2>
          <p className="text-body max-w-3xl mx-auto">
            We proudly partner with India's leading retail chains and distribution networks, 
            ensuring our premium basmati rice reaches customers across the domestic market 
            through trusted and established channels.
          </p>
        </div>

        {/* Partners Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
          {buyers.map((buyer, index) => (
            <div key={index} className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 group text-center">
              <div className="relative w-20 h-20 mx-auto mb-4 rounded-lg overflow-hidden">
                <Image
                  src={buyer.logo}
                  alt={buyer.name}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2 text-sm">{buyer.name}</h3>
              <p className="text-xs text-gray-600">{buyer.description}</p>
            </div>
          ))}
        </div>

        {/* Partnership Benefits */}
        <div className="bg-white p-8 rounded-2xl shadow-lg">
          <h3 className="text-2xl font-bold text-center text-gray-900 mb-8">
            Why Leading Retailers Choose Kaalar Rice
          </h3>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-green rounded-full flex items-center justify-center mx-auto mb-4">
                <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                  <div className="w-4 h-4 bg-primary-green rounded-full"></div>
                </div>
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">Consistent Quality</h4>
              <p className="text-sm text-gray-600">
                Reliable quality standards that meet customer expectations every time
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-green rounded-full flex items-center justify-center mx-auto mb-4">
                <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                  <div className="w-4 h-4 bg-primary-green rounded-full"></div>
                </div>
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">Flexible Supply</h4>
              <p className="text-sm text-gray-600">
                Scalable supply chain solutions to meet varying demand requirements
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-green rounded-full flex items-center justify-center mx-auto mb-4">
                <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                  <div className="w-4 h-4 bg-primary-green rounded-full"></div>
                </div>
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">Competitive Pricing</h4>
              <p className="text-sm text-gray-600">
                Value-driven pricing strategies that benefit both partners and consumers
              </p>
            </div>
          </div>
        </div>

        {/* Partnership Statistics */}
        <div className="mt-12 grid md:grid-cols-4 gap-8 text-center">
          <div className="bg-primary-green text-white p-6 rounded-xl">
            <div className="text-3xl font-bold text-secondary-gold mb-2">200+</div>
            <div className="text-sm opacity-90">Retail Outlets</div>
          </div>
          <div className="bg-primary-green text-white p-6 rounded-xl">
            <div className="text-3xl font-bold text-secondary-gold mb-2">50+</div>
            <div className="text-sm opacity-90">Distribution Centers</div>
          </div>
          <div className="bg-primary-green text-white p-6 rounded-xl">
            <div className="text-3xl font-bold text-secondary-gold mb-2">15+</div>
            <div className="text-sm opacity-90">States Covered</div>
          </div>
          <div className="bg-primary-green text-white p-6 rounded-xl">
            <div className="text-3xl font-bold text-secondary-gold mb-2">1M+</div>
            <div className="text-sm opacity-90">Satisfied Customers</div>
          </div>
        </div>

        {/* Call to Action for New Partners */}
        <div className="mt-16 text-center bg-secondary-cream p-8 rounded-2xl">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            Become Our Distribution Partner
          </h3>
          <p className="text-body mb-8 max-w-2xl mx-auto">
            Join our network of successful retail partners and bring premium Kaalar Rice 
            to customers in your region. Let's grow together.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="btn-primary">
              Partnership Inquiry
            </button>
            <button className="btn-outline">
              Download Catalog
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default DomesticBuyers