import React from 'react'

const About = () => {
  return (
    <div className='w-full p-20 bg-[#CDEA68] rounded-tl-3xl rounded-tr-3xl text-black'>
      <h1 className='font-["Founders_Grotesk_X-Condensed"] text-[3vw] leading-[4vw] tracking-tight'>
        We craft category-defining presentations, brand identities, and digital experiences that drive funding, sales, and market leadership.
      </h1>

      <div className='w-full border-t-[1px] border-[#a1b562] mt-20 pt-10 flex gap-10'>
        {/* Left Section */}
        <div className='w-1/2'>
          <h1 className='text-7xl'>Our Approach</h1>
          <button className='flex gap-10 items-center px-10 py-6 mt-10 bg-zinc-900 rounded-full text-white capitalize'>
            Read more
            <div className='w-3 h-3 bg-zinc-100 rounded-full'></div>
          </button>
          <p className='pt-10 text-2xl text-semibold'>
            We don't just make slides. We shape strategy, storytelling, design scalable brand systems, and build presentations that make people say: "I want in!"

            Our clients make the world go round – from deep tech, aerospace and robotics to music festivals and Michelin-starred restaurants.

            Since 2019, we've been the go-to partner for Yahoo, Medallia, Uber, Lexus, Salience Labs, Trawa and AllThingsGo.</p>
        </div>

        {/* Right Section */}
        <div className='w-1/2 h-[70vh] rounded-3xl pt-20 overflow-hidden'>
          <img 
            src='/Homepage-Photo-1326x939.jpg' 
            alt='Our Approach' 
            className='w-full h-full object-cover rounded-3xl'
          />
         
        </div>
      </div>
    </div>
  )
}

export default About
