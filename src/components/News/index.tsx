'use client';

import { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

const News = () => {
  const [currentSlide, setCurrentSlide] = useState(0)

  const newsItems = [
    {
      id: 1,
      date: {
        day: "29",
        month: "AUG 22"
      },
      title: "KAALAR BASMATI RICE",
      description: "Kaalar Basmati Rice is widely acknowledged for its Pure & Hygienic, Nutritious & Flavor-full, Ready to Cook, Consistent Quality, and Longer Shelf Life, Processed on...",
      image: "https://images.unsplash.com/photo-1596797038530-2c107229654b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    },
    {
      id: 2,
      date: {
        day: "29",
        month: "AUG 22"
      },
      title: "HIMALAYAN ROCK SALT",
      description: "Kaalar Pink Salt is sourced from the Mountains of Himalaya - ranges of Kalabagh have naturally occurring Pink hue. The many hues of Pink, Red...",
      image: "https://images.unsplash.com/photo-1607532941433-304659e8198a?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    },
    {
      id: 3,
      date: {
        day: "29",
        month: "AUG 22"
      },
      title: "KAALAR PICKLE",
      description: "Pickles are products prepared from clean, sound ingredients that may or may not have been previously subjected to fermentation and curing in a salt brine....",
      image: "https://images.unsplash.com/photo-1606770017725-c2c8e8d2b06f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    },
    {
      id: 4,
      date: {
        day: "28",
        month: "AUG 22"
      },
      title: "KAALAR ORGANIC PRODUCTS",
      description: "Our organic product range represents our commitment to natural, chemical-free cultivation methods that preserve the environment and deliver pure nutrition...",
      image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    },
    {
      id: 5,
      date: {
        day: "27",
        month: "AUG 22"
      },
      title: "KAALAR EXPORT QUALITY",
      description: "Meeting international standards and quality certifications, our export products maintain consistency and excellence across global markets...",
      image: "https://images.unsplash.com/photo-1571771019784-3ff35f4f4277?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    }
  ]

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % (newsItems.length - 2))
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + (newsItems.length - 2)) % (newsItems.length - 2))
  }

  const visibleItems = newsItems.slice(currentSlide, currentSlide + 3)

  return (
    <section className="py-16 md:py-24 bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="text-center mb-16">
          <p className="text-sm text-yellow-500 mb-4 tracking-widest font-medium">
            STAY TUNED FOR THE LATEST NEWS FROM US
          </p>
          <div className="flex items-center justify-center mb-6">
            <div className="w-16 h-0.5 bg-yellow-500 mr-4"></div>
            <div className="w-16 h-0.5 bg-yellow-500 ml-4"></div>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 tracking-wide">
            LASTEST NEWS
          </h2>
        </div>

        {/* News Slider */}
        <div className="relative">
          {/* Navigation Arrows */}
          <button
            onClick={prevSlide}
            className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-4 z-10 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center text-gray-600 hover:text-green-600 hover:shadow-xl transition-all duration-300"
            disabled={currentSlide === 0}
          >
            <ChevronLeft size={24} />
          </button>
          
          <button
            onClick={nextSlide}
            className="absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-4 z-10 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center text-gray-600 hover:text-green-600 hover:shadow-xl transition-all duration-300"
            disabled={currentSlide >= newsItems.length - 3}
          >
            <ChevronRight size={24} />
          </button>

          {/* News Cards */}
          <div className="grid md:grid-cols-3 gap-8">
            {visibleItems.map((item, index) => (
              <div key={item.id} className="group cursor-pointer">
                <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-all duration-500">
                  {/* Image */}
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    
                    {/* Date Overlay */}
                    <div className="absolute top-4 left-4">
                      <div className="bg-yellow-500 text-white p-3 rounded-md text-center shadow-lg">
                        <div className="text-2xl font-bold leading-none">{item.date.day}</div>
                        <div className="text-xs font-medium mt-1 bg-green-600 px-2 py-1 rounded">
                          {item.date.month}
                        </div>
                      </div>
                    </div>

                    {/* Overlay gradient */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-green-600 transition-colors duration-300">
                      {item.title}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed mb-4">
                      {item.description}
                    </p>
                    <button className="text-green-600 font-semibold text-sm hover:text-green-700 transition-colors duration-300 border-b-2 border-green-600 hover:border-green-700">
                      READ MORE
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Navigation Hint */}
        <div className="text-center mt-8 mb-8">
          <p className="text-gray-500 text-sm">
            Use the arrow buttons to navigate through news articles
          </p>
        </div>

        {/* Slide Indicators */}
        <div className="flex justify-center mt-8 space-x-2">
          {Array.from({ length: newsItems.length - 2 }).map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition-colors duration-300 ${
                index === currentSlide ? 'bg-green-600' : 'bg-gray-300 hover:bg-gray-400'
              }`}
            />
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-12">
          <button className="bg-green-600 text-white px-8 py-4 rounded-md font-semibold hover:bg-green-700 transition-colors duration-300">
            VIEW ALL NEWS
          </button>
        </div>
      </div>
    </section>
  )
}

export default News