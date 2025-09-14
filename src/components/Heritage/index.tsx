const Heritage = () => {
  const galleryImages = [
    {
      id: 1,
      src: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      alt: "Business meeting at Dubai exhibition"
    },
    {
      id: 2,
      src: "https://images.unsplash.com/photo-1556761175-b413da4baf72?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      alt: "Exhibition discussion"
    },
    {
      id: 3,
      src: "https://images.unsplash.com/photo-1511578314322-379afb476865?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      alt: "Trade meeting"
    },
    {
      id: 4,
      src: "https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      alt: "Business team at exhibition"
    },
    {
      id: 5,
      src: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      alt: "Group photo at Dubai exhibition"
    },
    {
      id: 6,
      src: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      alt: "Exhibition networking"
    },
    {
      id: 7,
      src: "https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      alt: "Product showcase"
    },
    {
      id: 8,
      src: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      alt: "Cultural exchange at exhibition"
    }
  ]

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="text-center mb-16">
          <p className="text-sm text-green-600 mb-2 tracking-widest font-medium">RECENT EXHIBITION</p>
          <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-8 tracking-wide">
            DUBAI
          </h2>
          <p className="text-lg leading-relaxed text-gray-700 max-w-4xl mx-auto">
            Barkat Rice is participating in the Gulfood 2025 exhibition from February 17th – 21st 2025 at the Dubai World 
            Trade Centre, showcasing their premium rice varieties and strengthening global partnerships.
          </p>
        </div>

        {/* Image Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {galleryImages.map((image, index) => (
            <div 
              key={image.id}
              className="relative group cursor-pointer overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-all duration-500 aspect-[4/3]"
            >
              <div className="relative w-full h-full bg-gray-200">
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                
                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-300 flex items-center justify-center">
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                    </svg>
                  </div>
                </div>

                {/* Image Border Effect */}
                <div className="absolute inset-0 border-2 border-transparent group-hover:border-green-500 transition-colors duration-300 rounded-lg"></div>
              </div>

              {/* Caption on hover */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <p className="text-white text-sm font-medium">{image.alt}</p>
              </div>
            </div>
          ))}
        </div>


     
      </div>
    </section>
  )
}

export default Heritage;