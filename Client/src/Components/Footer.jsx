import React from "react";
import { FaFacebookF, FaInstagram, FaTwitter } from "react-icons/fa";
import { NavLink } from "react-router";

const Footer = () => {
  return (
    <footer className="bg-base-200 shadow-md text-base-content">
      <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-3 gap-8 text-sm">
        <div>
          <h2 className="text-xl md:text-3xl font-bold">
            <span className="text-violet-600">RoomMate</span>
            <span className="text-[#f59e0b]">Finder</span>
          </h2>
          <p className="mt-3">
            Find your perfect roommate match based on lifestyle, budget, and
            location preferences.
          </p>
        </div>

        <div>
          <h3 className="font-semibold mb-3">Quick Links</h3>
          <ul className="space-y-2">
            <li>
              <NavLink to={"/"} className="hover:text-violet-600">
                Home
              </NavLink>
            </li>
            <li>
              <NavLink to={"/browse-listing"} className="hover:text-violet-600">
                Browse Listings
              </NavLink>
            </li>
            <li>
              <NavLink to={"/add-listing"} className="hover:text-violet-600">
                Add Listing
              </NavLink>
            </li>
            <li>
              <NavLink to={"/my-listing"} className="hover:text-violet-600">
                My Listings
              </NavLink>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold mb-3">Contact Us</h3>
          <p>Email: contact@roommatefinder.com</p>
          <p>Phone: (123) 456-7890</p>
          <p>123 Main Street, City, Country</p>
          <div className="flex space-x-4 mt-4">
            <a
              href="#"
              className="p-2 bg-base-200 rounded-full hover:bg-gray-200"
            >
              <FaFacebookF />
            </a>
            <a
              href="#"
              className="p-2 bg-base-200 rounded-full hover:bg-gray-200"
            >
              <FaInstagram />
            </a>
            <a
              href="#"
              className="p-2 bg-base-200 rounded-full hover:bg-gray-200"
            >
              <FaTwitter />
            </a>
          </div>
        </div>
      </div>

      <div className=" text-center text-xs text-gray-500 py-4">
        <p>© 2025 RoomMateFinder. All rights reserved.</p>
        <div className="space-x-4 mt-1">
          <a href="#" className="hover:underline">
            Terms & Conditions
          </a>
          <a href="#" className="hover:underline">
            Privacy Policy
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
