import React from 'react'
import { FaInstagram } from "react-icons/fa";
import { CiTwitter } from "react-icons/ci";
import { FaYoutube } from "react-icons/fa";

const Footer = () => {
    return (
        <div className='bg-gray-900 flex flex-col md:flex-row items-center justify-between py-8 px-4 gap-4'>

            {/* Logo */}
            <div className='flex items-center text-white'>
                <img
                    className='h-8 m-2'
                    src="https://shoe-figma-file.vercel.app/assets/logo-CNgyYBPp.png"
                    alt=""
                />
                <h1 className='font-semibold text-lg'>SUN CO.</h1>
            </div>

            {/* Copyright */}
            <div className='text-center'>
                <h1 className='text-gray-400 text-sm'>
                    © 2023 dol-cards test task. All rights reserved
                </h1>
            </div>

            {/* Social Icons */}
            <div className='text-white text-2xl flex'>
                <h1 className='bg-gray-800 p-3 hover:bg-gray-600 rounded-full m-1'>
                    <FaInstagram />
                </h1>
                <h1 className='bg-gray-800 p-3 hover:bg-gray-600 rounded-full m-1'>
                    <CiTwitter />
                </h1>
                <h1 className='bg-gray-800 p-3 hover:bg-gray-600 rounded-full m-1'>
                    <FaYoutube />
                </h1>
            </div>

        </div>
    )
}

export default Footer
