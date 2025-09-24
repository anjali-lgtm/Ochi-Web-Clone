import React from 'react'
import { motion } from 'framer-motion'

const Marquee = () => {
  return (
    <div data-scroll data-scroll-speed=".1" data-scroll-section className="w-full h-[30vh] bg-[#004D43] flex items-center overflow-hidden text-white rounded-tr-3xl rounded-tl-3xl">
      <div className="flex pr-20 gap-5 whitespace-nowrap border-[1px] border-white py-10">
        <motion.h1
          initial={{ x: 0 }}
          animate={{ x: "-100%" }}
          transition={{ ease: "linear", repeat: Infinity, duration: 5 }}
          className='text-[8vw] leading-none font-semibold uppercase font-["Founders_Grotesk_X-Condensed  "]'
        >
          WE ARE OCHI
        </motion.h1>

        <motion.h1
          initial={{ x: 0 }}
          animate={{ x: "-100%" }}
          transition={{ ease: "linear", repeat: Infinity, duration: 5 }}
          className='text-[8vw] leading-none font-semibold uppercase font-["Founders_Grotesk_X-Condensed"]'
        >
          WE ARE OCHI
        </motion.h1>

        <motion.h1
          initial={{ x: 0 }}
          animate={{ x: "-100%" }}
          transition={{ ease: "linear", repeat: Infinity, duration: 5 }}
          className='text-[8vw] leading-none font-semibold uppercase font-["Founders_Grotesk_X-Condensed"]'
        >
          WE ARE OCHI
        </motion.h1>
      </div>
    </div>
  )
}

export default Marquee
