import React from 'react'
import Product1 from './assets/product-thumb-1.png'
import Ad1 from './assets/ad-image-1.png'
import Ad2 from './assets/ad-image-2.png'
import { IoIosArrowBack } from "react-icons/io";
import { IoIosArrowForward } from "react-icons/io";
import { FaStar } from "react-icons/fa";
import { FiMinus } from "react-icons/fi";
import { FiPlus } from "react-icons/fi";
import Banana from './assets/thumb-bananas.png'
import Biscuits from './assets/thumb-biscuits.png'
import Cucumber from './assets/thumb-cucumber.png'
import Milk from './assets/thumb-milk.png'
import { FaRegHeart } from "react-icons/fa";
import Ad3 from './assets/ad-image-3.png'
import Ad4 from './assets/ad-image-4.png'
import { FaArrowRight } from "react-icons/fa6";
import { BiCalendarWeek } from "react-icons/bi";
import { CiFolderOn } from "react-icons/ci";
import Post1 from './assets/post-thumb-1.jpg'
import Post2 from './assets/post-thumb-2.jpg'
import Post3 from './assets/post-thumb-3.jpg'
import Phone from './assets/phone.png'
import AppStore from './assets/app-store.jpg'
import GooglePlay from './assets/google-play.jpg'
import { SlBasket } from "react-icons/sl";
import { MdOutlineSecurity } from "react-icons/md";
import { TbBuildingStore } from "react-icons/tb";
import { LuMessageCircleHeart } from "react-icons/lu";
import { SlPresent } from "react-icons/sl";

