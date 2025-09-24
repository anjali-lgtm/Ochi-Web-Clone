import React from 'react';

const Footer = () => {
  return (
    <div className="w-full h-screen bg-zinc-100 p-20 flex">
      {/* Left side */}
      <div className="w-1/2 flex flex-col justify-left m-0">
        <div className="heading">
          <h1 className="uppercase leading-none font-semibold text-[5vw]">Eye-</h1>
          <h1 className="uppercase leading-none font-semibold text-[5vw]">Opening</h1>
          
        </div>
      </div>

      {/* Right side (empty for now) */}
      <div className="w-1/2  flex flex-col justify-right">
        <h1 className="uppercase leading-none font-semibold text-[5vw]">Presentation</h1>
        <p>
            <a>M:

Home
Services
Our work
About us
Insights
Contact us
S:

Instagram
Behance
Facebook
Linkedin
L:

202-1965 W 4th Ave
Vancouver, Canada

30 Chukarina St
Lviv, Ukraine
E:

hello@ochi.design
© ochi design 2025. Legal Terms</a>
        </p>
      </div>
    </div>
  );
};

export default Footer;
