import React from "react";
import { NavLink } from "react-router";

const RoommateCta = () => {
  return (
    <div className="bg-violet-400 dark:bg-violet-600 text-base-100 text-center py-16 px-4">
      <h2 className="text-2xl md:text-3xl font-bold mb-4">
        Ready to Find Your Perfect Roommate?
      </h2>
      <p className="text-base md:text-lg max-w-2xl mx-auto mb-8">
        Join thousands of users who have successfully found compatible roommates
        on our platform.
      </p>
      <div className="flex flex-col sm:flex-row justify-center gap-4">
        <NavLink
          to={"/signup"}
          className="bg-base-100 text-violet-600 font-semibold py-3 px-6 rounded-md hover:bg-base-100 transition"
        >
          Sign Up Now
        </NavLink>
        <NavLink
          to={"/browse-listing"}
          className="bg-base-100 text-violet-600 font-semibold py-3 px-6 rounded-md hover:bg-base-100 transition"
        >
         
          Browse Listings
        </NavLink>
      </div>
    </div>
  );
};

export default RoommateCta;
