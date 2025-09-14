// 'use client';

// import { useState, useEffect } from 'react'
// import { X, ChevronLeft, ChevronRight } from 'lucide-react'

// const Gallery = () => {
//   const [selectedImage, setSelectedImage] = useState<any>(null)
//   const [isModalOpen, setIsModalOpen] = useState(false)

//   const galleryImages = [
//     {
//       id: 1,
//       src: "https://images.unsplash.com/photo-1587293852726-70cdb56c2866?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
//       alt: "Industrial Rice Processing Equipment",
//       category: "Processing Equipment"
//     },
//     {
//       id: 2,
//       src: "https://images.unsplash.com/photo-1565793298595-6a879b1d9492?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
//       alt: "Factory Production Floor",
//       category: "Production Floor"
//     },
//     {
//       id: 3,
//       src: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
//       alt: "Quality Control Station",
//       category: "Quality Control"
//     },
//     {
//       id: 4,
//       src: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
//       alt: "Rice Sorting Machine",
//       category: "Sorting Equipment"
//     },
//     {
//       id: 5,
//       src: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
//       alt: "Packaging Line",
//       category: "Packaging"
//     },
//     {
//       id: 6,
//       src: "https://images.unsplash.com/photo-1565717107739-99af6aa4e7a3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
//       alt: "Advanced Processing Equipment",
//       category: "Processing"
//     },
//     {
//       id: 7,
//       src: "https://images.unsplash.com/photo-1581092334651-ddf26d9a09d0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
//       alt: "Storage Facility",
//       category: "Storage"
//     },
//     {
//       id: 8,
//       src: "https://images.unsplash.com/photo-1586528116493-a029325540fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
//       alt: "Factory Overview",
//       category: "Facility Overview"
//     },
//     {
//       id: 9,
//       src: "https://images.unsplash.com/photo-1581092162384-8987c1d64926?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
//       alt: "Aerial View of Factory",
//       category: "Aerial View"
//     }
//   ]

//   const openModal = (index : any) => {
//     setSelectedImage(index)
//     setIsModalOpen(true)
//   }

//   const closeModal = () => {
//     setIsModalOpen(false)
//     setSelectedImage(null)
//   }

//   const nextImage = () => {
//     if (selectedImage !== null) {
//       setSelectedImage((selectedImage + 1) % galleryImages.length)
//     }
//   }

//   const prevImage = () => {
//     if (selectedImage !== null) {
//       setSelectedImage((selectedImage - 1 + galleryImages.length) % galleryImages.length)
//     }
//   }

//   // Handle keyboard navigation
//   useEffect(() => {
//     const handleKeyDown = (event: any) => {
//       if (isModalOpen) {
//         switch (event.key) {
//           case 'Escape':
//             closeModal()
//             break
//           case 'ArrowRight':
//             nextImage()
//             break
//           case 'ArrowLeft':
//             prevImage()
//             break
//         }
//       }
//     }

//     document.addEventListener('keydown', handleKeyDown)
//     return () => document.removeEventListener('keydown', handleKeyDown)
//   }, [isModalOpen, selectedImage])

//   // Prevent body scroll when modal is open
//   useEffect(() => {
//     if (isModalOpen) {
//       document.body.style.overflow = 'hidden'
//     } else {
//       document.body.style.overflow = 'unset'
//     }

//     return () => {
//       document.body.style.overflow = 'unset'
//     }
//   }, [isModalOpen])

//   return (
//     <>
//       <section className="py-16 md:py-24 bg-gray-50 min-h-screen">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           {/* Header */}
//           <div className="text-center mb-16">
//             <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
//               FACTORY GALLERY
//             </h2>
//             <p className="text-lg text-gray-600 max-w-3xl mx-auto">
//               Take a virtual tour of our state-of-the-art processing facilities and see how we maintain 
//               the highest standards of quality in rice processing and packaging.
//             </p>
//             <div className="mt-6 text-sm text-green-600 font-medium">
//               Click on any image to view in full size • Use arrow keys to navigate
//             </div>
//           </div>

//           {/* Gallery Grid */}
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//             {galleryImages.map((image, index) => (
//               <div
//                 key={image.id}
//                 className="relative group cursor-pointer overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-all duration-300"
//                 onClick={() => openModal(index)}
//               >
//                 <div className="relative aspect-[4/3] overflow-hidden">
//                   <img
//                     src={image.src}
//                     alt={image.alt}
//                     className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
//                   />
                  
//                   {/* Overlay */}
//                   <div className="absolute inset-0  bg-opacity-0 group-hover:bg-opacity-40 transition-all duration-300 flex items-center justify-center">
//                     <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-center">
//                       <div className="bg-white rounded-full p-3 inline-block mb-2">
//                         <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
//                         </svg>
//                       </div>
//                       <p className="text-white font-medium text-sm">{image.category}</p>
//                     </div>
//                   </div>
//                 </div>

