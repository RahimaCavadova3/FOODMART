import React from "react";
import Logo from "./assets/logo.png";
import { FiSearch } from "react-icons/fi";
import { LuUserRound } from "react-icons/lu";
import { FaRegHeart } from "react-icons/fa";
import { MdArrowDropDown } from "react-icons/md";
import { SlBasket } from "react-icons/sl";
import { HiMiniBars3 } from "react-icons/hi2";

function Header() {
  return (
    <>

      <div className="flex flex-col sm:flex-row sm:gap-0 gap-3 justify-between items-center max-w-[1536px] mx-auto px-5 py-5">
        <img src={Logo} alt="logo" />
        <form className="hidden lg:flex items-center gap-3 border-0 bg-[#f8f8f8] rounded-[20px] py-2 px-3">
          <select className="text-[#747474] p-2 rounded-[6px]">
            <option>All Categories</option>
            <option>Groceries</option>
            <option>Drinks</option>
            <option>Chocolates</option>
          </select>
          <input
            className="w-72 p-2 rounded-[6px]"
            type="text"
            placeholder="Search for more than 20,000 products"
          />
          <FiSearch className="text-2xl text-[#747474]" />
        </form>
        <div className="hidden xl:flex flex-col text-right">
          <p className="text-[#595c5f]">For Support?</p>
          <h4 className="text-[#222222] text-xl font-semibold">
            +980-34984089
          </h4>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-10 h-10 flex justify-center items-center rounded-[50%] bg-[#f8f8f8] text-black text-xl">
            <LuUserRound />
          </span>
          <span className="w-10 h-10 flex justify-center items-center rounded-[50%] bg-[#f8f8f8] text-black text-xl">
            <FaRegHeart />
          </span>
          <span className="w-10 h-10 flex lg:hidden justify-center items-center rounded-[50%] bg-[#f8f8f8] text-black text-xl">
            <SlBasket />
          </span>
          <span className="w-10 h-10 flex lg:hidden justify-center items-center rounded-[50%] bg-[#f8f8f8] text-black text-xl">
            <FiSearch />
          </span>
        </div>
        <div className="hidden lg:flex flex-col text-right">
          <div className="flex items-center text-[#595c5f]">
            <button>Your Cart</button>
            <MdArrowDropDown className="text-2xl" />
          </div>
          <h4 className="text-[#222222] text-xl font-semibold">$1290.00</h4>
        </div>
      </div>

      <hr className="text-[#f7f7f7] border" />

      <div className="hidden lg:flex items-center gap-10 max-w-[1536px] mx-auto px-5 py-8">
        <form>
          <select className="p-2">
            <option>Shop by Departments</option>
            <option>Groceries</option>
            <option>Drinks</option>
            <option>Chocolates</option>
          </select>
        </form>
        <ul className="flex items-center gap-5">
          <li className="text-[#595c5f] hover:text-[#333333] cursor-pointer">
            Women
          </li>
          <li className="text-[#595c5f] hover:text-[#333333] cursor-pointer">
            Men
          </li>
          <li className="text-[#595c5f] hover:text-[#333333] cursor-pointer">
            Kids
          </li>
          <li className="text-[#595c5f] hover:text-[#333333] cursor-pointer">
            Accessories
          </li>
          <div className="flex items-center text-[#595c5f] hover:text-[#333333] cursor-pointer">
            <li>
              Pages
            </li>
            <MdArrowDropDown className="text-2xl" />
          </div>
          <li className="text-[#595c5f] hover:text-[#333333] cursor-pointer">
            Brand
          </li>
          <li className="text-[#595c5f] hover:text-[#333333] cursor-pointer">
            Sale
          </li>
          <li className="text-[#595c5f] hover:text-[#333333] cursor-pointer">
            Blog
          </li>
        </ul>
      </div>

      <HiMiniBars3 className="border border-[#d9d9d9] text-[#595c5f] rounded-[10px] w-14 h-10 p-1 lg:hidden flex mx-auto sm:mx-5 my-8" />
    
    </>
  );
}

export default Header;
