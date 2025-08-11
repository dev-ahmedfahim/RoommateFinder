import React, { useContext } from "react";
import { Link } from "react-router";
import { IoLocationOutline } from "react-icons/io5";
import { AuthContext } from "../Context/AuthContext";

const ListingCard = ({ listing }) => {
  const { theme } = useContext(AuthContext);
  return (
    <>
     
      <div className="card bg-base-200 p-6 rounded-lg border border-base-300 shadow-sm hover:shadow-md transition flex flex-col h-full">
      
        <div className="flex-grow">
          <div className="flex justify-between items-start mb-2">
            <h3 className="font-semibold text-lg text-base-content truncate">
              {listing.title}
            </h3>
            <span
              className={`text-xs text-white px-2 py-0.5 rounded-full ${
                listing.available ? "bg-violet-600" : "bg-gray-500"
              }`}
            >
              {listing.available ? "Available" : "Unavailable"}{" "}
            </span>
          </div>
          <p className="text-sm text-base-content opacity-70 mb-2 flex items-center">
            <IoLocationOutline size={20} /> {listing.location}
          </p>
          <p className="text-lg font-semibold text-base-content">
            ${listing.rent}/month
          </p>
          <p className="text-sm text-base-content opacity-80">
            {listing.roomType} room
          </p>

          <div className="flex flex-wrap gap-2 my-3">
            {listing.lifestylePrefs.map((tag, idx) => (
              <span
                key={idx}
                className="text-xs bg-[#f59e0b40] text-base-content px-2 py-0.5 rounded-full border border-base-300"
              >
                {tag}
              </span>
            ))}
          </div>

          <p className="text-sm text-base-content opacity-80 mb-4">
            {listing.description}
          </p>
        </div>

       
        <Link
          to={`/details/${listing._id}`}
          className="w-full block text-center py-2 border rounded-md bg-violet-600 hover:bg-violet-800 text-base-100 transition"
        >
          See more
        </Link>
      </div>
    </>
  );
};

export default ListingCard;
