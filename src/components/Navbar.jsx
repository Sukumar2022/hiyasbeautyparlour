import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import WhatsAppButton from './WhatsAppButton'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="w-full shadow-md bg-white">
      <div className="flex justify-between items-center p-4">
        
        {/* Logo */}
        <img
          className="h-20 w-20 md:h-16 cursor-pointer"
          src="/images/logo.png"
          alt="Logo"
        />

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-6 text-lg font-medium text-gray-700">
          <li className="hover:text-pink-400 transition duration-200">
            <Link to="/">Home</Link>
          </li>
          <li className="hover:text-pink-400 transition duration-200">
            <Link to="/about">About Us</Link>
          </li>
          <li className="hover:text-pink-400 transition duration-200">
            <Link to="/services">Our Services</Link>
          </li>
          <li className="hover:text-pink-400 transition duration-200">
            <Link to="/packages">Packages</Link>
          </li>
          <li className="hover:text-pink-400 transition duration-200">
            <Link to="/gallery">Gallery</Link>
          </li>
          <li className="hover:text-pink-400 transition duration-200">
            <Link to="/contact">Contact Us</Link>
          </li>
        </ul>

        {/* Desktop Button */}
        <div className="hidden md:block">
          <WhatsAppButton>
            Online Booking
          </WhatsAppButton>
        </div>

        {/* Mobile Menu Icon */}
        <div
          className="md:hidden text-3xl text-pink-600 cursor-pointer"
          onClick={() => setIsOpen(!isOpen)}
        >
          <i className={isOpen ? "ri-close-line" : "ri-menu-line"}></i>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden bg-white px-6 pb-4 transition-all duration-300 ${
          isOpen ? "block" : "hidden"
        }`}
      >
        <ul className="flex flex-col gap-4 text-lg font-medium text-gray-700">
          <li onClick={() => setIsOpen(false)}>
            <Link to="/">Home</Link>
          </li>
          <li onClick={() => setIsOpen(false)}>
            <Link to="/about">About Us</Link>
          </li>
          <li onClick={() => setIsOpen(false)}>
            <Link to="/services">Our Services</Link>
          </li>
          <li onClick={() => setIsOpen(false)}>
            <Link to="/packages">Packages</Link>
          </li>
          <li onClick={() => setIsOpen(false)}>
            <Link to="/gallery">Gallery</Link>
          </li>
          <li onClick={() => setIsOpen(false)}>
            <Link to="/contact">Contact Us</Link>
          </li>
        </ul>

        <div className="mt-4">
          <WhatsAppButton>
            Online Booking
          </WhatsAppButton>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
