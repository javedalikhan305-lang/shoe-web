import React, { useState } from 'react'
import { Link } from 'react-router-dom'

const Adidas = () => {

  // simple quantity state
  const [count, setCount] = useState(1)

  const increase = () => {
    setCount(count + 1)
  }

  const decrease = () => {
    if (count > 1) {
      setCount(count - 1)
    }
  }

  return (
    <>
      {/* Top Section */}
      <div className='flex flex-col mt-20 md:flex-row justify-between p-4 md:p-8 gap-6'>

        <div className='bg-gray-300 px-6 md:px-30 rounded-2xl py-10 flex justify-center'>
          <img
            className='h-40 md:h-60 w-full max-w-md'
            src="https://shoe-figma-file.vercel.app/assets/main-1-CuSIfQgk.png"
            alt=""
          />
        </div>

        <div className='py-4 w-full px-2 md:px-8'>
          <h1 className='font-semibold text-xl md:text-2xl'>adidas</h1>
          <p className='mt-2'>DAILY 3.0 SHOES</p>
          <h1 className='font-bold text-lg'>$98.99</h1>

          <h1 className='font-bold text-sm my-2'>Quantity</h1>

          {/* Quantity Buttons */}
          <div className='flex items-center my-4'>
            <button onClick={decrease} className='border px-3 py-1'>-</button>
            <h1 className='mx-4'>{count}</h1>
            <button onClick={increase} className='border px-3 py-1'>+</button>
          </div>

          <button className='bg-black py-2 my-5 rounded text-white text-lg w-full'>
           <Link to={`/yourbag`} className='w-full p-20 '>
              Add to Cart
           </Link>
          </button>
        </div>
      </div>

      {/* Description Section */}
      <div className='flex flex-col md:flex-row p-4 md:p-6 gap-6'>

        <div className='p-2'>
          <h1 className='text-xl md:text-2xl font-bold my-2'>Description</h1>

          <p className='max-w-xl text-gray-700'>
            Energize your look with a fresh take on heritage adidas style. The adidas Daily 3.0 Shoes cut a classic profile with a modern suede upper.
          </p>

          <ul className='px-4 text-gray-700 my-4'>
            <li className='list-disc'>Regular fit</li>
            <li className='list-disc'>Lace closure</li>
            <li className='list-disc'>Rubber outsole with vulcanized look</li>
            <li className='list-disc'>Imported</li>
          </ul>
        </div>

        <div className='bg-gray-300 px-10 md:px-20 rounded-2xl flex justify-center'>
          <img
            className='h-48 md:h-70'
            src="https://shoe-figma-file.vercel.app/assets/main-2-CCRqRZED.png"
            alt=""
          />
        </div>

      </div>
    </>
  )
}

export default Adidas
