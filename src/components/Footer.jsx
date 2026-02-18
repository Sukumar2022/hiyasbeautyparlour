import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <div className="flex flex-col w-full bg-[#241e1ee5] p-10">
      <div className="flex justify-around items-center flex-wrap p-10 border-b-orange-100 border-b">
        <div className="flex flex-col">
          <img src="/images/logo.png" className="p-2 h-30 w-30 rounded" />
          <p className="w-50 md:w-90 text-sm text-white p-2">
            Bloom & Blossom Ladies Beauty Salon offers expert, personalized
            beauty care in a calming space to help you feel your best.
          </p>
        </div>
        <div className="flex flex-col justify-center ">
          <p className="text-white text-xl p-3"> Quick Links </p>
          <ul className="text-white capitalize text-sm flex flex-col">
            <Link to="/" className="m-1">Home</Link>
            <Link to="/about" className="m-1">About Us</Link>
            <Link to="/services" className="m-1">Services</Link>
            <Link to="/contact" className="m-1">Contact us</Link>
            <Link to="/gallery" className="m-1">Gallery</Link>
          </ul>
        </div>
        <div className="flex flex-col justify-center items-center">
          <p className="text-white text-lg p-3"> Our Services </p>
          <ul className="text-white capitalize text-sm flex flex-col ">
            <Link to="#" className="m-1">Hair care</Link>
            <Link to="#" className="m-1">mehendi design</Link>
            <Link to="#" className="m-1">makeup services</Link>
            <Link to="#" className="m-1">nail care services</Link>
            <Link to="#" className="m-1">facial and skin care</Link>
            <Link to="#" className="m-1">waxing & threading</Link>
          </ul>
        </div>
        <div>
          <p className="text-white text-lg"> Contact </p>
          <ul className="text-white capitalize text-sm">
            <li>Jujersaha Singhabhahinitala, Panchla, Howrah</li>
            <li>+91 70591 92402</li>
            <li className="flex gap-3">
              <Link to="https://www.facebook.com/sangita.khan.106" className="text-3xl m-3"> <i class="ri-facebook-circle-fill"></i> </Link>
              <Link to="https://www.instagram.com/sangitakhan1/" className="text-3xl m-3"> <i class="ri-instagram-fill"></i></Link>
              <Link to="74" className="text-3xl m-3"> <i class="ri-whatsapp-line"></i></Link>
            </li>
          </ul>
        </div>
      </div>
      <div>
        <p className="w-80 md:m-0 p-4 text-center text-pink-200">&copy; 2026 Hiya's Beauty Parlour| All rights reserved. |<span className="text-black"> Design by <Link to="" className="p-1 bg-amber-300 rounded"> Sukumar </Link></span> </p>
      </div>
    </div>
  );
};

export default Footer;