function Index() {
  return (
    <>
      {/* Fresh Smoothie & Summer Juice */}

      <div className="bg-[url(./assets/background-pattern.jpg)] bg-center bg-cover">
        <div className="flex flex-col lg:flex-row justify-between gap-8 max-w-[1536px] mx-auto px-5 py-5">
          <div className="flex flex-col lg:flex-row items-center gap-5 bg-[#e6f3fa] rounded-xl p-10 lg:w-[60%]">
            <div className="flex flex-col gap-8 lg:w-[60%]">
              <h4 className="text-3xl text-[#ffc43f] font-seimbold">
                100% natural
              </h4>
              <h1 className="xl:text-6xl lg:text-5xl text-4xl text-[#222222] font-semibold">
                Fresh Smoothie & Summer Juice
              </h1>
              <p className="text-[#747474]">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                Dignissim massa diam elementum.
              </p>
              <button className="border border-[#212529] hover:bg-[#212529] hover:text-white duration-300 cursor-pointer w-36 p-4 rounded-[5px]">
                SHOP NOW
              </button>
            </div>
            <div className="lg:w-[40%]">
              <img src={Product1} alt="product" />
            </div>
          </div>
          <div className="flex flex-col gap-8 lg:w-[40%]">
            <div className="relative flex justify-between items-center bg-[#eef5e5] rounded-xl">
              <div className="w-[50%] flex flex-col gap-5 p-10">
                <h4 className="text-3xl text-[#222222]">20% off</h4>
                <div className="flex items-center gap-3">
                  <hr className="border-b border-[#111111] w-20" />
                  <p className="text-[#111111] text-[15px]">Sale</p>
                </div>
                <h2 className="md:text-4xl text-3xl text-[#222222] font-semibold">
                  Fruits & Vegetables
                </h2>
                <div className="flex items-center gap-1 text-[#747474] cursor-pointer">
                  <a>Shop Collection</a>
                  <FaArrowRight className="text-[15px]" />
                </div>
              </div>
              <div className="absolute w-[50%] right-0 bottom-0 pt-10">
                <img src={Ad1} alt="image" />
              </div>
            </div>
            <div className="relative flex justify-between items-center bg-[#f9ebe7] rounded-xl">
              <div className="w-[50%] flex flex-col gap-5 p-10">
                <h4 className="text-3xl text-[#222222]">15% off</h4>
                <div className="flex items-center gap-3">
                  <hr className="border-b border-[#111111] w-20" />
                  <p className="text-[#111111] text-[15px]">Sale</p>
                </div>
                <h2 className="md:text-4xl text-3xl text-[#222222] font-semibold">
                  Baked Products
                </h2>
                <div className="flex items-center gap-1 text-[#747474] cursor-pointer">
                  <a>Shop Collection</a>
                  <FaArrowRight className="text-[15px]" />
                </div>
              </div>
              <div className="absolute w-[50%] right-0 bottom-0 pt-10">
                <img src={Ad2} alt="image" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Fresh Smoothie & Summer Juice */}

      {/* Trending Products */}

      <div className="max-w-[1536px] mx-auto px-5 pt-30 pb-20">
        <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3">
          <h4 className="text-3xl text-[#222222] font-semibold">
            Trending Products
          </h4>
          <ul className="flex items-center gap-5">
            <li className="text-[#555555] hover:text-[#111111] duration-300 cursor-pointer text-[18px]">
              ALL
            </li>
            <li className="text-[#555555] hover:text-[#111111] duration-300 cursor-pointer text-[18px]">
              Fruits & Veges
            </li>
            <li className="text-[#555555] hover:text-[#111111] duration-300 cursor-pointer text-[18px]">
              Juices
            </li>
          </ul>
        </div>

        <hr className="border border-[#f7f7f7] mt-5 mb-15" />

        <div className="grid xl:grid-cols-5 lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-5">
          <div className="border-0 shadow hover:shadow-2xl duration-300 cursor-pointer rounded-2xl">
            <div className="relative bg-[#f9f9f9] h-56 rounded-xl m-5">
              <img className="mx-auto" src={Banana} alt="banana" />
              <span className="border border-[#d8d8d8] bg-white hover:bg-[#f03838] hover:text-white duration-300 cursor-pointer w-12 h-12 flex justify-center items-center rounded-[50%] absolute top-2 right-2">
                <FaRegHeart className="text-xl" />
              </span>
            </div>
            <div className="flex flex-col gap-2 m-5">
              <h6 className="text-[#333333] text-[18px] font-semibold">
                Sunstar Fresh Melon Juice
              </h6>
              <div className="flex items-center gap-2">
                <p className="text-[#9d9d9d] text-[15px]">1 UNIT</p>
                <FaStar className="text-[#ffc43f] text-[14px]" />
                <p className="text-[#222222] text-[15px] font-semibold">4.5</p>
              </div>
              <h5 className="text-[#222222] text-2xl font-bold">$18.00</h5>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="border rounded-[5px] border-[#e2e2e2] w-6 h-6 flex justify-center items-center">
                    <FiMinus className="text-[#222222]" />
                  </span>
                  <p>1</p>
                  <span className="border rounded-[5px] border-[#e2e2e2] w-6 h-6 flex justify-center items-center">
                    <FiPlus className="text-[#222222]" />
                  </span>
                </div>
                <button className="text-[#747474] cursor-pointer">
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
          <div className="border-0 shadow hover:shadow-2xl duration-300 cursor-pointer rounded-2xl">
            <div className="relative bg-[#f9f9f9] h-56 rounded-xl m-5">
              <img className="mx-auto" src={Biscuits} alt="biscuits" />
              <span className="border border-[#d8d8d8] bg-white hover:bg-[#f03838] hover:text-white duration-300 cursor-pointer w-12 h-12 flex justify-center items-center rounded-[50%] absolute top-2 right-2">
                <FaRegHeart className="text-xl" />
              </span>
            </div>
            <div className="flex flex-col gap-2 m-5">
              <h6 className="text-[#333333] text-[18px] font-semibold">
                Sunstar Fresh Melon Juice
              </h6>
              <div className="flex items-center gap-2">
                <p className="text-[#9d9d9d] text-[15px]">1 UNIT</p>
                <FaStar className="text-[#ffc43f] text-[14px]" />
                <p className="text-[#222222] text-[15px] font-semibold">4.5</p>
              </div>
              <h5 className="text-[#222222] text-2xl font-bold">$18.00</h5>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="border rounded-[5px] border-[#e2e2e2] w-6 h-6 flex justify-center items-center">
                    <FiMinus className="text-[#222222]" />
                  </span>
                  <p>1</p>
                  <span className="border rounded-[5px] border-[#e2e2e2] w-6 h-6 flex justify-center items-center">
                    <FiPlus className="text-[#222222]" />
                  </span>
                </div>
                <button className="text-[#747474] cursor-pointer">
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
          <div className="border-0 shadow hover:shadow-2xl duration-300 cursor-pointer rounded-2xl">
            <div className="relative bg-[#f9f9f9] h-56 rounded-xl m-5">
              <img className="mx-auto" src={Cucumber} alt="cucumber" />
              <span className="border border-[#d8d8d8] bg-white hover:bg-[#f03838] hover:text-white duration-300 cursor-pointer w-12 h-12 flex justify-center items-center rounded-[50%] absolute top-2 right-2">
                <FaRegHeart className="text-xl" />
              </span>
            </div>
            <div className="flex flex-col gap-2 m-5">
              <h6 className="text-[#333333] text-[18px] font-semibold">
                Sunstar Fresh Melon Juice
              </h6>
              <div className="flex items-center gap-2">
                <p className="text-[#9d9d9d] text-[15px]">1 UNIT</p>
                <FaStar className="text-[#ffc43f] text-[14px]" />
                <p className="text-[#222222] text-[15px] font-semibold">4.5</p>
              </div>
              <h5 className="text-[#222222] text-2xl font-bold">$18.00</h5>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="border rounded-[5px] border-[#e2e2e2] w-6 h-6 flex justify-center items-center">
                    <FiMinus className="text-[#222222]" />
                  </span>
                  <p>1</p>
                  <span className="border rounded-[5px] border-[#e2e2e2] w-6 h-6 flex justify-center items-center">
                    <FiPlus className="text-[#222222]" />
                  </span>
                </div>
                <button className="text-[#747474] cursor-pointer">
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
          <div className="border-0 shadow hover:shadow-2xl duration-300 cursor-pointer rounded-2xl">
            <div className="relative bg-[#f9f9f9] h-56 rounded-xl m-5">
              <img className="mx-auto" src={Milk} alt="milk" />
              <span className="border border-[#d8d8d8] bg-white hover:bg-[#f03838] hover:text-white duration-300 cursor-pointer w-12 h-12 flex justify-center items-center rounded-[50%] absolute top-2 right-2">
                <FaRegHeart className="text-xl" />
              </span>
            </div>
            <div className="flex flex-col gap-2 m-5">
              <h6 className="text-[#333333] text-[18px] font-semibold">
                Sunstar Fresh Melon Juice
              </h6>
              <div className="flex items-center gap-2">
                <p className="text-[#9d9d9d] text-[15px]">1 UNIT</p>
                <FaStar className="text-[#ffc43f] text-[14px]" />
                <p className="text-[#222222] text-[15px] font-semibold">4.5</p>
              </div>
              <h5 className="text-[#222222] text-2xl font-bold">$18.00</h5>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="border rounded-[5px] border-[#e2e2e2] w-6 h-6 flex justify-center items-center">
                    <FiMinus className="text-[#222222]" />
                  </span>
                  <p>1</p>
                  <span className="border rounded-[5px] border-[#e2e2e2] w-6 h-6 flex justify-center items-center">
                    <FiPlus className="text-[#222222]" />
                  </span>
                </div>
                <button className="text-[#747474] cursor-pointer">
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
          <div className="border-0 shadow hover:shadow-2xl duration-300 cursor-pointer rounded-2xl">
            <div className="relative bg-[#f9f9f9] h-56 rounded-xl m-5">
              <img className="mx-auto" src={Banana} alt="banana" />
              <span className="border border-[#d8d8d8] bg-white hover:bg-[#f03838] hover:text-white duration-300 cursor-pointer w-12 h-12 flex justify-center items-center rounded-[50%] absolute top-2 right-2">
                <FaRegHeart className="text-xl" />
              </span>
            </div>
            <div className="flex flex-col gap-2 m-5">
              <h6 className="text-[#333333] text-[18px] font-semibold">
                Sunstar Fresh Melon Juice
              </h6>
              <div className="flex items-center gap-2">
                <p className="text-[#9d9d9d] text-[15px]">1 UNIT</p>
                <FaStar className="text-[#ffc43f] text-[14px]" />
                <p className="text-[#222222] text-[15px] font-semibold">4.5</p>
              </div>
              <h5 className="text-[#222222] text-2xl font-bold">$18.00</h5>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="border rounded-[5px] border-[#e2e2e2] w-6 h-6 flex justify-center items-center">
                    <FiMinus className="text-[#222222]" />
                  </span>
                  <p>1</p>
                  <span className="border rounded-[5px] border-[#e2e2e2] w-6 h-6 flex justify-center items-center">
                    <FiPlus className="text-[#222222]" />
                  </span>
                </div>
                <button className="text-[#747474] cursor-pointer">
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
          <div className="border-0 shadow hover:shadow-2xl duration-300 cursor-pointer rounded-2xl">
            <div className="relative bg-[#f9f9f9] h-56 rounded-xl m-5">
              <img className="mx-auto" src={Biscuits} alt="banana" />
              <span className="border border-[#d8d8d8] bg-white hover:bg-[#f03838] hover:text-white duration-300 cursor-pointer w-12 h-12 flex justify-center items-center rounded-[50%] absolute top-2 right-2">
                <FaRegHeart className="text-xl" />
              </span>
            </div>
            <div className="flex flex-col gap-2 m-5">
              <h6 className="text-[#333333] text-[18px] font-semibold">
                Sunstar Fresh Melon Juice
              </h6>
              <div className="flex items-center gap-2">
                <p className="text-[#9d9d9d] text-[15px]">1 UNIT</p>
                <FaStar className="text-[#ffc43f] text-[14px]" />
                <p className="text-[#222222] text-[15px] font-semibold">4.5</p>
              </div>
              <h5 className="text-[#222222] text-2xl font-bold">$18.00</h5>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="border rounded-[5px] border-[#e2e2e2] w-6 h-6 flex justify-center items-center">
                    <FiMinus className="text-[#222222]" />
                  </span>
                  <p>1</p>
                  <span className="border rounded-[5px] border-[#e2e2e2] w-6 h-6 flex justify-center items-center">
                    <FiPlus className="text-[#222222]" />
                  </span>
                </div>
                <button className="text-[#747474] cursor-pointer">
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
          <div className="border-0 shadow hover:shadow-2xl duration-300 cursor-pointer rounded-2xl">
            <div className="relative bg-[#f9f9f9] h-56 rounded-xl m-5">
              <img className="mx-auto" src={Cucumber} alt="banana" />
              <span className="border border-[#d8d8d8] bg-white hover:bg-[#f03838] hover:text-white duration-300 cursor-pointer w-12 h-12 flex justify-center items-center rounded-[50%] absolute top-2 right-2">
                <FaRegHeart className="text-xl" />
              </span>
            </div>
            <div className="flex flex-col gap-2 m-5">
              <h6 className="text-[#333333] text-[18px] font-semibold">
                Sunstar Fresh Melon Juice
              </h6>
              <div className="flex items-center gap-2">
                <p className="text-[#9d9d9d] text-[15px]">1 UNIT</p>
                <FaStar className="text-[#ffc43f] text-[14px]" />
                <p className="text-[#222222] text-[15px] font-semibold">4.5</p>
              </div>
              <h5 className="text-[#222222] text-2xl font-bold">$18.00</h5>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="border rounded-[5px] border-[#e2e2e2] w-6 h-6 flex justify-center items-center">
                    <FiMinus className="text-[#222222]" />
                  </span>
                  <p>1</p>
                  <span className="border rounded-[5px] border-[#e2e2e2] w-6 h-6 flex justify-center items-center">
                    <FiPlus className="text-[#222222]" />
                  </span>
                </div>
                <button className="text-[#747474] cursor-pointer">
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
          <div className="border-0 shadow hover:shadow-2xl duration-300 cursor-pointer rounded-2xl">
            <div className="relative bg-[#f9f9f9] h-56 rounded-xl m-5">
              <img className="mx-auto" src={Milk} alt="banana" />
              <span className="border border-[#d8d8d8] bg-white hover:bg-[#f03838] hover:text-white duration-300 cursor-pointer w-12 h-12 flex justify-center items-center rounded-[50%] absolute top-2 right-2">
                <FaRegHeart className="text-xl" />
              </span>
            </div>
            <div className="flex flex-col gap-2 m-5">
              <h6 className="text-[#333333] text-[18px] font-semibold">
                Sunstar Fresh Melon Juice
              </h6>
              <div className="flex items-center gap-2">
                <p className="text-[#9d9d9d] text-[15px]">1 UNIT</p>
                <FaStar className="text-[#ffc43f] text-[14px]" />
                <p className="text-[#222222] text-[15px] font-semibold">4.5</p>
              </div>
              <h5 className="text-[#222222] text-2xl font-bold">$18.00</h5>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="border rounded-[5px] border-[#e2e2e2] w-6 h-6 flex justify-center items-center">
                    <FiMinus className="text-[#222222]" />
                  </span>
                  <p>1</p>
                  <span className="border rounded-[5px] border-[#e2e2e2] w-6 h-6 flex justify-center items-center">
                    <FiPlus className="text-[#222222]" />
                  </span>
                </div>
                <button className="text-[#747474] cursor-pointer">
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
          <div className="border-0 shadow hover:shadow-2xl duration-300 cursor-pointer rounded-2xl">
            <div className="relative bg-[#f9f9f9] h-56 rounded-xl m-5">
              <img className="mx-auto" src={Banana} alt="banana" />
              <span className="border border-[#d8d8d8] bg-white hover:bg-[#f03838] hover:text-white duration-300 cursor-pointer w-12 h-12 flex justify-center items-center rounded-[50%] absolute top-2 right-2">
                <FaRegHeart className="text-xl" />
              </span>
            </div>
            <div className="flex flex-col gap-2 m-5">
              <h6 className="text-[#333333] text-[18px] font-semibold">
                Sunstar Fresh Melon Juice
              </h6>
              <div className="flex items-center gap-2">
                <p className="text-[#9d9d9d] text-[15px]">1 UNIT</p>
                <FaStar className="text-[#ffc43f] text-[14px]" />
                <p className="text-[#222222] text-[15px] font-semibold">4.5</p>
              </div>
              <h5 className="text-[#222222] text-2xl font-bold">$18.00</h5>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="border rounded-[5px] border-[#e2e2e2] w-6 h-6 flex justify-center items-center">
                    <FiMinus className="text-[#222222]" />
                  </span>
                  <p>1</p>
                  <span className="border rounded-[5px] border-[#e2e2e2] w-6 h-6 flex justify-center items-center">
                    <FiPlus className="text-[#222222]" />
                  </span>
                </div>
                <button className="text-[#747474] cursor-pointer">
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
          <div className="border-0 shadow hover:shadow-2xl duration-300 cursor-pointer rounded-2xl">
            <div className="relative bg-[#f9f9f9] h-56 rounded-xl m-5">
              <img className="mx-auto" src={Biscuits} alt="banana" />
              <span className="border border-[#d8d8d8] bg-white hover:bg-[#f03838] hover:text-white duration-300 cursor-pointer w-12 h-12 flex justify-center items-center rounded-[50%] absolute top-2 right-2">
                <FaRegHeart className="text-xl" />
              </span>
            </div>
            <div className="flex flex-col gap-2 m-5">
              <h6 className="text-[#333333] text-[18px] font-semibold">
                Sunstar Fresh Melon Juice
              </h6>
              <div className="flex items-center gap-2">
                <p className="text-[#9d9d9d] text-[15px]">1 UNIT</p>
                <FaStar className="text-[#ffc43f] text-[14px]" />
                <p className="text-[#222222] text-[15px] font-semibold">4.5</p>
              </div>
              <h5 className="text-[#222222] text-2xl font-bold">$18.00</h5>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="border rounded-[5px] border-[#e2e2e2] w-6 h-6 flex justify-center items-center">
                    <FiMinus className="text-[#222222]" />
                  </span>
                  <p>1</p>
                  <span className="border rounded-[5px] border-[#e2e2e2] w-6 h-6 flex justify-center items-center">
                    <FiPlus className="text-[#222222]" />
                  </span>
                </div>
                <button className="text-[#747474] cursor-pointer">
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Trending Products */}

      {/* Luxa Dark Chocolate */}

      <div className="flex md:flex-row flex-col justify-between items-center gap-5 max-w-[1536px] mx-auto px-5 pb-30">
        <div className="border-0 rounded-xl p-5 md:w-[50%] w-full bg-[#f9ebe7]">
          <div className="bg-[url(./assets/ad-image-3.png)] h-60 bg-right bg-no-repeat">
            <div className="flex flex-col gap-5 px-5 pt-5">
              <h4 className="text-[#ffc43f] text-2xl font-semibold">
                Upto 25% Off
              </h4>
              <h3 className="text-[#222222] text-3xl font-semibold">
                Luxa Dark Chocolate
              </h3>
              <p className="text-[#747474]">
                Very tasty & creamy vanilla flavour creamy muffins.
              </p>
              <button className="w-32 bg-[#222222] text-white hover:bg-[#424649] duration-300 p-2 rounded-[6px] cursor-pointer">
                SHOP NOW
              </button>
            </div>
          </div>
        </div>
        <div className="border-0 rounded-xl p-5 md:w-[50%] w-full bg-[#e6f3fa]">
          <div className="bg-[url(./assets/ad-image-4.png)] h-60 bg-right bg-no-repeat">
            <div className="flex flex-col px-5 pt-5 gap-5">
              <h4 className="text-[#ffc43f] text-2xl font-semibold">
                Upto 25% Off
              </h4>
              <h3 className="text-[#222222] text-3xl font-semibold">
                Creamy Muffins
              </h3>
              <p className="text-[#747474]">
                Very tasty & creamy vanilla flavour creamy muffins.
              </p>
              <button className="w-32 bg-[#222222] text-white hover:bg-[#424649] duration-300 p-2 rounded-[6px] cursor-pointer">
                SHOP NOW
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Luxa Dark Chocolate */}

      {/* Get 25% Discount on your first purchase */}

      <div className="max-w-[1536px] mx-auto px-5 pb-30">
        <div className="bg-[#e6f3fb] rounded-4xl flex flex-col lg:flex-row justify-between items-center gap-20 lg:px-40 md:px-30 sm:px-20 px-10 py-40">
          <div className="lg:w-[50%] w-full flex flex-col gap-5">
            <h1 className="lg:text-6xl md:text-5xl text-4xl font-semibold">
              Get <span className="text-[#ffc43f]">25% Discount</span> on your
              first purchase
            </h1>
            <p className="text-[#747474] text-[18px]">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Dictumst
              amet, metus, sit massa posuere maecenas. At tellus ut nunc amet
              vel egestas.
            </p>
          </div>
          <form className="lg:w-[50%] w-full flex flex-col gap-3">
            <p className="text-[#747474]">Name</p>
            <input
              className="border-0 rounded-[8px] bg-white p-3"
              type="text"
              placeholder="Name"
            />
            <p className="text-[#747474]">Email</p>
            <input
              className="border-0 rounded-[8px] bg-white p-3"
              type="text"
              placeholder="abc@mail.com"
            />
            <div className="flex items-center gap-2">
              <input type="checkbox" />
              <p className="text-[#747474]">Subscribe to the newsletter</p>
            </div>
            <button className="bg-black text-white hover:bg-[#424649] duration-300 cursor-pointer p-3 rounded-[8px]">
              Submit
            </button>
          </form>
        </div>
      </div>
      {/* Get 25% Discount on your first purchase */}

      {/* Our Recent Blog */}

      <div className="max-w-[1536px] mx-auto px-5 pb-30">
        <div className="flex justify-between items-center pb-20">
          <h4 className="text-3xl text-[#222222] font-semibold">
            Our Recent Blog
          </h4>
          <div className="flex items-center gap-2 text-[#747474]">
            <a>Read All Articles</a>
            <FaArrowRight />
          </div>
        </div>
        <div className="flex flex-col md:flex-row items-center gap-6">
          <div className="border-0 shadow flex flex-col gap-3 p-5">
            <img src={Post1} alt="post" />
            <div className="flex items-center gap-5 text-[#747474]">
              <div className="flex items-center gap-1">
                <BiCalendarWeek />
                <p>22 Aug 2021</p>
              </div>
              <div className="flex items-center gap-1">
                <CiFolderOn />
                <p>tips & tricks</p>
              </div>
            </div>
            <h5 className="text-3xl font-semibold">
              Top 10 casual look ideas to dress up your kids
            </h5>
            <p className="text-[#747474]">
              Lorem ipsum dolor sit amet, consectetur adipi elit. Aliquet
              eleifend viverra enim tincidunt donec quam. A in arcu, hendrerit
              neque dolor morbi...
            </p>
          </div>
          <div className="border-0 shadow flex flex-col gap-3 p-5">
            <img src={Post2} alt="post" />
            <div className="flex items-center gap-5 text-[#747474]">
              <div className="flex items-center gap-1">
                <BiCalendarWeek />
                <p>25 Aug 2021</p>
              </div>
              <div className="flex items-center gap-1">
                <CiFolderOn />
                <p>trending</p>
              </div>
            </div>
            <h5 className="text-3xl font-semibold">
              Latest trends of wearing street wears supremely
            </h5>
            <p className="text-[#747474]">
              Lorem ipsum dolor sit amet, consectetur adipi elit. Aliquet
              eleifend viverra enim tincidunt donec quam. A in arcu, hendrerit
              neque dolor morbi...
            </p>
          </div>
          <div className="border-0 shadow flex flex-col gap-3 p-5">
            <img src={Post3} alt="post" />
            <div className="flex items-center gap-5 text-[#747474]">
              <div className="flex items-center gap-1">
                <BiCalendarWeek />
                <p>28 Aug 2021</p>
              </div>
              <div className="flex items-center gap-1">
                <CiFolderOn />
                <p>inspiration</p>
              </div>
            </div>
            <h5 className="text-3xl font-semibold">
              10 Different Types of comfortable clothes ideas for women
            </h5>
            <p className="text-[#747474]">
              Lorem ipsum dolor sit amet, consectetur adipi elit. Aliquet
              eleifend viverra enim tincidunt donec quam. A in arcu, hendrerit
              neque dolor morbi...
            </p>
          </div>
        </div>
      </div>

      {/* Our Recent Blog */}

      {/* Shop faster with foodmart App */}

      <div className="max-w-[1536px] mx-auto px-5">
        <div className='lg:relative bg-[#fff9eb] rounded-4xl flex flex-col lg:flex-row justify-between items-center lg:p-30 p-10'>
          <div className='lg:w-[40%] w-full'>
            <img className='lg:absolute lg:-top-20 lg:left-20 mx-auto lg:mx-0' src={Phone} alt="phone" />
          </div>
          <div className='lg:w-[60%] w-full flex flex-col gap-5'>
            <h4 className='text-[#222222] text-3xl font-semibold pb-5'>Shop faster with foodmart App</h4>
            <p className='text-[#747474]'>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sagittis
              sed ptibus liberolectus nonet psryroin. Amet sed lorem posuere sit
              iaculis amet, ac urna. Adipiscing fames semper erat ac in
              suspendisse iaculis. Amet blandit tortor praesent ante vitae. A,
              enim pretiummi senectus magna. Sagittis sed ptibus liberolectus
              non et psryroin.
            </p>
            <div className='flex flex-wrap items-center gap-2'>
              <img src={AppStore} alt="app" />
              <img src={GooglePlay} alt="google" />
            </div>
          </div>
        </div>
      </div>
           {/* Shop faster with foodmart App */}

      {/* People are also looking for */}

      <div className='max-w-[1536px] mx-auto pt-40 pb-20 px-5'>
        <h4 className='text-3xl text-[#222222] font-semibold pb-10'>People are also looking for</h4>
        <ul className='flex flex-wrap items-center gap-3'>
          <li className='bg-[#fff9eb] p-2 rounded-[5px] hover:bg-[#ffecbe] duration-300 cursor-pointer'>Blue diamon almonds</li>
          <li className='bg-[#fff9eb] p-2 rounded-[5px] hover:bg-[#ffecbe] duration-300 cursor-pointer'>Angie’s Boomchickapop Corn</li>
          <li className='bg-[#fff9eb] p-2 rounded-[5px] hover:bg-[#ffecbe] duration-300 cursor-pointer'>Salty kettle Corn</li>
          <li className='bg-[#fff9eb] p-2 rounded-[5px] hover:bg-[#ffecbe] duration-300 cursor-pointer'>Chobani Greek Yogurt</li>
          <li className='bg-[#fff9eb] p-2 rounded-[5px] hover:bg-[#ffecbe] duration-300 cursor-pointer'>Sweet Vanilla Yogurt</li>
          <li className='bg-[#fff9eb] p-2 rounded-[5px] hover:bg-[#ffecbe] duration-300 cursor-pointer'>Foster Farms Takeout Crispy wings</li>
          <li className='bg-[#fff9eb] p-2 rounded-[5px] hover:bg-[#ffecbe] duration-300 cursor-pointer'>Warrior Blend Organic</li>
          <li className='bg-[#fff9eb] p-2 rounded-[5px] hover:bg-[#ffecbe] duration-300 cursor-pointer'>Chao Cheese Creamy</li>
          <li className='bg-[#fff9eb] p-2 rounded-[5px] hover:bg-[#ffecbe] duration-300 cursor-pointer'>Chicken meatballs</li>
          <li className='bg-[#fff9eb] p-2 rounded-[5px] hover:bg-[#ffecbe] duration-300 cursor-pointer'>Blue diamon almonds</li>
          <li className='bg-[#fff9eb] p-2 rounded-[5px] hover:bg-[#ffecbe] duration-300 cursor-pointer'>Angie’s Boomchickapop Corn</li>
          <li className='bg-[#fff9eb] p-2 rounded-[5px] hover:bg-[#ffecbe] duration-300 cursor-pointer'>Salty kettle Corn</li>
          <li className='bg-[#fff9eb] p-2 rounded-[5px] hover:bg-[#ffecbe] duration-300 cursor-pointer'>Chobani Greek Yogurt</li>
          <li className='bg-[#fff9eb] p-2 rounded-[5px] hover:bg-[#ffecbe] duration-300 cursor-pointer'>Sweet Vanilla Yogurt</li>
          <li className='bg-[#fff9eb] p-2 rounded-[5px] hover:bg-[#ffecbe] duration-300 cursor-pointer'>Foster Farms Takeout Crispy wings</li>
          <li className='bg-[#fff9eb] p-2 rounded-[5px] hover:bg-[#ffecbe] duration-300 cursor-pointer'>Warrior Blend Organic</li>
          <li className='bg-[#fff9eb] p-2 rounded-[5px] hover:bg-[#ffecbe] duration-300 cursor-pointer'>Chao Cheese Creamy</li>
          <li className='bg-[#fff9eb] p-2 rounded-[5px] hover:bg-[#ffecbe] duration-300 cursor-pointer'>Chicken meatballs</li>
        </ul>
      </div>
           {/* People are also looking for */}

      <div className='grid xl:grid-cols-5 lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-5 max-w-[1536px] mx-auto px-5'>
        <div className='flex sm:flex-row flex-col gap-3'>
          <SlBasket className='text-3xl shrink-0' />
          <div className='flex flex-col gap-2'>
            <h6 className='text-2xl text-[#222222] font-semibold'>Free delivery</h6>
            <p className='text-[#747474] text-[18px]'>Lorem ipsum dolor sit amet, consectetur adipi elit.</p>
          </div>
        </div>
        <div className='flex sm:flex-row flex-col gap-3'>
          <MdOutlineSecurity className='text-3xl shrink-0' />
          <div className='flex flex-col gap-2'>
            <h6 className='text-2xl text-[#222222] font-semibold'>100% secure payment</h6>
            <p className='text-[#747474] text-[18px]'>Lorem ipsum dolor sit amet, consectetur adipi elit.</p>
          </div>
        </div>
        <div className='flex sm:flex-row flex-col gap-3'>
          <TbBuildingStore className='text-3xl shrink-0' />
          <div className='flex flex-col gap-2'>
            <h6 className='text-2xl text-[#222222] font-semibold'>Quality guarantee</h6>
            <p className='text-[#747474] text-[18px]'>Lorem ipsum dolor sit amet, consectetur adipi elit.</p>
          </div>
        </div>
        <div className='flex sm:flex-row flex-col gap-3'>
          <LuMessageCircleHeart className='text-3xl shrink-0' />
          <div className='flex flex-col gap-2'>
            <h6 className='text-2xl text-[#222222] font-semibold'>guaranteed savings</h6>
            <p className='text-[#747474] text-[18px]'>Lorem ipsum dolor sit amet, consectetur adipi elit.</p>
          </div>
        </div>
        <div className='flex sm:flex-row flex-col gap-3'>
          <SlPresent className='text-3xl shrink-0' />
          <div className='flex flex-col gap-2'>
            <h6 className='text-2xl text-[#222222] font-semibold'>Daily offers</h6>
            <p className='text-[#747474] text-[18px]'>Lorem ipsum dolor sit amet, consectetur adipi elit.</p>
          </div>
        </div>
      </div>
      
    </>
  );
}

export default Index
