const About = () => {
  const founders = [
    {
      name: "Malik Abdul Karim",
      period: "(1898-1960)",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
      frame: "border-green-600"
    },
    {
      name: "Malik Abdul Aziz", 
      period: "(1906-1987)",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
      frame: "border-green-600"
    },
    {
      name: "Karim Aziz Malik",
      period: "",
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
      frame: "border-blue-600"
    }
  ]

  return (
    <section className="py-16 md:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="text-center mb-16">
          {/* Five Stars */}
          <div className="flex justify-center space-x-1 mb-4">
            {[...Array(5)].map((_, index) => (
              <svg key={index} className="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20">
                <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/>
              </svg>
            ))}
          </div>
          
          <div className="inline-block">
            <p className="text-sm text-gray-600 mb-2 tracking-wider">WELCOME TO</p>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 tracking-wide">
              BARKAT RICE MILLS (PVT.) LTD
            </h2>
          </div>
        </div>

        {/* Main Content */}
        <div className="max-w-5xl mx-auto">
          {/* Company Description */}
          <div className="text-center mb-12">
            <p className="text-lg leading-relaxed text-gray-700 max-w-4xl mx-auto">
              The history of Group started in the year 1913 as a small hardware shop situated at Muslim Bazar Gujrat by two 
              brothers, our beloved Uncle and our Father. Subsequently, the business was shifted to Railway Roads location under 
              the name of "Malik Abdul Karim Abdul Aziz Khalid Building (1926), Railway Road, Gujrat, Punjab. They expanded 
              their business through professional honesty, dedication and hard work. Their aim was to offer the best quality 
              products to the customers.
            </p>
            
            {/* View Profile Button */}
            <button className="mt-8 px-8 py-3 border-2 border-green-600 text-green-600 font-semibold hover:bg-green-600 hover:text-white transition-colors duration-300 tracking-wider text-sm">
              VIEW PROFILE
            </button>
          </div>

          {/* Main Image and Founders Section */}
          <div className="grid md:grid-cols-2 gap-12 items-start">
            {/* Left Side - Founders */}
            <div className="bg-orange-50 p-8 rounded-lg">
              <div className="grid grid-cols-3 gap-6">
                {founders.map((founder, index) => (
                  <div key={index} className="text-center">
                    <div className={`relative w-20 h-24 mx-auto mb-3 border-4 ${founder.frame} overflow-hidden bg-gray-200`}>
                      <img
                        src={founder.image}
                        alt={founder.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <h4 className="text-xs font-semibold text-gray-900 mb-1 leading-tight">
                      {founder.name}
                    </h4>
                    {founder.period && (
                      <p className="text-xs text-gray-600">{founder.period}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Right Side - Heritage Building */}
            <div className="relative">
              <div className="relative w-full h-80 rounded-lg overflow-hidden shadow-lg bg-gray-200">
                <img
                  src="https://images.unsplash.com/photo-1564013799919-ab600027ffc6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                  alt="Malik Abdul Karim Abdul Aziz Building - Heritage Building"
                  className="w-full h-full object-cover"
                />
                
                {/* Historical overlay text */}
                <div className="absolute inset-0 bg-black/20"></div>
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="bg-white/90 p-3 rounded">
                    <p className="text-xs font-semibold text-gray-900 text-center">
                      MALIK ABDUL KARIM ABDUL AZIZ
                    </p>
                    <p className="text-xs text-gray-600 text-center">
                      Heritage Building - Est. 1926
                    </p>
                  </div>
                </div>
              </div>

              {/* Vintage Photo Elements */}
              <div className="absolute -top-4 -right-4 w-16 h-16 bg-yellow-100 rounded-full opacity-80 flex items-center justify-center">
                <svg className="w-8 h-8 text-yellow-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
                </svg>
              </div>
            </div>
          </div>

         
        </div>
      </div>
    </section>
  )
}

export default About