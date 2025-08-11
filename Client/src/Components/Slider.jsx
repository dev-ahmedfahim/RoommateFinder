import React, { useContext } from "react";
import { NavLink } from "react-router";
import { Typewriter } from "react-simple-typewriter";

import { AuthContext } from "../Context/AuthContext";

const Slider = () => {
  const { theme } = useContext(AuthContext);
  return (
    <>
      <div
        className={`carousel w-full bg-gradient-to-r py-16 ${
          theme === "dark"
            ? "from-[#0b1225] to-[#141414]"
            : "from-[#eef3fd] to-[#fff7e5]"
        }`}
      >
        {/* Slide 1 */}
        <div id="slide1" className="carousel-item relative w-full">
          <div className="flex flex-col lg:flex-row items-center justify-center w-full max-w-6xl mx-auto px-6 gap-12">
            {/* Left Side - Text Content */}
            <div className="text-center lg:text-left max-w-xl">
              <h1 className="text-4xl font-bold text-base-content mb-4">
                <Typewriter
                  words={["Find Your Perfect Roommate"]}
                  loop={0}
                  cursor
                  cursorStyle="|"
                  typeSpeed={150}
                  deleteSpeed={100}
                  delaySpeed={1000}
                ></Typewriter>
              </h1>
              <p className="text-base-content opacity-65 mb-6">
                Match with roommates based on lifestyle budget and location
                compatibility
              </p>
              <div className="flex justify-center lg:justify-start gap-4">
                <NavLink
                  to={"/browse-listing"}
                  className="btn bg-violet-600 hover:bg-violet-800
                   text-base-100 px-6 py-2 rounded-md "
                >
                  Browse Listing
                </NavLink>
                <NavLink
                  to={"/signup"}
                  className="btn px-6 py-2 bg-base-100 hover:bg-base-300 rounded-md "
                >
                  Sign Up For Free
                </NavLink>
              </div>
            </div>

          
            <div className="w-full lg:w-[500px]">
              <img
                src="https://i.ibb.co/XxnrvvyM/photo-1649972904349-6e44c42644a7.jpg"
                className="rounded-xl shadow-md w-full object-cover"
              />
            </div>
          </div>

       
          <div className="absolute left-5 right-5 top-1/2 transform -translate-y-1/2 flex justify-between px-4">
            <a
              href="#slide3"
              className="btn btn-circle bg-base-100 text-base-content shadow-md"
            >
              ❮
            </a>
            <a
              href="#slide2"
              className="btn btn-circle bg-base-100 text-base-content shadow-md"
            >
              ❯
            </a>
          </div>
        </div>
        <div id="slide2" className="carousel-item relative w-full">
          <div className="flex flex-col lg:flex-row items-center justify-center w-full max-w-6xl mx-auto px-6 gap-12">
            {/* Left Side - Text Content */}
            <div className="text-center lg:text-left max-w-xl">
              <h1 className="text-4xl font-bold text-base-content mb-4">
                <Typewriter
                  words={["Affordable Living Solutions."]}
                  loop={0}
                  cursor
                  cursorStyle="|"
                  typeSpeed={150}
                  deleteSpeed={100}
                  delaySpeed={1000}
                ></Typewriter>
              </h1>
              <p className="text-base-content opacity-65 mb-6">
                Save money and find great deals on shared accommodations.
              </p>
              <div className="flex justify-center lg:justify-start gap-4">
                <button
                  className="btn bg-violet-600 hover:bg-violet-800
                   text-base-100 px-6 py-2 rounded-md "
                >
                  Browse Listing
                </button>
                <NavLink
                  to={"/signup"}
                  className="btn px-6 py-2 bg-base-100 hover:bg-base-300 rounded-md "
                >
                  Sign Up For Free
                </NavLink>
              </div>
            </div>

            {/* Right Side - Image */}
            <div className="w-full lg:w-[500px]">
              <img
                src="https://i.ibb.co/s9qjYq20/photo-1721322800607-8c38375eef04.jpg"
                className="rounded-xl shadow-md w-full object-cover"
              />
            </div>
          </div>

          {/* Navigation Arrows */}
          <div className="absolute left-5 right-5 top-1/2 transform -translate-y-1/2 flex justify-between px-4">
            <a
              href="#slide1"
              className="btn btn-circle bg-base-100 text-base-content shadow-md"
            >
              ❮
            </a>
            <a
              href="#slide3"
              className="btn btn-circle bg-base-100 text-base-content shadow-md"
            >
              ❯
            </a>
          </div>
        </div>
        <div id="slide3" className="carousel-item relative w-full">
          <div className="flex flex-col lg:flex-row items-center justify-center w-full max-w-6xl mx-auto px-6 gap-12">
            {/* Left Side - Text Content */}
            <div className="text-center lg:text-left max-w-xl">
              <h1 className="text-4xl font-bold text-base-content mb-4">
                <Typewriter
                  words={["Safe & Secure Connections."]}
                  loop={0}
                  cursor
                  cursorStyle="|"
                  typeSpeed={150}
                  deleteSpeed={100}
                  delaySpeed={1000}
                ></Typewriter>
              </h1>
              <p className="text-base-content opacity-65 mb-6">
                Connect with verified users and find your ideal living situation
              </p>
              <div className="flex justify-center lg:justify-start gap-4">
                <button
                  className="btn bg-violet-600 hover:bg-violet-800
                   text-base-100 px-6 py-2 rounded-md "
                >
                  Browse Listing
                </button>
                <NavLink
                  to={"/signup"}
                  className="btn px-6 py-2 bg-base-100 hover:bg-base-300 rounded-md "
                >
                  Sign Up For Free
                </NavLink>
              </div>
            </div>

            {/* Right Side - Image */}
            <div className="w-full lg:w-[500px]">
              <img
                src="https://i.ibb.co/3yf1dMMT/photo-1581091226825-a6a2a5aee158.jpg"
                className="rounded-xl shadow-md w-full object-cover"
              />
            </div>
          </div>

          {/* Navigation Arrows */}
          <div className="absolute left-5 right-5 top-1/2 transform -translate-y-1/2 flex justify-between px-4">
            <a
              href="#slide2"
              className="btn btn-circle bg-base-100 text-base-content shadow-md"
            >
              ❮
            </a>
            <a
              href="#slide1"
              className="btn btn-circle bg-base-100 text-base-content shadow-md"
            >
              ❯
            </a>
          </div>
        </div>
      </div>
    </>
  );
};

export default Slider;
