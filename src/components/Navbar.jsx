import React from "react";

export default function Navbar() {
  return (
    <div className="fixed top-0 h-auto w-full bg-slate-950g backdrop-blur-sm flex items-center px-6 shadow-md z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex justify-between items-center h-14 sm:h-16 md:h-20">

          {/* Logo */}
          <div className="flex items-center">
            <img
              src="stepi_travel.svg"
              alt="Stepi Travel Logo"
              className="h-16 w-16 sm:h-20 sm:w-20"
            />
          </div>

          {/* Navigation Links */}
          <div className="hidden md:flex space-x-8 text-white font-medium">

            {/* Demos Dropdown */}
            <div className="relative group cursor-pointer">
              <span className="hover:text-gray-400">Demos</span>
              <div className="absolute left-0 mt-2 hidden group-hover:block bg-slate-800 text-white shadow-md rounded-md py-2 w-40">
                <a href="#" className="block px-4 py-2 hover:bg-gray-700">Home 1</a>
                <a href="#" className="block px-4 py-2 hover:bg-gray-700">Home 2</a>
                <a href="#" className="block px-4 py-2 hover:bg-gray-700">Home 3</a>
              </div>
            </div>

            {/* Pages Dropdown */}
            <div className="relative group cursor-pointer">
              <span className="hover:text-gray-400">Pages</span>
              <div className="absolute left-0 mt-2 hidden group-hover:block bg-slate-800 text-white shadow-md rounded-md py-2 w-40">
                <a href="#" className="block px-4 py-2 hover:bg-gray-700">Home 1</a>
                <a href="#" className="block px-4 py-2 hover:bg-gray-700">Home 2</a>
                <a href="#" className="block px-4 py-2 hover:bg-gray-700">Home 3</a>
                <a href="#" className="block px-4 py-2 hover:bg-gray-700">About Us</a>
                <a href="#" className="block px-4 py-2 hover:bg-gray-700">Contact Us</a>
                <a href="#" className="block px-4 py-2 hover:bg-gray-700">Services</a>
                <a href="#" className="block px-4 py-2 hover:bg-gray-700">Our Tour I</a>
                <a href="#" className="block px-4 py-2 hover:bg-gray-700">Our Tour II</a>
              </div>
            </div>

            <a href="#" className="hover:text-gray-600">Blog</a>
            <a href="#" className="hover:text-gray-600">Tours</a>
            <a href="#" className="hover:text-gray-600">Destination</a>
            <a href="#" className="hover:text-gray-600">Contact Us</a>
          </div>

          {/* Icons */}
          <div className="flex items-center space-x-4">
            <img className="h-6 w-6 cursor-pointer" src="carticon.svg" alt="Cart Icon" />
            <img className="h-6 w-6 cursor-pointer" src="searchicon.svg" alt="Search Icon" />
          </div>
        </div>
      </div>
    </div>
  );
}
