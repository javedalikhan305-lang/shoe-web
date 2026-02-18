import React from 'react'
import { FaArrowRight } from "react-icons/fa";
import Product from './Product';
import { Link } from 'react-router-dom';

const HeroSection = () => {
  return (
    <>
    <div className='bg-gray-200 flex  flex-col md:flex-row items-center justify-between px-4 md:px-10 py-12 md:py-22 gap-8'>

      {/* Text Section */}
      <div className='text-center md:text-left'>
        <h1 className='text-4xl md:text-6xl text-orange-500 font-bold my-3'>
          25% OFF
        </h1>

        <h2 className='font-bold text-4xl md:text-6xl my-2'>
          Summer Sale
        </h2>

        <p className='text-base md:text-lg my-3'>
          Discover our summer styles with discount
        </p>
      
        <Link to={`/adidas`} className='flex items-center justify-center md:justify-start bg-black py-3 md:py-4 px-4 md:px-5 font-semibold rounded-md my-6 md:my-8 hover:bg-gray-800'>
          <h1 className='text-white'>Shop Now</h1>
          <h1 className='mx-2 text-white'><FaArrowRight /></h1>
        </Link>
      </div>

      {/* Image Section */}
     <div className='flex justify-center'>
  <img
    className='w-94 md:w-96 transition-transform duration-300 ease-in-out hover:scale-110'
    src="https://shoe-figma-file.vercel.app/assets/shoes-DePB_5Wq.png"
    alt=""
  />
</div>

    </div>
     <Product/>
    </>
     
  )
}

export default HeroSection