//                 {/* Category Badge */}
//                 <div className="absolute top-3 left-3 bg-green-600 text-white px-2 py-1 rounded text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
//                   {image.category}
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Modal */}
//       {isModalOpen && selectedImage !== null && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center bg-[rgba(0,0,0,0.7)] bg-opacity-90 p-4">
//           {/* Close Button */}
//           <button
//             onClick={closeModal}
//             className="absolute top-6 right-6 z-60 bg-black bg-opacity-20 hover:bg-opacity-30 text-white rounded-full p-2 transition-colors duration-300"
//             aria-label="Close modal"
//           >
//             <X size={24} />
//           </button>

//           {/* Previous Button */}
//           <button
//             onClick={prevImage}
//             className="absolute left-6 top-1/2 transform -translate-y-1/2 z-60 bg-black bg-opacity-20 hover:bg-opacity-30 text-white rounded-full p-3 transition-all duration-300 hover:scale-110"
//             aria-label="Previous image"
//           >
//             <ChevronLeft size={24} />
//           </button>

//           {/* Next Button */}
//           <button
//             onClick={nextImage}
//             className="absolute right-6 top-1/2 transform -translate-y-1/2 z-60 bg-black bg-opacity-20 hover:bg-opacity-30 text-white rounded-full p-3 transition-all duration-300 hover:scale-110"
//             aria-label="Next image"
//           >
//             <ChevronRight size={24} />
//           </button>

//           {/* Image Container */}
//           <div className="relative max-w-5xl max-h-[80vh] w-full flex items-center justify-center">
//             <div className="relative w-full h-full flex items-center justify-center">
//               <img
//                 src={galleryImages[selectedImage].src}
//                 alt={galleryImages[selectedImage].alt}
//                 className="max-w-full max-h-full object-contain rounded-lg shadow-2xl"
//                 style={{ maxHeight: '80vh', maxWidth: '90vw' }}
//               />
//             </div>
//           </div>

//           {/* Image Info */}
//           <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 bg-black bg-opacity-50 text-white px-6 py-3 rounded-lg backdrop-blur-sm">
//             <p className="text-sm font-medium mb-1">{galleryImages[selectedImage].category}</p>
//             <p className="text-xs opacity-80">
//               {selectedImage + 1} of {galleryImages.length}
//             </p>
//           </div>

//           {/* Thumbnail Navigation */}
//           <div className="absolute bottom-20 left-1/2 transform -translate-x-1/2 flex space-x-2 max-w-md overflow-x-auto pb-2">
//             {galleryImages.map((image, index) => (
//               <button
//                 key={image.id}
//                 onClick={() => setSelectedImage(index)}
//                 className={`flex-shrink-0 w-16 h-16 rounded-lg overflow-hidden border-2 transition-all duration-300 ${
//                   index === selectedImage 
//                     ? 'border-green-500 scale-110' 
//                     : 'border-white border-opacity-50 hover:border-opacity-100'
//                 }`}
//               >
//                 <img
//                   src={image.src}
//                   alt={image.alt}
//                   className="w-full h-full object-cover"
//                 />
//               </button>
//             ))}
//           </div>
//         </div>
//       )}
//     </>
//   )
// }

// export default Gallery

'use client';

