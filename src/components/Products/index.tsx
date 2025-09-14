'use client';

import { useState, useRef } from 'react'

const Products = () => {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isDragging, setIsDragging] = useState(false)
  const [startX, setStartX] = useState(0)
  const [scrollLeft, setScrollLeft] = useState(0)
  const sliderRef = useRef<any>(null)

  const products = [
    {
      id: 1,
      title: "HIMALAYAN ROCK SALT",
      image: "https://images.unsplash.com/photo-1607532941433-304659e8198a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      description: "Pure pink Himalayan rock salt crystals"
    },
    {
      id: 2,
      title: "KAALAR B.N. SPICES",
      image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      description: "Premium spice blends and masalas"
    },
    {
      id: 3,
      title: "PREMIUM BASMATI RICE",
      image: "https://images.unsplash.com/photo-1596797038530-2c107229654b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      description: "Finest quality aged basmati rice"
    },
    {
      id: 4,
      title: "ORGANIC COOKING OIL",
      image: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      description: "Cold-pressed organic cooking oils"
    }
  ]

  const handleMouseDown = (e : any) => {
    setIsDragging(true)
    setStartX(e.pageX - (sliderRef.current?.offsetLeft || 0))
    setScrollLeft(sliderRef.current?.scrollLeft || 0)
  }

  const handleMouseMove = (e : any) => {
    if (!isDragging) return
    e.preventDefault()
    const x = e.pageX - (sliderRef.current?.offsetLeft || 0)
    const walk = (x - startX) * 2
    if (sliderRef.current) {
      sliderRef.current.scrollLeft = scrollLeft - walk
    }
  }

  const handleMouseUp = () => {
    setIsDragging(false)
    // Snap to nearest slide
    if (sliderRef.current) {
      const slideWidth = sliderRef.current.offsetWidth / 2 // Two slides visible
      const newSlide = Math.round(sliderRef.current.scrollLeft / slideWidth)
      setCurrentSlide(Math.max(0, Math.min(newSlide, products.length - 2)))
    }
  }

  const handleTouchStart = (e: any) => {
    setIsDragging(true)
    setStartX(e.touches[0].pageX - (sliderRef.current?.offsetLeft || 0))
    setScrollLeft(sliderRef.current?.scrollLeft || 0)
  }

  const handleTouchMove = (e: any) => {
    if (!isDragging) return
    const x = e.touches[0].pageX - (sliderRef.current?.offsetLeft || 0)
    const walk = (x - startX) * 2
    if (sliderRef.current) {
      sliderRef.current.scrollLeft = scrollLeft - walk
    }
  }

  const handleTouchEnd = () => {
    setIsDragging(false)
    // Snap to nearest slide
    if (sliderRef.current) {
      const slideWidth = sliderRef.current.offsetWidth / 2
      const newSlide = Math.round(sliderRef.current.scrollLeft / slideWidth)
      setCurrentSlide(Math.max(0, Math.min(newSlide, products.length - 2)))
    }
  }

  const goToSlide = (index : any) => {
    setCurrentSlide(index)
    if (sliderRef.current) {
      const slideWidth = sliderRef.current.offsetWidth / 2
      sliderRef.current.scrollTo({
        left: index * slideWidth,
        behavior: 'smooth'
      })
    }
  }

  return (
    <section className="py-16 md:py-24 bg-gray-100 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-16">
          <div className="mb-8 lg:mb-0">
            <p className="text-sm text-gray-500 mb-2 tracking-wider">KAALAR</p>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
              EXPORT QUALITY<br />
              PRODUCTS
            </h2>
          </div>
          
          <div className="text-right">
            <p className="text-gray-600 leading-relaxed mb-6 max-w-md">
              They expanded their business through professional honesty, dedication and hard work. 
              Their aim was to offer the best quality products to the customers.
            </p>
            <button className="bg-yellow-500 text-white px-8 py-3 font-semibold tracking-wider hover:bg-yellow-600 transition-colors duration-300">
              DISCOVER MORE
            </button>
          </div>
        </div>

        {/* Products Slider */}
        <div className="relative overflow-hidden">
          <div 
            ref={sliderRef}
            className="flex transition-transform duration-300 ease-out cursor-grab active:cursor-grabbing"
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
            style={{ 
              transform: `translateX(-${currentSlide * 50}%)`,
              width: `${products.length * 50}%`,
              scrollBehavior: isDragging ? 'auto' : 'smooth' 
            }}
          >
            {products.map((product, index) => (
              <div 
                key={product.id}
                className="w-1/2 px-2 flex-shrink-0"
              >
                <div className="relative group overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-all duration-500">
                  <div className="relative h-80 md:h-96">
                    <img
                      src={product.image}
                      alt={product.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      draggable={false}
                    />
                    
                    {/* Gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>
                    
                    {/* Product title */}
                    <div className="absolute bottom-8 left-8">
                      <h3 className="text-white text-2xl md:text-3xl font-bold tracking-wide">
                        {product.title}
                      </h3>
                      <p className="text-white/80 text-sm mt-2">
                        {product.description}
                      </p>
                    </div>

                    {/* Hover overlay */}
                    <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <button className="bg-white text-gray-900 px-6 py-3 font-semibold rounded-md transform translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                        View Details
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

    
        {/* Pagination Dots */}
        <div className="flex justify-center mt-8 space-x-2">
          {[...Array(3)].map((_, index) => (
            <div key={index} className="flex items-center">
              <button
                onClick={() => goToSlide(index)}
                className={`text-lg font-bold transition-colors duration-300 hover:text-gray-700 ${
                  index === currentSlide ? 'text-gray-900' : 'text-gray-400'
                }`}
              >
                {String(index + 1).padStart(2, '0')}
              </button>
              {index < 2 && (
                <div className={`w-12 h-0.5 mx-4 transition-colors duration-300 ${
                  index === currentSlide ? 'bg-gray-900' : 'bg-gray-300'
                }`}></div>
              )}
            </div>
          ))}
        </div>

     
      </div>
    </section>
  )
}

export default Products