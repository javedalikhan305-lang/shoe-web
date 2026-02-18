import React from 'react'
import { Link } from 'react-router-dom'

const Product = () => {
    return (
        <div className='px-4  md:px-6 py-10 md:py-15'>

            <h1 className='text-2xl md:text-3xl font-bold py-6 md:py-8 px-2 md:px-5'>
                Explore our latest drops
            </h1>

            <div className='flex flex-wrap gap-6 p-2 md:p-5 items-center justify-center md:justify-between'>

                {/* Card 1 */}
<div className='w-full rounded-md sm:w-[45%] lg:w-[22%] transition-shadow duration-300 hover:shadow-xl'>
    <Link to={`/adidas`} className=''>
        <img className='w-full h-auto' src="https://shoe-figma-file.vercel.app/assets/product-1-DaN62YCD.png" alt="" />
    </Link>
    <div className='p-2'>
        <h1 className='font-bold'>Off-White</h1>
        <p>Out Of Office "Ooo" sneakers</p>
        <h1 className='font-bold my-2'>$775</h1>
    </div>
</div>

{/* Card 2 */}
<div className=' w-full rounded-md sm:w-[45%] lg:w-[22%] transition-shadow duration-300 hover:shadow-xl'>
    <Link to={`/adidas`} className=''>
        <img className='w-full h-auto' src="https://shoe-figma-file.vercel.app/assets/product-2-B6d5j0dm.png" alt="" />
    </Link>
    <div className='p-2'>
        <h1 className='font-bold'>Nike</h1>
        <p>Nike Air Force Premium</p>
        <h1 className='font-bold my-2'>$200</h1>
    </div>
</div>

{/* Card 3 */}
<div className=' w-full rounded-md sm:w-[45%] lg:w-[22%] transition-shadow duration-300 hover:shadow-xl'>
    <Link to={`/adidas`} className=''>
        <img className='w-full h-auto' src="https://shoe-figma-file.vercel.app/assets/product-3-DTiU25Ol.png" alt="" />
    </Link>
    <div className='p-2'>
        <h1 className='font-bold'>Nike</h1>
        <p>Nike Air Force Premium</p>
        <h1 className='font-bold my-2'>$98.23</h1>
    </div>
</div>

{/* Card 4 */}
<div className=' w-full rounded-md sm:w-[45%] lg:w-[22%] transition-shadow duration-300 hover:shadow-xl'>
    <Link to={`/adidas`} className=''>
        <img className='w-full h-auto' src="https://shoe-figma-file.vercel.app/assets/product-4-ACAyfDLU.png" alt="" />
    </Link>
    <div className='p-2'>
        <h1 className='font-bold'>adidas</h1>
        <p>DAILY 3.0 SHOES</p>
        <h1 className='font-bold my-2'>$98.99</h1>
    </div>
</div>


            </div>
        </div>
    )
}

export default Product
