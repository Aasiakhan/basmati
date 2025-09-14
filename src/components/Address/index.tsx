'use client'

import React, { useEffect, useRef } from 'react'
import { MapPin, Phone, Mail } from 'lucide-react'

// Define types for our data
interface Location {
  name: string
  address: string
}

interface ContactInfo {
  phones: string[]
  email: string
}

interface SocialLink {
  name: string
  icon: string
  url: string
  bgColor: string
}

const Address: React.FC = () => {
  const mapRef = useRef<HTMLDivElement>(null)

  // Dummy data
  const locations: Location[] = [
    {
      name: "Processing Plant",
      address: "Plot No. 220 - 222, Street No. 1, Industrial Area, Sector I-10 / 3 Islamabad - Pakistan"
    },
    {
      name: "Husking Plant", 
      address: "10 KM, Old G.T Road, Gojra, Gujarat - Pakistan"
    }
  ]

  const contactInfo: ContactInfo = {
    phones: ["+92 51 4443569", "+92 333 8402726", "+92 336 4440860"],
    email: "sales@barkatrice.com"
  }

  const socialLinks: SocialLink[] = [
    { name: "Facebook", icon: "📘", url: "#", bgColor: "bg-blue-600" },
    { name: "LinkedIn", icon: "💼", url: "#", bgColor: "bg-blue-700" },
    { name: "Twitter", icon: "🐦", url: "#", bgColor: "bg-sky-500" },
    { name: "Instagram", icon: "📷", url: "#", bgColor: "bg-pink-600" },
    { name: "WhatsApp", icon: "💬", url: "#", bgColor: "bg-green-600" }
  ]

  // Initialize map
  useEffect(() => {
    let map: any = null
    
    const initializeMap = async () => {
      if (typeof window !== 'undefined' && mapRef.current) {
        try {
          // Load Leaflet dynamically
          const L = await import('leaflet')
          
          // Remove any existing map instance
          if (map) {
            map.remove()
          }
          
          // Clear the container
          mapRef.current.innerHTML = ''
          
          // Create map centered on Islamabad, Pakistan
          map = L.map(mapRef.current, {
            center: [33.6844, 73.0479], // Islamabad coordinates
            zoom: 11,
            zoomControl: true,
            scrollWheelZoom: true
          })

          // Add OpenStreetMap tiles
          L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '© OpenStreetMap contributors'
          }).addTo(map)

          // Custom marker icon
          const customIcon = L.divIcon({
            html: `
              <div style="
                background-color: #dc2626;
                width: 30px;
                height: 40px;
                border-radius: 50% 50% 50% 0;
                transform: rotate(-45deg);
                border: 3px solid white;
                box-shadow: 0 2px 10px rgba(0,0,0,0.3);
                display: flex;
                align-items: center;
                justify-content: center;
              ">
                <div style="
                  color: white;
                  transform: rotate(45deg);
                  font-weight: bold;
                  font-size: 16px;
                ">📍</div>
              </div>
            `,
            className: 'custom-marker',
            iconSize: [30, 40],
            iconAnchor: [15, 40]
          })

          // Add marker for Barkat Rice Mills
          const marker = L.marker([33.6844, 73.0479], { icon: customIcon }).addTo(map)
          
          // Add popup
          marker.bindPopup(`
            <div style="font-family: system-ui, -apple-system, sans-serif;">
              <strong style="color: #dc2626; font-size: 14px;">Barkat Rice Mills (Pvt.) Limited</strong><br>
              <small style="color: #666;">Processing Plant Location</small>
            </div>
          `)
        } catch (error) {
          console.error('Error loading map:', error)
          // Fallback content
          if (mapRef.current) {
            mapRef.current.innerHTML = `
              <div class="w-full h-full bg-gray-200 flex items-center justify-center text-gray-500">
                <div class="text-center">
                  <div class="text-2xl mb-2">🗺️</div>
                  <div>Map could not be loaded</div>
                </div>
              </div>
            `
          }
        }
      }
    }
    
    initializeMap()
    
    // Cleanup function
    return () => {
      if (map) {
        map.remove()
        map = null
      }
    }
  }, [])

  return (
    <div className="bg-white">
      {/* Main Container */}
      <div className="flex flex-col lg:flex-row min-h-[600px]">
        {/* Map Section */}
        <div className="lg:w-1/2 h-64 lg:h-auto relative">
          {/* <div ref={mapRef} className="w-full h-full" /> */}
          
          {/* Map Controls */}
          <div className="absolute top-4 right-4 bg-white rounded shadow-md">
            <button className="p-2 hover:bg-gray-50 border-b text-lg font-bold">+</button>
            <button className="p-2 hover:bg-gray-50 text-lg font-bold">−</button>
          </div>
          
          {/* View Larger Map Link */}
          <div className="absolute bottom-4 left-4">
            <a 
              href="#" 
              className="text-blue-600 text-sm hover:underline bg-white px-2 py-1 rounded shadow-sm"
            >
              View larger map
            </a>
          </div>
        </div>

        {/* Content Section */}
        <div className="lg:w-1/2 p-8 lg:p-12">
          <div className="max-w-md">
            {/* Header */}
            <div className="mb-8">
              <h2 className="text-2xl lg:text-3xl font-light text-gray-800 mb-2">
                Have a question or need more information?
              </h2>
              <p className="text-2xl lg:text-3xl font-light text-gray-800">
                Please contact us.
              </p>
            </div>

            {/* Our Location Section */}
            <div className="mb-8">
              <h3 className="text-lg font-medium text-gray-800 mb-4">Our Location</h3>
              
              {locations.map((location, index) => (
                <div key={index} className="flex items-start mb-4">
                  <div className="mr-3 mt-1">
                    <MapPin className="w-5 h-5 text-gray-600" />
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-800 mb-1">{location.name}</h4>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      {location.address}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* For Contact Section */}
            <div className="mb-8">
              <h3 className="text-lg font-medium text-gray-800 mb-4">For Contact</h3>
              
              <div className="flex items-start mb-4">
                <div className="mr-3 mt-1">
                  <Phone className="w-5 h-5 text-gray-600" />
                </div>
                <div>
                  <h4 className="font-medium text-gray-800 mb-1">Phone:</h4>
                  {contactInfo.phones.map((phone, index) => (
                    <p key={index} className="text-sm text-gray-600">{phone}</p>
                  ))}
                  <div className="mt-2">
                    <span className="text-sm text-gray-800 font-medium">Email: </span>
                    <a 
                      href={`mailto:${contactInfo.email}`}
                      className="text-sm text-blue-600 hover:underline"
                    >
                      {contactInfo.email}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Network Section */}
            <div>
              <h3 className="text-lg font-medium text-gray-800 mb-2">Social Network</h3>
              <p className="text-sm text-gray-600 mb-4">Stay in touch and follow us on social media.</p>
              
              <div className="flex space-x-3">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.url}
                    className={`w-10 h-10 ${social.bgColor} rounded-sm flex items-center justify-center text-white hover:opacity-90 transition-opacity`}
                    title={social.name}
                  >
                    <span className="text-lg">{social.icon}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Load Leaflet CSS */}
      <link
        rel="stylesheet"
        href="https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.css"
      />
    </div>
  )
}

export default Address;