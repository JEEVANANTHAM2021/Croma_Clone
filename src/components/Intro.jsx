import React from 'react'
import {useState, useEffect} from 'react';

function Intro() {

  const images = [
    '/assets/banner.png',
    '/assets/intro_iphone_16.png',
    '/assets/intro_Pixel_24.png',
    
  ];
  
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
         setIndex((prev) => (prev + 1) % images.length);
    }, 3000) 
    return () => clearInterval(timer);
    }, [images.length]);

  return (
    <main class='main-container w-screen h-auto'>
      <div className='container mt-3'>
        <p class ='top-title-tag'>categories - Mobile Phone</p>
      </div>
      <div className='container mt-3'>
        <h1 class='page-title'>Mobile Phones</h1>
      </div>
{/*Image container */ }
      <div className='container relative w-screen h-[400px] overflow-hidden'>
        {images.map((src, i) => (
          <img key={i} src={src} alt={`slice-${i}`}
          class={`abosulte inset-0 w-full h-full object-contain transition-opacity duration-1000 
            ${i === index ? "opacity-100":"opacity-0"}`}
          />
           ))}
{/*Dots */}
       <div className='absoulte bottom-5 w-screen flex justify-center space=x=2'>
        {images.map((_, i) => (
          <button key={i} onClick={() => setIndex(i)}
          className={`w-3 h-3 rounded-full ${i === index ? "bg-white" : "bg-gray-400"}`}
          />
        ))}
       </div>
      </div>  
    </main>
  );
}
export default Intro;