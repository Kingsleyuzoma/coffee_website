'use client'

import Navbar from "@/component/Navbar"
import { assets } from "@/public/assests/assests"
import Image from "next/image"
import Link from "next/link"
import { FaCoffee } from "react-icons/fa";
import { Star } from "lucide-react";
import Footer from "@/component/Footer"


const page = () => {
  return (
    <div>
      <Navbar />

      <div className="card-list">
      <div className="mt-10 ml-3 w-full max-w-sm bg-white rounded-2xl shadow-lg overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-2xl">
      
       {/* Product Image */}
       <div className="overflow-hidden">
           <Image src={assets.coffee2} alt="Coffee Hero" 
          className="w-full h-64 object-cover hover:scale-110 transition-transform duration-500"
        />
      </div>

      {/* Product Content */}
      <div className="p-5 flex flex-col gap-4">
        
        {/* Product Name */}
        <h2 className="text-2xl font-bold text-gray-800">
          Premium Coffee
        </h2>

        {/* Description */}
        <p className="text-gray-600 text-sm leading-relaxed">
          Enjoy the rich aroma and smooth taste of our freshly roasted premium coffee beans.
        </p>

        {/* Rating */}
        <div className="flex items-center gap-1">
          <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
          <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
          <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
          <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
          <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
          <span className="text-sm text-gray-500 ml-2">(5.0)</span>
        </div>

        {/* Price + Button */}
        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold text-gray-900">
            $24.99
          </span>

          <button className="bg-black text-white px-5 py-2 rounded-xl hover:bg-gray-800 transition-all duration-300 active:scale-95">
            Add to Cart
          </button>
        </div>
      </div>
    </div>


      <div className="mt-10 ml-3 w-full max-w-sm bg-white rounded-2xl shadow-lg overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-2xl">
      
      {/* Product Image */}
      <div className="overflow-hidden">
         <Image src={assets.coffee3} alt="Coffee Hero" 
          className="w-full h-64 object-cover hover:scale-110 transition-transform duration-500"
        />
      </div>

      {/* Product Content */}
      <div className="p-5 flex flex-col gap-4">
        
        {/* Product Name */}
        <h2 className="text-2xl font-bold text-gray-800">
          Premium Coffee
        </h2>

        {/* Description */}
        <p className="text-gray-600 text-sm leading-relaxed">
          Enjoy the rich aroma and smooth taste of our freshly roasted premium coffee beans.
        </p>

        {/* Rating */}
        <div className="flex items-center gap-1">
          <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
          <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
          <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
          <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
          <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
          <span className="text-sm text-gray-500 ml-2">(5.0)</span>
        </div>

        {/* Price + Button */}
        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold text-gray-900">
            $24.99
          </span>

          <button className="bg-black text-white px-5 py-2 rounded-xl hover:bg-gray-800 transition-all duration-300 active:scale-95">
            Add to Cart
          </button>
        </div>
      </div>
    </div>

      <div className="mt-10 ml-3 w-full max-w-sm bg-white rounded-2xl shadow-lg overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-2xl">
      
      {/* Product Image */}
      <div className="overflow-hidden">
        <Image src={assets.coffee2} alt="Coffee Hero" 
          className="w-full h-64 object-cover hover:scale-110 transition-transform duration-500"
        />
      </div>

      {/* Product Content */}
      <div className="p-5 flex flex-col gap-4">
        
        {/* Product Name */}
        <h2 className="text-2xl font-bold text-gray-800">
          Premium Coffee
        </h2>

        {/* Description */}
        <p className="text-gray-600 text-sm leading-relaxed">
          Enjoy the rich aroma and smooth taste of our freshly roasted premium coffee beans.
        </p>

        {/* Rating */}
        <div className="flex items-center gap-1">
          <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
          <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
          <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
          <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
          <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
          <span className="text-sm text-gray-500 ml-2">(5.0)</span>
        </div>

        {/* Price + Button */}
        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold text-gray-900">
            $24.99
          </span>

          <button className="bg-black text-white px-5 py-2 rounded-xl hover:bg-gray-800 transition-all duration-300 active:scale-95">
            Add to Cart
          </button>
        </div>
      </div>
    </div>

      <div className="mt-10 ml-3 w-full max-w-sm bg-white rounded-2xl shadow-lg overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-2xl">
      
      {/* Product Image */}
      <div className="overflow-hidden">
        <Image src={assets.coffee3} alt="Coffee Hero" 
          className="w-full h-64 object-cover hover:scale-110 transition-transform duration-500"
        />
      </div>

      {/* Product Content */}
      <div className="p-5 flex flex-col gap-4">
        
        {/* Product Name */}
        <h2 className="text-2xl font-bold text-gray-800">
          Premium Coffee
        </h2>

        {/* Description */}
        <p className="text-gray-600 text-sm leading-relaxed">
          Enjoy the rich aroma and smooth taste of our freshly roasted premium coffee beans.
        </p>

        {/* Rating */}
        <div className="flex items-center gap-1">
          <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
          <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
          <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
          <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
          <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
          <span className="text-sm text-gray-500 ml-2">(5.0)</span>
        </div>

        {/* Price + Button */}
        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold text-gray-900">
            $24.99
          </span>

          <button className="bg-black text-white px-5 py-2 rounded-xl hover:bg-gray-800 transition-all duration-300 active:scale-95">
            Add to Cart
          </button>
        </div>
      </div>
    </div>

      <div className="mt-10 ml-3 w-full max-w-sm bg-white rounded-2xl shadow-lg overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-2xl">
      
      {/* Product Image */}
      <div className="overflow-hidden">
         <Image src={assets.coffee2} alt="Coffee Hero" 
          className="w-full h-64 object-cover hover:scale-110 transition-transform duration-500"
        />
      </div>

      {/* Product Content */}
      <div className="p-5 flex flex-col gap-4">
        
        {/* Product Name */}
        <h2 className="text-2xl font-bold text-gray-800">
          Premium Coffee
        </h2>

        {/* Description */}
        <p className="text-gray-600 text-sm leading-relaxed">
          Enjoy the rich aroma and smooth taste of our freshly roasted premium coffee beans.
        </p>

        {/* Rating */}
        <div className="flex items-center gap-1">
          <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
          <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
          <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
          <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
          <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
          <span className="text-sm text-gray-500 ml-2">(5.0)</span>
        </div>

        {/* Price + Button */}
        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold text-gray-900">
            $24.99
          </span>

          <button className="bg-black text-white px-5 py-2 rounded-xl hover:bg-gray-800 transition-all duration-300 active:scale-95">
            Add to Cart
          </button>
        </div>
      </div>
    </div>

      <div className="mt-10 ml-3 w-full max-w-sm bg-white rounded-2xl shadow-lg overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-2xl">
      
      {/* Product Image */}
      <div className="overflow-hidden">
        <Image src={assets.coffee3} alt="Coffee Hero" 
          className="w-full h-64 object-cover hover:scale-110 transition-transform duration-500"
        />
      </div>

      {/* Product Content */}
      <div className="p-5 flex flex-col gap-4">
        
        {/* Product Name */}
        <h2 className="text-2xl font-bold text-gray-800">
          Premium Coffee
        </h2>

        {/* Description */}
        <p className="text-gray-600 text-sm leading-relaxed">
          Enjoy the rich aroma and smooth taste of our freshly roasted premium coffee beans.
        </p>

        {/* Rating */}
        <div className="flex items-center gap-1">
          <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
          <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
          <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
          <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
          <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
          <span className="text-sm text-gray-500 ml-2">(5.0)</span>
        </div>

        {/* Price + Button */}
        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold text-gray-900">
            $24.99
          </span>

          <button className="bg-black text-white px-5 py-2 rounded-xl hover:bg-gray-800 transition-all duration-300 active:scale-95">
            Add to Cart
          </button>
        </div>
      </div>
    </div>
     </div>

     <Footer />
    </div>
  )
}

export default page