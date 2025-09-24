import React, { useEffect, useState } from "react";

function Eyes() {
  const [angle, setAngle] = useState(0);

  useEffect(() => {
    const handleMouseMove = (e) => {
      const mouseX = e.clientX;
      const mouseY = e.clientY;

      const deltaX = mouseX - window.innerWidth / 2;
      const deltaY = mouseY - window.innerHeight / 2;

      const rad = Math.atan2(deltaY, deltaX); // angle in radians
      const deg = (rad * 180) / Math.PI;
      setAngle(deg);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div data-scroll data-scroll-speed=".7" className="eyes w-full h-screen overflow-hidden bg-zinc-100">
      <div className='relative w-full h-full bg-cover bg-center bg-[url("https://ochi.design/wp-content/uploads/2022/05/Top-Viewbbcbv-1-scaled.jpg")]'>
        
        {/* Eye container */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex gap-[5vw]">
          
          {/* Left Eye */}
          <div className="flex justify-center items-center w-[15vw] h-[15vw] rounded-full bg-white">
            <div className="relative flex justify-center items-center w-2/3 h-2/3 rounded-full bg-black">
              
              {/* White highlight on border */}
              <div
                className="absolute w-1/4 h-1/4 rounded-full bg-white"
                style={{
                  transform: `rotate(${angle}deg) translateX(120%)`, // 120% keeps it on the border
                }}
              ></div>
            </div>
          </div>

          {/* Right Eye */}
          <div className="flex justify-center items-center w-[15vw] h-[15vw] rounded-full bg-white">
            <div className="relative flex justify-center items-center w-2/3 h-2/3 rounded-full bg-black">
              
              {/* White highlight on border */}
              <div
                className="absolute w-1/4 h-1/4 rounded-full bg-white"
                style={{
                  transform: `rotate(${angle}deg) translateX(120%)`,
                }}
              ></div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Eyes;
