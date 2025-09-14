const Mission = () => {
  return (
    <section className="relative py-20 md:py-32 bg-green-700 text-white overflow-hidden ">
      {/* Background Pattern/Texture */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Cpath d='m36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-stretch">
          
          {/* Mission Card */}
          <div className="relative group h-full">
            <div className="border-4 border-yellow-400 p-8 md:p-12 bg-green-700/50 backdrop-blur-sm hover:bg-green-600/50 transition-all duration-500 group-hover:shadow-2xl h-full flex flex-col">
              {/* Decorative corners */}
              <div className="absolute top-0 left-0 w-6 h-6 border-t-4 border-l-4 border-yellow-400" style={{marginTop: '-2px', marginLeft: '-2px'}}></div>
              <div className="absolute top-0 right-0 w-6 h-6 border-t-4 border-r-4 border-yellow-400" style={{marginTop: '-2px', marginRight: '-2px'}}></div>
              <div className="absolute bottom-0 left-0 w-6 h-6 border-b-4 border-l-4 border-yellow-400" style={{marginBottom: '-2px', marginLeft: '-2px'}}></div>
              <div className="absolute bottom-0 right-0 w-6 h-6 border-b-4 border-r-4 border-yellow-400" style={{marginBottom: '-2px', marginRight: '-2px'}}></div>
              
              <div className="text-center flex-1 flex flex-col justify-center">
                <p className="text-sm text-yellow-400 mb-2 tracking-widest font-medium">OUR</p>
                <div className="w-12 h-0.5 bg-yellow-400 mx-auto mb-6"></div>
                <h2 className="text-4xl md:text-5xl font-bold mb-8 tracking-wide">
                  MISSION
                </h2>
                <p className="text-base md:text-lg leading-relaxed text-white/90">
                  We process and supply premium quality rice, pink salt, kaalar spices, 
                  kaalar pickles, kaalar vermicelli, kaalar cooking oil under most hygienic 
                  conditions to our customers around the world. We use best technology available 
                  and a team of professionals to meet and exceed our customers requirements. 
                  We seek to perform better by developing our human resources & by continually 
                  improving our quality management system
                </p>
              </div>
            </div>
            
            {/* Glow effect */}
            <div className="absolute inset-0 border-4 border-yellow-400 opacity-0 group-hover:opacity-30 blur-sm transition-opacity duration-500"></div>
          </div>

          {/* Vision Card */}
          <div className="relative group h-full">
            <div className="border-4 border-yellow-400 p-8 md:p-12 bg-green-700/50 backdrop-blur-sm hover:bg-green-600/50 transition-all duration-500 group-hover:shadow-2xl h-full flex flex-col">
              {/* Decorative corners */}
              <div className="absolute top-0 left-0 w-6 h-6 border-t-4 border-l-4 border-yellow-400" style={{marginTop: '-2px', marginLeft: '-2px'}}></div>
              <div className="absolute top-0 right-0 w-6 h-6 border-t-4 border-r-4 border-yellow-400" style={{marginTop: '-2px', marginRight: '-2px'}}></div>
              <div className="absolute bottom-0 left-0 w-6 h-6 border-b-4 border-l-4 border-yellow-400" style={{marginBottom: '-2px', marginLeft: '-2px'}}></div>
              <div className="absolute bottom-0 right-0 w-6 h-6 border-b-4 border-r-4 border-yellow-400" style={{marginBottom: '-2px', marginRight: '-2px'}}></div>
              
              <div className="text-center flex-1 flex flex-col justify-center">
                <p className="text-sm text-yellow-400 mb-2 tracking-widest font-medium">OUR</p>
                <div className="w-12 h-0.5 bg-yellow-400 mx-auto mb-6"></div>
                <h2 className="text-4xl md:text-5xl font-bold mb-8 tracking-wide">
                  VISION
                </h2>
                <p className="text-base md:text-lg leading-relaxed text-white/90">
                  To deliver pure, hygienic and delectable Products to consumers around 
                  the globe at competitive rates with consistency and timely.
                </p>
              </div>
            </div>
            
            {/* Glow effect */}
            <div className="absolute inset-0 border-4 border-yellow-400 opacity-0 group-hover:opacity-30 blur-sm transition-opacity duration-500"></div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Mission