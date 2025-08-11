import React, { useEffect, useState } from "react";
import { Link, NavLink } from "react-router";
import axios from "axios";
import ListingCard from "./ListingCard";
import { FaArrowRight } from "react-icons/fa6";

export default function FeaturedRoommates() {
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchFeatured() {
      try {
        const response = await axios.get(
          "https://rommate-finder-server-side.vercel.app/listings/featured"
        );
        setListings(response.data);
      } catch (err) {
        setError("Failed to fetch listings! Please refresh the page.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    fetchFeatured();
  }, []);

  if (loading) return <p>Loading featured listings...</p>;
  if (error) return <p className="p-10 text-center text-2xl text-red-500">{error}</p>;

  return (
    <section className="py-16 bg-base-100">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center">
          <h2 className="text-3xl font-bold mb-8">Featured Roommates</h2>
          <NavLink
            to={"/browse-listing"}
            className={
              "text-xl flex items-center gap-1 text-violet-600 hover:text-violet-800"
            }
          >
            Show All
            <FaArrowRight />
          </NavLink>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {listings.length === 0 ? (
            <p>No available listings found.</p>
          ) : (
            listings.map((listing) => (
              <ListingCard key={listing._id} listing={listing} />
            ))
          )}
        </div>
      </div>
    </section>
  );
}
