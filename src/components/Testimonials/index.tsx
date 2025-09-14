const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      quote: "Kaalar Basmati Rice is hands down the best rice I've ever cooked.",
      description: "The aroma and flavor elevate every meal, making it a staple in our kitchen. I highly recommend it to anyone who values quality.",
      name: "AYESHA KHAN",
      location: "LAHORE, PAKISTAN",
      rating: 5
    },
    {
      id: 2,
      quote: "Kaalar Himalayan Pink Salt has been a fantastic addition to our meals.",
      description: "The natural flavors and health benefits make it a must-have in our pantry. I'm impressed by its purity and quality.",
      name: "DAVID THOMPSON",
      location: "SYDNEY, AUSTRALIA",
      rating: 5
    },
    {
      id: 3,
      quote: "The Kaalar Pickles have a delightful, authentic taste that reminds me of homemade preserves.",
      description: "The quality and freshness are unparalleled. They've become a favorite in our household.",
      name: "SOFIA MÜLLER",
      location: "BERLIN, GERMANY",
      rating: 5
    }
  ]

  const renderStars = (rating: any) => {
    return Array.from({ length: 5 }).map((_, index) => (
      <span
        key={index}
        className={`text-xl ${index < rating ? 'text-yellow-400' : 'text-gray-300'}`}
      >
        ★
      </span>
    ))
  }

  return (
    <section className="py-16 md:py-24 bg-gray-100 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="text-center mb-16">
          <p className="text-sm text-green-600 mb-4 tracking-widest font-medium">OUR CLIENTS</p>
          <div className="w-16 h-0.5 bg-green-600 mx-auto mb-6"></div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 tracking-wide">
            TESTIMONIALS
          </h2>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div 
              key={testimonial.id}
              className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 relative"
            >
              {/* Quote Mark */}
              <div className="text-6xl text-green-600 font-serif leading-none mb-4 opacity-80">
                "
              </div>

              {/* Main Quote */}
              <h3 className="text-xl font-bold text-gray-900 mb-4 leading-relaxed">
                {testimonial.quote}
              </h3>

              {/* Description */}
              <p className="text-gray-600 leading-relaxed mb-6 text-sm">
                {testimonial.description}
              </p>

              {/* Star Rating */}
              <div className="flex justify-center mb-6">
                {renderStars(testimonial.rating)}
              </div>

              {/* Customer Info */}
              <div className="text-center">
                <h4 className="font-bold text-gray-900 text-sm tracking-wide mb-1">
                  {testimonial.name}
                </h4>
                <p className="text-green-600 text-xs font-medium tracking-wider">
                  {testimonial.location}
                </p>
              </div>

              {/* Decorative bottom border */}
              <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-12 h-1 bg-green-600 rounded-t-full"></div>
            </div>
          ))}
        </div>

        {/* Bottom Statistics */}
        <div className="mt-16 text-center">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <div className="text-3xl font-bold text-green-600 mb-2">1000+</div>
              <div className="text-sm text-gray-600">Happy Customers</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-green-600 mb-2">4.9/5</div>
              <div className="text-sm text-gray-600">Average Rating</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-green-600 mb-2">98%</div>
              <div className="text-sm text-gray-600">Satisfaction Rate</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Testimonials