import { useState, useEffect } from 'react'
import { X, ChevronLeft, ChevronRight, Loader } from 'lucide-react'

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState<any>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [imageLoaded, setImageLoaded] = useState(false)
  const [isAnimating, setIsAnimating] = useState(false)

  const galleryImages = [
    {
      id: 1,
      src: "https://images.unsplash.com/photo-1587293852726-70cdb56c2866?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      alt: "Industrial Rice Processing Equipment",
      category: "Processing Equipment"
    },
    {
      id: 2,
      src: "https://images.unsplash.com/photo-1565793298595-6a879b1d9492?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      alt: "Factory Production Floor",
      category: "Production Floor"
    },
    {
      id: 3,
      src: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      alt: "Quality Control Station",
      category: "Quality Control"
    },
    {
      id: 4,
      src: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      alt: "Rice Sorting Machine",
      category: "Sorting Equipment"
    },
    {
      id: 5,
      src: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      alt: "Packaging Line",
      category: "Packaging"
    },
    {
      id: 6,
      src: "https://images.unsplash.com/photo-1565717107739-99af6aa4e7a3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      alt: "Advanced Processing Equipment",
      category: "Processing"
    },
    {
      id: 7,
      src: "https://images.unsplash.com/photo-1581092334651-ddf26d9a09d0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      alt: "Storage Facility",
      category: "Storage"
    },
    {
      id: 8,
      src: "https://images.unsplash.com/photo-1586528116493-a029325540fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      alt: "Factory Overview",
      category: "Facility Overview"
    },
    {
      id: 9,
      src: "https://images.unsplash.com/photo-1581092162384-8987c1d64926?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      alt: "Aerial View of Factory",
      category: "Aerial View"
    }
  ]

  const openModal = (index : any) => {
    setIsLoading(true)
    setImageLoaded(false)
    setSelectedImage(index)
    setIsModalOpen(true)
    setIsAnimating(true)
    setTimeout(() => setIsAnimating(false), 300)
  }

  const closeModal = () => {
    setIsAnimating(true)
    setTimeout(() => {
      setIsModalOpen(false)
      setSelectedImage(null)
      setIsLoading(false)
      setImageLoaded(false)
      setIsAnimating(false)
    }, 300)
  }

  const nextImage = () => {
    if (selectedImage !== null && !isAnimating) {
      setIsAnimating(true)
      setImageLoaded(false)
      setTimeout(() => {
        setSelectedImage((selectedImage + 1) % galleryImages.length)
        setIsAnimating(false)
      }, 200)
    }
  }

  const prevImage = () => {
    if (selectedImage !== null && !isAnimating) {
      setIsAnimating(true)
      setImageLoaded(false)
      setTimeout(() => {
        setSelectedImage((selectedImage - 1 + galleryImages.length) % galleryImages.length)
        setIsAnimating(false)
      }, 200)
    }
  }

  const handleImageLoad = () => {
    setIsLoading(false)
    setImageLoaded(true)
  }

  // Handle keyboard navigation
  useEffect(() => {
    const handleKeyDown = (event : any) => {
      if (isModalOpen && !isAnimating) {
        switch (event.key) {
          case 'Escape':
            closeModal()
            break
          case 'ArrowRight':
            nextImage()
            break
          case 'ArrowLeft':
            prevImage()
            break
          default:
            break
        }
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isModalOpen, selectedImage, isAnimating])

  // Prevent body scroll when modal is open
  useEffect(() => {
    if (isModalOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }

    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [isModalOpen])

  return (
    <>
      <section className="py-16 md:py-24 bg-gray-50 min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header with entrance animation */}
          <div className="text-center mb-16 opacity-0 animate-fadeInUp">
            <div className="relative inline-block">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 relative">
                FACTORY GALLERY
                <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-24 h-1 bg-green-600 rounded-full opacity-0 animate-slideInFromCenter"></div>
              </h2>
            </div>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto opacity-0 animate-fadeInUp" style={{animationDelay: '0.2s', animationFillMode: 'forwards'}}>
              Take a virtual tour of our state-of-the-art processing facilities and see how we maintain 
              the highest standards of quality in rice processing and packaging.
            </p>
           
          </div>

          {/* Gallery Grid with staggered animation */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {galleryImages.map((image, index) => (
              <div
                key={image.id}
                className="relative group cursor-pointer overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3 opacity-0 animate-fadeInUp"
                style={{
                  animationDelay: `${index * 0.1}s`, 
                  animationFillMode: 'forwards'
                }}
                onClick={() => openModal(index)}
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="w-full h-full object-cover group-hover:scale-125 transition-transform duration-700 ease-out"
                  />
                  
                  {/* Animated overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500">
                    <div className="absolute inset-0 bg-green-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                  </div>

                  {/* Enhanced hover content */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-4 group-hover:translate-y-0">
                    <div className="text-center">
                      <div className="bg-white/90 backdrop-blur-sm rounded-full p-4 inline-block mb-3 transform scale-75 group-hover:scale-100 transition-transform duration-300">
                        <svg className="w-8 h-8 text-green-600 animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                        </svg>
                      </div>
                      <p className="text-white font-bold text-lg mb-1 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500">View Gallery</p>
                      <p className="text-white/80 font-medium text-sm transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500" style={{transitionDelay: '0.1s'}}>{image.category}</p>
                    </div>
                  </div>

                  {/* Floating particles effect */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-1000 pointer-events-none">
                    {[...Array(6)].map((_, i) => (
                      <div
                        key={i}
                        className="absolute w-2 h-2 bg-green-400 rounded-full animate-float"
                        style={{
                          left: `${20 + i * 12}%`,
                          top: `${30 + (i % 2) * 20}%`,
                          animationDelay: `${i * 0.3}s`,
                          animationDuration: '3s'
                        }}
                      />
                    ))}
                  </div>
                </div>


                {/* Shimmer effect */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700">
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent transform -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced Modal */}
      {isModalOpen && selectedImage !== null && (
        <div className={`fixed inset-0 z-50 flex items-center justify-center bg-black/70  p-4 transition-all duration-300 ${
          isAnimating ? 'opacity-0 scale-95' : 'opacity-100 scale-100'
        }`}>
          
          {/* Loading spinner */}
          {isLoading && (
            <div className="absolute inset-0 flex items-center justify-center z-70">
              <div className="bg-white/10 backdrop-blur-md rounded-full p-6">
                <Loader size={32} className="text-green-500 animate-spin" />
              </div>
            </div>
          )}

          {/* Enhanced close button */}
          <button
            onClick={closeModal}
            className="absolute top-6 right-6 z-60 bg-white/20 hover:bg-white/30 text-white rounded-full p-3 transition-all duration-300 transform hover:scale-110 hover:rotate-90 backdrop-blur-sm"
            aria-label="Close modal"
          >
            <X size={24} />
          </button>

          {/* Enhanced navigation buttons */}
          <button
            onClick={prevImage}
            disabled={isAnimating}
            className="absolute left-6 top-1/2 transform -translate-y-1/2 z-60 bg-white/20 hover:bg-white/30 text-white rounded-full p-4 transition-all duration-300 hover:scale-125 backdrop-blur-sm disabled:opacity-50 disabled:cursor-not-allowed group"
            aria-label="Previous image"
          >
            <ChevronLeft size={28} className="transform group-hover:-translate-x-1 transition-transform duration-300" />
          </button>

          <button
            onClick={nextImage}
            disabled={isAnimating}
            className="absolute right-6 top-1/2 transform -translate-y-1/2 z-60 bg-white/20 hover:bg-white/30 text-white rounded-full p-4 transition-all duration-300 hover:scale-125 backdrop-blur-sm disabled:opacity-50 disabled:cursor-not-allowed group"
            aria-label="Next image"
          >
            <ChevronRight size={28} className="transform group-hover:translate-x-1 transition-transform duration-300" />
          </button>

          {/* Image Container with enhanced animations */}
          <div className="relative max-w-6xl max-h-[85vh] w-full flex items-center justify-center">
            <div className={`relative w-full h-full transition-all duration-500 transform ${
              imageLoaded && !isAnimating ? 'scale-100 opacity-100' : 'scale-95 opacity-50'
            }`}>
              <img
                src={galleryImages[selectedImage].src}
                alt={galleryImages[selectedImage].alt}
                className="object-contain max-w-full max-h-full rounded-xl shadow-2xl"
                style={{ maxHeight: '85vh', maxWidth: '90vw' , width: "100%" }}
                onLoad={handleImageLoad}
              />
              
            </div>
          </div>

          {/* Enhanced image info */}
          <div className={`absolute bottom-6 left-1/2 transform -translate-x-1/2 transition-all duration-500 ${
            imageLoaded ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
          }`}>
            <div className="bg-black/60 text-white px-8 py-4 rounded-2xl backdrop-blur-md border border-white/10">
              <p className="text-lg font-bold mb-2 text-green-300">{galleryImages[selectedImage].category}</p>
              <p className="text-sm opacity-80 text-center">
                {selectedImage + 1} of {galleryImages.length}
              </p>
            </div>
          </div>

          {/* Enhanced thumbnail navigation */}
          <div className={`absolute bottom-24 left-1/2 transform -translate-x-1/2 transition-all duration-700 ${
            imageLoaded ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
          }`}>
            <div className="flex space-x-3 max-w-2xl overflow-x-auto pb-2 px-4">
              {galleryImages.map((image, index) => (
                <button
                  key={image.id}
                  onClick={() => !isAnimating && openModal(index)}
                  className={`flex-shrink-0 w-20 h-20 rounded-xl overflow-hidden border-4 transition-all duration-300 transform hover:scale-110 relative ${
                    index === selectedImage 
                      ? 'border-green-400 scale-110 shadow-lg shadow-green-400/50' 
                      : 'border-white/30 hover:border-white/60'
                  }`}
                >
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="w-full h-full object-cover"
                  />
                  {index === selectedImage && (
                    <div className="absolute inset-0 bg-green-400/20 flex items-center justify-center">
                      <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Enhanced CSS Animations */}
      <style jsx>{`
        @keyframes fadeInUp {
          from { 
            opacity: 0; 
            transform: translateY(30px); 
          }
          to { 
            opacity: 1; 
            transform: translateY(0); 
          }
        }
        
        @keyframes slideInFromCenter {
          from { 
            width: 0; 
          }
          to { 
            width: 6rem; 
          }
        }
        
        @keyframes float {
          0%, 100% { 
            transform: translateY(0px) rotate(0deg); 
            opacity: 0.7;
          }
          33% { 
            transform: translateY(-20px) rotate(120deg); 
            opacity: 1;
          }
          66% { 
            transform: translateY(-10px) rotate(240deg); 
            opacity: 0.8;
          }
        }
        
        .animate-fadeInUp {
          animation: fadeInUp 0.8s ease-out both;
        }
        
        .animate-slideInFromCenter {
          animation: slideInFromCenter 1s ease-out 0.5s both;
        }
        
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
      `}</style>
    </>
  )
}

export default Gallery