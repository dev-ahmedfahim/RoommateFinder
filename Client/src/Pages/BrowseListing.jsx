// File: src/Pages/BrowseListing.jsx

import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router"; 

const BrowseListing = () => {
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchAllListings = async () => {
      try {
        setLoading(true);
       
        const response = await axios.get(
          "https://rommate-finder-server-side.vercel.app/listings"
        );
        setListings(response.data);
      } catch (err) {
        console.error("Error fetching listings:", err);
        setError(
          "Could not load listings at this time. Please try again later."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchAllListings();
  }, []);

  return (
    <section className="py-12 bg-base-100 min-h-[calc(100vh-398px)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-5">
          
          <p className="mt-4 text-lg text-base-content opacity-70 max-w-3xl mx-auto">
            Browse through all available roommate listings. Use the "See More"
            button to learn more about each opportunity.
          </p>
        </div>

       
        {loading && (
          <div className="text-center py-10">
            <span className="loading loading-spinner loading-lg text-primary"></span>
          </div>
        )}
        {error && <p className="text-center text-error py-10">{error}</p>}

        
        {!loading && !error && (
          <div className="bg-base-200 p-4 sm:p-6 rounded-2xl shadow-lg border border-base-300">
            <div className="overflow-x-auto">
              <table className="table w-full">
                {/* Table Head */}
                <thead>
                  <tr>
                    <th className="text-base">Listing Title</th>
                    <th className="text-base hidden sm:table-cell">Location</th>
                    <th className="text-base hidden md:table-cell">
                      Rent ($/month)
                    </th>
                    <th className="text-base">Status</th>
                    <th className="text-base"></th>{" "}
                    {/* For the button column */}
                  </tr>
                </thead>
                {/* Table Body */}
                <tbody>
                  {listings.map((listing) => (
                    <tr key={listing._id} className="hover">
                      {/* Title */}
                      <td>
                        <div className="font-bold">{listing.title}</div>
                        <div className="text-sm opacity-60 sm:hidden">
                          {listing.location}
                        </div>{" "}
                        {/* Show location on small screens here */}
                      </td>
                      {/* Location */}
                      <td className="hidden sm:table-cell">
                        {listing.location}
                      </td>
                      {/* Rent */}
                      <td className="hidden md:table-cell">${listing.rent}</td>
                      {/* Availability Status */}
                      <td>
                        <span
                          className={`badge badge-sm ${
                            listing.available
                              ? "bg-violet-600 text-white"
                              : "bg-gray-500 text-white"
                          }`}
                        >
                          {listing.available ? "Available" : "Unavailable"}
                        </span>
                      </td>
                      {/* "See More" Button */}
                      <th>
                        <Link
                          to={`/details/${listing._id}`}
                          className="btn border border-gray-300 btn-xs"
                        >
                          See More
                        </Link>
                      </th>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default BrowseListing;
