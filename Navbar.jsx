import React from 'react'

const Navbar = () => {
  return (
    <div className='w-full px-20 py-8 text-white flex justify-between items-center bg-zinc-900'>
      <div className='logo text-2xl font-bold'>Logo</div>
      <div className='links flex gap-10'>
        {["Services", "Our Work", "About us", "Insights" , "Contact"].map((item, index) => (
          <a 
            key={index} 
            href="#"
            className={`text-md font-semibold hover:text-blue-400 transition capitalize ${index === 4 && "ml-32"}`}
          >
            {item}
          </a>
        ))}
      </div>
    </div>
  )
}

export default Navbar
