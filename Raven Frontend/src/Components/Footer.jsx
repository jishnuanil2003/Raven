import React from "react";
import logo from '../assets/logo.png' 
import { Twitter, Globe2Icon,Instagram,Youtube } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-black text-gray-300 py-10 px-8 mt-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">

        {/* Brand */}
        <div>
          <img src={logo} alt="logo" className='w-24 mx-8 my-2 cursor-pointer' />
          <p className="text-sm">
            Your one-stop platform for discovering movies, reviews, and curated recommendations.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h2 className="text-xl font-semibold text-white mb-4">Quick Links</h2>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-yellow-300 text-white transition">Home</a></li>
            <li><a href="#" className="hover:text-yellow-300 text-white transition">Movies</a></li>
            <li><a href="#" className="hover:text-yellow-300 text-white transition">Trending</a></li>
            <li><a href="#" className="hover:text-yellow-300 text-white transition">Contact</a></li>
          </ul>
        </div>

        {/* Support */}
        <div>
          <h2 className="text-xl font-semibold text-white mb-4">Support</h2>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-yellow-300 text-white transition">Help Center</a></li>
            <li><a href="#" className="hover:text-yellow-300 text-white transition">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-yellow-300 text-white transition">Terms & Conditions</a></li>
            <li><a href="#" className="hover:text-yellow-300 text-white transition">Report Issue</a></li>
          </ul>
        </div>

        {/* Socials */}
        <div>
          <h2 className="text-xl font-semibold text-white mb-4">Follow Us</h2>
          <div className="flex space-x-4 text-2xl">
            <a href="#" className="hover:text-yellow-300 transition"><Globe2Icon/></a>
            <a href="#" className="hover:text-blue-400 transition"><Twitter /></a>
            <a href="#" className="hover:text-pink-600 transition"><Instagram /></a>
            <a href="#" className="hover:text-red-500 transition"><Youtube/></a>
          </div>
        </div>
      </div>

      {/* Bottom Text */}
      <div className="border-t border-gray-700 mt-10 pt-4 text-center text-sm">
        © {new Date().getFullYear()} Raven. All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;