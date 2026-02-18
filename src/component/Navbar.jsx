import React from 'react'
import { CiShoppingCart } from "react-icons/ci";
import { Link } from 'react-router-dom';

const Navbar = () => {
    return (
        <div className='fixed top-0 left-0 w-full z-50 bg-white flex items-center justify-between px-4 md:px-10 py-2 border border-gray-300'>

            {/* Logo Section */}
            <div className='flex items-center'>
                <img
                    className='h-7 md:h-8 m-2'
                    src="https://shoe-figma-file.vercel.app/assets/logo-CNgyYBPp.png"
                    alt=""
                />
                <h1 className='font-semibold text-base md:text-lg'>SUN CO.</h1>
            </div>

            {/* Cart Button */}
            <Link to={`/yourbag`} className='flex items-center border-gray-900 border-2 p-1.5 rounded-md px-3 md:px-4 gap-2 hover:border-amber-300'>
                <h1 className='text-xl md:text-2xl font-bold'>
                    <CiShoppingCart className='text-xl md:text-2xl font-bold' />
                </h1>
                <button className='font-bold text-sm md:text-lg'>
                    View Cart
                </button>
            </Link>

        </div>
    )
}

export default Navbar
