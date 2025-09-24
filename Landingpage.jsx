import { motion } from 'framer-motion'
import React from 'react'

const Landingpage = () => {
  return (
    <div data-scroll data-scroll-speed="-.3" className="w-full h-screen bg-zinc-900 text-white pt-1">
      <div className="textstructure mt-20 px-20">
        
        {/* Headings */}
        {["WE CREATE","EYE-OPENING","PRESENTATION"].map((item, index) => (
          <div 
            key={index} 
            className='masker font-["Founders_Grotesk_Condensed"]'
          >
            <div className="w-fit flex items-center">
              {index === 1 && (
                <motion.div  
                  initial={{ width: 0 }} 
                  animate={{ width: "8vw" }} 
                  transition={{ duration: 1, ease: [0.76,0,0.24,1] }}
                  className="mr-[1vw] w-[8vw] h-[4.7vw] relative rounded-md overflow-hidden"
                >
                  <img 
                    src="https://ochi.design/wp-content/uploads/2022/04/content-image01.jpg"
                    className="w-full h-full object-cover"
                    alt="highlight"
                  />
                </motion.div>
              )}
              <h1 className="text-[8vw] leading-[7vw] tracking-tighter font-semibold uppercase">
                {item}
              </h1>
            </div>
          </div>
        ))}

        {/* Bottom Section */}
        <div className="border-t border-zinc-800 mt-32 flex justify-between items-center py-5 px-20 uppercase">
          <div className="flex gap-[50px]">
            {["For public and private companies","From the first pitch to IPO"].map((item, index) => (
              <p key={index} className="text-md font-light tracking-tight leading-none">
                {item}
              </p>
            ))}
          </div>

          <div className="start flex items-center gap-3">
            <div className="px-5 py-2 border-2 border-zinc-500 rounded-full text-sm capitalize cursor-pointer hover:bg-zinc-800 transition">
              Start the Project
            </div>
            <div className="w-3 h-3 bg-zinc-500 rounded-full"></div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Landingpage
