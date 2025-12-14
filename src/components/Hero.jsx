import React from 'react'
import home from '../assets/images/home.png'


function Hero() {
  return (
    <div className='bg-slate-600 '>
        <div className='lg:h-[700px] mx-auto h-screen flex md:flex-row items-center justify-center gap-10'>
            <div className='text-4xl mt-10 md:mt-0 md:text-6xl text-gray-300 font-extrabold'>
                <h1>explore our courses</h1>
            </div>
            <div>
                <img src={home} alt="" />
            </div>

        </div>

     
    </div>
  )
}

export default Hero