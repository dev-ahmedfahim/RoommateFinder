// File: Navbar.jsx
import React, { useContext, } from 'react';
import { NavLink, useNavigate } from 'react-router';
import { IoMdMenu } from "react-icons/io";
import { AuthContext } from '../Context/AuthContext'; // Adjust path to your AuthContext
import { Tooltip } from 'react-tooltip'; // Import for the tooltip
import toast from 'react-hot-toast';

const Navbar = () => {
  const { currentUser, logoutUser, loading ,theme,handleThemeChange} = useContext(AuthContext);
  const navigate = useNavigate();

 

  const handleLogout = async () => {
    try {
      await logoutUser();
     
      navigate("/login"); 
    } catch (error) {
   
      
      toast.error(error.message || "Logout failed.");
    }
  };

  
  const navLinks = (
    <>
      <li>
        <NavLink
          className={({ isActive }) =>
            isActive ? "text-violet-600" : "text-base-500 hover:text-violet-500"
          }
          to={"/"}
        >
          Home
        </NavLink>
      </li>
      <li>
        {" "}
       
        <NavLink
          to="/add-listing"
          className={({ isActive }) =>
            isActive ? "text-violet-600" : "text-base-500 hover:text-violet-500"
          }
        >
          Add Listing
        </NavLink>
      </li>
      <li>
        <NavLink
          className={({ isActive }) =>
            isActive ? "text-violet-600" : "text-base-500 hover:text-violet-500"
          }
          to={"/browse-listing"}
        >
          Browse Listing
        </NavLink>
      </li>
      <li>
        {" "}
      
        <NavLink
          className={({ isActive }) =>
            isActive ? "text-violet-600" : "text-base-500 hover:text-violet-500"
          }
          to={"/my-listing"}
        >
          My Listing
        </NavLink>
      </li>
    </>
  );

  return (
    <>
      <div className="flex items-center w-full h-20 md:h-24 p-3 bg-base-200 shadow-sm">
        {" "}
        {/* */}
        <div className="navbar-start">
          {" "}
          {/* */}
          <div className="dropdown">
            {" "}
            {/* */}
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
              {" "}
              {/* */}
              <IoMdMenu size={25} /> {/* */}
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-[50] mt-3 w-52 p-2 shadow" // z-index increased for tooltip {/* */}
            >
              {navLinks}
            </ul>
          </div>
          <NavLink to={"/"} className="text-xl md:text-3xl font-bold">
            {" "}
            {/* */}
            <span className="text-violet-600">RoomMate</span> {/* */}
            <span className="text-[#f59e0b]">Finder</span> {/* */}
          </NavLink>
        </div>
        <div className="navbar-center hidden lg:flex">
          {" "}
          {/* */}
          <ul className="menu menu-horizontal lg:gap-5 px-1 text-xl">
            {" "}
            {/* */}
            {navLinks}
          </ul>
        </div>
        <div className="navbar-end gap-1.5 md:gap-4">
         
          <label className="swap swap-rotate btn btn-ghost btn-circle">
            <input
              type="checkbox"
              onChange={handleThemeChange}
              checked={theme === "dark"}
              aria-label="Toggle theme"
            />
          
            <svg
              className="swap-on fill-current w-6 h-6"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
            >
              <path d="M5.64,17l-.71.71a1,1,0,0,0,0,1.41,1,1,0,0,0,1.41,0l.71-.71A1,1,0,0,0,5.64,17ZM5,12a1,1,0,0,0-1-1H3a1,1,0,0,0,0,2H4A1,1,0,0,0,5,12Zm7-7a1,1,0,0,0,1-1V3a1,1,0,0,0-2,0V4A1,1,0,0,0,12,5ZM5.64,7.05a1,1,0,0,0,.7.29,1,1,0,0,0,.71-.29,1,1,0,0,0,0-1.41l-.71-.71A1,1,0,0,0,4.93,6.34Zm12,.29a1,1,0,0,0,.7-.29l.71-.71a1,1,0,1,0-1.41-1.41L17,5.64a1,1,0,0,0,0,1.41A1,1,0,0,0,17.66,7.34ZM21,11H20a1,1,0,0,0,0,2h1a1,1,0,0,0,0-2Zm-9,8a1,1,0,0,0-1,1v1a1,1,0,0,0,2,0V20A1,1,0,0,0,12,19ZM18.36,17A1,1,0,0,0,17,18.36l.71.71a1,1,0,0,0,1.41,0,1,1,0,0,0,0-1.41ZM12,6.5A5.5,5.5,0,1,0,17.5,12,5.51,5.51,0,0,0,12,6.5Zm0,9A3.5,3.5,0,1,1,15.5,12,3.5,3.5,0,0,1,12,15.5Z" />
            </svg>
            
            <svg
              className="swap-off fill-current w-6 h-6"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
            >
              <path d="M21.64,13a1,1,0,0,0-1.05-.14,8.05,8.05,0,0,1-3.37.73A8.15,8.15,0,0,1,9.08,5.49a8.59,8.59,0,0,1,.25-2A1,1,0,0,0,8,2.36,10.14,10.14,0,1,0,22,14.05,1,1,0,0,0,21.64,13Zm-9.5,6.69A8.14,8.14,0,0,1,7.08,5.22v.27A10.15,10.15,0,0,0,17.22,15.63a9.79,9.79,0,0,0,2.1-.22A8.11,8.11,0,0,1,12.14,19.73Z" />
            </svg>
          </label>
         
          {loading ? (
            <span className="loading loading-spinner loading-sm"></span>
          ) : currentUser ? (
            <>
              {currentUser.photoURL ? (
                <img
                  src={currentUser.photoURL}
                  alt={currentUser.displayName || "User"}
                  className="w-10 h-10 md:w-12 md:h-12 rounded-full cursor-pointer"
                  data-tooltip-id="user-tooltip"
                  data-tooltip-content={
                    currentUser.displayName || currentUser.email
                  }
                />
              ) : (
                <div
                  className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-gray-300 flex items-center justify-center text-xl font-semibold text-gray-600 cursor-pointer"
                  data-tooltip-id="user-tooltip"
                  data-tooltip-content={
                    currentUser.displayName || currentUser.email
                  }
                >
                  {(currentUser.displayName ||
                    currentUser.email ||
                    "U")[0].toUpperCase()}
                </div>
              )}
              <Tooltip id="user-tooltip" place="bottom" effect="solid" />

              <button
                onClick={handleLogout}
                className="btn p-2 md:p-4 dark:bg-violet-600 dark:text-gray-50"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <NavLink
                to={"/login"}
                className="btn p-2 md:p-4 dark:bg-violet-600 dark:text-gray-50"
              >
                Login
              </NavLink>
              <NavLink
                to={"/signup"}
                className="btn p-2 md:p-4 dark:bg-violet-600 dark:text-gray-50"
              >
                Sign up
              </NavLink>
            </>
          )}
        </div>
      </div>
    </>
  );
};

export default Navbar;