import React from 'react'
import Logo from './assets/logo.png'
import { FaFacebookF } from "react-icons/fa";
import { FiTwitter } from "react-icons/fi";
import { FaYoutube } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaAmazon } from "react-icons/fa";

function Footer() {
  return (
    <>
      
      <div className='max-w-[1536px] mx-auto pt-20 px-5'>
        <div className='grid xl:grid-cols-5 lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-5'>
          <div className='flex flex-col gap-10'>
            <div><img src={Logo} alt="logo" /></div>
            <div className='flex items-center gap-3'>
              <span className='border border-[#efefef] hover:bg-[#efefef] duration-300 cursor-pointer rounded-[5px] w-10 h-10 flex justify-center items-center'><FaFacebookF className='text-[#747474] text-[13px]'  /></span>
              <span className='border border-[#efefef] hover:bg-[#efefef] duration-300 cursor-pointer rounded-[5px] w-10 h-10 flex justify-center items-center'><FiTwitter  className='text-[#747474] text-[13px]' /></span>
              <span className='border border-[#efefef] hover:bg-[#efefef] duration-300 cursor-pointer rounded-[5px] w-10 h-10 flex justify-center items-center'><FaYoutube className='text-[#747474] text-[13px]' /></span>
              <span className='border border-[#efefef] hover:bg-[#efefef] duration-300 cursor-pointer rounded-[5px] w-10 h-10 flex justify-center items-center'><FaInstagram  className='text-[#747474] text-[13px]' /></span>
              <span className='border border-[#efefef] hover:bg-[#efefef] duration-300 cursor-pointer rounded-[5px] w-10 h-10 flex justify-center items-center'><FaAmazon  className='text-[#747474] text-[13px]' /></span>
            </div>
          </div>
          <div className='flex flex-col gap-2'>
            <h6 className='text-xl text-[#222222] font-semibold'>Ultras</h6>
            <ul className='flex flex-col gap-2 text-[#747474] text-[17px]'>
              <li className='cursor-pointer'>About us</li>
              <li className='cursor-pointer'>Conditions </li>
              <li className='cursor-pointer'>Our Journals</li>
              <li className='cursor-pointer'>Careers</li>
              <li className='cursor-pointer'>Affiliate Programme</li>
              <li className='cursor-pointer'>Ultras Press</li>
            </ul>
          </div>
          <div className='flex flex-col gap-2'>
            <h6 className='text-xl text-[#222222] font-semibold'>Customer Service</h6>
            <ul className='flex flex-col gap-2 text-[#747474] text-[17px]'>
              <li className='cursor-pointer'>FAQ</li>
              <li className='cursor-pointer'>Contact</li>
              <li className='cursor-pointer'>Privacy Policy</li>
              <li className='cursor-pointer'>Returns & Refunds</li>
              <li className='cursor-pointer'>Cookie Guidelines</li>
              <li className='cursor-pointer'>Delivery Information</li>
            </ul>
          </div>
          <div className='flex flex-col gap-2'>
            <h6 className='text-xl text-[#222222] font-semibold'>Customer Service</h6>
            <ul className='flex flex-col gap-2 text-[#747474] text-[17px]'>
              <li>FAQ</li>
              <li>Contact</li>
              <li>Privacy Policy</li>
              <li>Returns & Refunds</li>
              <li>Cookie Guidelines</li>
              <li>Delivery Information</li>
            </ul>
          </div>
          <div className='flex flex-col gap-2'>
            <h6 className='text-xl text-[#222222] font-semibold'>Subscribe Us</h6>
            <p className='text-[#747474] text-[17px]'>Subscribe to our newsletter to get updates about our grand offers.</p>
            <div className='flex'>
              <input className='border-0 rounded-l-[6px] bg-[#f8f8f8] p-2' type="text" placeholder='Email Address' />
              <button className='border-0 rounded-r-[6px] bg-black hover:bg-[#424649] duration-300 cursor-pointer text-white p-2'>Subscribe</button>
            </div>
          </div>
        </div>
        <div className='flex flex-col lg:flex-row justify-between gap-2 pt-20 pb-5 text-[#747474] text-[17px]'>
          <p>© 2023 Foodmart. All rights reserved.</p>
          <p>Free HTML Template by <span className='text-[#282828] hover:text-black duration-300 underline cursor-pointer'>TemplatesJungle</span> Distributed by <span className='text-[#282828] hover:text-black duration-300 underline cursor-pointer'>ThemeWagon</span></p>
        </div>
      </div>

    </>
  )
}

export default Footer
