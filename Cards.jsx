import React from 'react'



const Cards = () => {
  return (
    <div className='w-full h-screen bg-zinc-100 flex gap-5 pt-10 px-32 items-center'>
      
      {/* Left big card */}
      <div className='cardcontainer w-2/3 h-[70vh]'>
        <div className='w-full h-full bg-[#004D43] rounded-xl flex justify-center items-center'>
          <img 
            src="public\Screenshot 2025-09-24 093636.png"
            className='w-40 h-1/3 object-contain'
          />
          

         
      </div>
 
        </div>
      {/* Right side cards */}
      <div className='flex flex-col gap-5 w-1/3 h-[70vh]'>
        
        {/* Top card */}
        <div className='w-full h-1/2 bg-black rounded-xl flex justify-center items-center'>
          <img 
            src="https://ochi.design/wp-content/uploads/2022/04/logo002.svg"
            alt="Logo 002"
            className='w-2/3 h-1/3 object-contain'
          />
        </div>

        {/* Bottom card */}
        <div className='w-full h-1/2 bg-black rounded-xl flex justify-center items-center'>
          <img 
            src="https://ochi.design/wp-content/uploads/2022/04/logo003.png"
            alt="Logo 003"
            className='w-2/3 h-1/3 object-contain'
          />
        </div>

      </div>
    </div>
  )
}

export default Cards
