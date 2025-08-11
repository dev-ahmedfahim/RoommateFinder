import React, { useContext, useEffect, useState } from "react";
import { CiSquarePlus } from "react-icons/ci";
import { FaRegEdit } from "react-icons/fa";
import { AiOutlineDelete } from "react-icons/ai";
import { NavLink } from "react-router";
import axios from "axios";
import { AuthContext } from "../Context/AuthContext";
import Swal from "sweetalert2";

const MyListingComponent = () => {
  const { currentUser } = useContext(AuthContext);
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);

  const currentUserEmail = currentUser?.email || "";

  useEffect(() => {
    if (!currentUserEmail) {
      setLoading(false);
      setListings([]);
      return;
    }
    const fetchListings = async () => {
      try {
        const response = await axios.get(
          "https://rommate-finder-server-side.vercel.app/listings"
        );

        const data = response.data;
        console.log("Fetched response:", data);

        if (!Array.isArray(data)) {
          throw new Error("Listings data is not an array.");
        }

        const userListings = data.filter(
          (listing) => listing.yourEmail === currentUserEmail
        );

        setListings(userListings);
      } catch (error) {
        console.error("Error fetching listings:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchListings();
  }, []);

  const handleDelete = async (id) => {
    //
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          await axios.delete(
            //
            `https://rommate-finder-server-side.vercel.app/listings/${id}`
          );

          setListings((prevListings) =>
            prevListings.filter((listing) => listing._id !== id)
          ); //

          Swal.fire({
            title: "Deleted!",
            text: "Your listing has been deleted.",
            icon: "success",
          });
        } catch (error) {
          //
          console.error("Delete failed:", error);

          Swal.fire({
            title: "Failed!",
            text: "Could not delete the listing. Please try again.",
            icon: "error",
          });
        }
      }
    });
  };

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row gap-4 justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">My Listings</h1>
        <NavLink
          to={"/add-listing"}
          className="bg-violet-600 text-base-100 px-4 py-2 rounded-md hover:bg-violet-700 flex items-center space-x-2"
        >
          <CiSquarePlus size={25} />
          <span>Add New Listing</span>
        </NavLink>
      </div>

      <div className="bg-base-200 border border-base-300 shadow-md rounded-xl overflow-x-auto">
        <div className="p-6">
          <h2 className="text-xl font-semibold mb-1">
            Your Roommate Finding Listings
          </h2>
          <p className="text-sm text-base-content opacity-65 mb-4">
            Manage the listings you’ve created to find roommates
          </p>

          {loading ? (
            <p>Loading...</p>
          ) : listings.length === 0 ? (
            <p>No listings found.</p>
          ) : (
            <table className="min-w-full text-sm table-auto">
              <thead>
                <tr className="text-left text-base-content opacity-65 border-b">
                  <th className="py-2 px-4">Title</th>
                  <th className="py-2 px-4">Location</th>
                  <th className="py-2 px-4 hidden md:table-cell">Rent</th>
                  <th className="py-2 px-4 hidden md:table-cell">Status</th>
                  <th className="py-2 px-4">Actions</th>
                </tr>
              </thead>
              <tbody className="text-base-content">
                {listings.map((listing) => (
                  <tr key={listing._id} className="border-t border-base-300">
                    <td className="py-3 px-4 font-medium">{listing.title}</td>
                    <td className="py-3 px-4">{listing.location}</td>
                    <td className="py-3 px-4 hidden md:table-cell">
                      ${listing.rent}/month
                    </td>
                    <td className="py-3 px-4 hidden md:table-cell">
                      <span
                        className={`${
                          listing.available
                            ? "bg-violet-600 text-white"
                            : "bg-gray-500 text-white"
                        } px-3 py-1 rounded-full text-xs`}
                      >
                        {listing.available ? "Available" : "Unavailable"}
                      </span>
                    </td>
                    <td className="py-3 px-4 space-y-2 md:space-y-0 md:space-x-2 flex flex-col md:flex-row">
                      <NavLink
                        to={`/edit-listing/${listing._id}`}
                        className="border border-base-300 px-3 py-1 rounded-md hover:bg-base-100 flex items-center justify-center space-x-1"
                      >
                        <FaRegEdit size={15} />
                        <span>Edit</span>
                      </NavLink>
                      <button
                        onClick={() => handleDelete(listing._id)}
                        className="border border-red-500 text-red-600 px-3 py-1 rounded-md hover:bg-red-50 flex items-center justify-center space-x-1"
                      >
                        <AiOutlineDelete size={15} />
                        <span>Delete</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      <div className="mt-8 bg-base-200 border border-base-300 shadow-md rounded-xl p-6">
        <h2 className="text-xl font-semibold mb-4">Listing Statistics</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-base-100 p-4 rounded-lg text-center">
            <p className="text-sm text-base-content opacity-70">Total Listings</p>
            <p className="text-2xl font-semibold">{listings.length}</p>
          </div>
          <div className="bg-base-100 p-4 rounded-lg text-center">
            <p className="text-sm text-base-content opacity-70">Active Listings</p>
            <p className="text-2xl font-semibold">
              {listings.filter((l) => l.available).length}
            </p>
          </div>
          {/* For Total Views, you can add logic if you track views */}
          <div className="bg-base-100 p-4 rounded-lg text-center">
            <p className="text-sm text-base-content opacity-70">Total Views</p>
            <p className="text-2xl font-semibold">69</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MyListingComponent;
