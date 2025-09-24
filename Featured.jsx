import { motion } from 'framer-motion'
import React from 'react'

function Featured  ()  {
  const cards = [useeAnimate(),useAnimate()];

  const handleHover= (index)=>{
    cards[index].start({})

  }
  
  return (
    <div data-scroll data-scroll-section className='w-full py-10 bg-zinc-900 text-white'>
      {/* Title */}
      <div className='w-full px-20 border-b-[1px] border-zinc-700 pb-20'>
        <h1 className='text-8xl font-["Founders_Grotesk_X-Condensed"] tracking-tight'>
          Featured Projects
        </h1>
      </div>

      {/* Cards Section */}
      <div className='px-20'>
        <div className='w-full flex gap-20 cards mt-10'>
          
          {/* Card 1 */}
          <motion.div onHoverStart={()=>handleHover} className="relative cardcontainer w-1/2 h-[75vh] group">
            <div onMouseMove={()=>setHovering(true)} onMouseLeave={()=>setHovering(false)} className="card w-full h-full overflow-hidden rounded-xl relative">
              {/* Text */}
              <h1 className='absolute left-10 top-1/2 -translate-y-1/2 text-[#CDEA68] font-["Founders_Grotesk_X-Condensed"] text-8xl font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-500'>
                <motion.span>FYDE</motion.span>
              </h1>
              {/* Image */}
              <img
                className="w-full h-full object-cover"
                src="https://ochi.design/wp-content/uploads/2025/02/Fyde_Front-1-1326x1101.png"
                alt="Project 1"
              />
            </div>
          </motion.div>

          {/* Card 2 */}
          <motion.div onHoverStart={()=>handleHover} className="relative cardcontainer w-1/2 h-[75vh] group">
            <div className="card w-full h-full overflow-hidden rounded-xl relative">
              {/* Text */}
              <h1 className='absolute right-10 top-1/2 -translate-y-1/2 text-[#CDEA68] font-["Founders_Grotesk_X-Condensed"] text-8xl font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-500'>
                VISE
              </h1>
              {/* Image */}
              <img
                className="w-full h-full object-cover"
                src="https://ochi.design/wp-content/uploads/2022/12/PB-Front-4-1326x1101.png"
                alt="Project 2"
              />
            </div>
          </motion.div>

        </div>
      </div>
    </div>
  )
}

export default Featured
