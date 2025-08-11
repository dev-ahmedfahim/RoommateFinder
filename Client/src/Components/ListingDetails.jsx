import React, { useState, useEffect, useContext } from "react";
import { useParams } from "react-router";
import { AuthContext } from "../Context/AuthContext";
import { IoLocationOutline } from "react-icons/io5";

export default function ListingDetails() {
  const { currentUser } = useContext(AuthContext);
  const { id } = useParams();
  const [listing, setListing] = useState(null);
  const [liked, setLiked] = useState(false);
  const [loading, setLoading] = useState(true);

  const [localLikeCount, setLocalLikeCount] = useState(5);

  useEffect(() => {
    fetch(`https://rommate-finder-server-side.vercel.app/listings/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setListing(data);
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
  }, [id]);

  const handleLikeClick = () => {
    setLocalLikeCount((prevCount) => prevCount + 1);

    if (!liked) {
      setLiked(true);
    }
  };

  if (loading) {
    return (
      <section className="py-16 px-4 max-w-7xl mx-auto text-center">
        Loading listing details...
      </section>
    );
  }

  if (!listing) {
    return (
      <section className="py-16 px-4 max-w-7xl mx-auto text-center text-red-600">
        Listing not found.
      </section>
    );
  }

  const isOwnPost = currentUser?.email === listing?.yourEmail;

  return (
    <section className="py-16 px-4 max-w-7xl mx-auto">
      <div className="mb-4 text-sm text-base-content opacity-80">
        {localLikeCount} people interested in
      </div>
      <h1 className="text-2xl font-bold text-base-content mb-2">
        {listing.title}
      </h1>
      <p className="text-base-content opacity-80 mb-6 flex items-center">
        <IoLocationOutline size={20} /> {listing.location}
      </p>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="p-6 shadow-md border border-base-200 rounded-lg bg-base-200">
            <h3 className="text-lg font-semibold mb-2">Listing Details</h3>
            <p className="text-xl font-bold text-base-content mb-1">
              ${listing.rent}/month
            </p>
            <p className="text-sm mb-4 text-base-content opacity-90">
              Room Type: <strong>{listing.roomType}</strong>
            </p>
            <p className="font-medium text-base-content mb-2">Description</p>
            <p className="text-sm text-base-content opacity-90 mb-4">
              {listing.description}
            </p>

            <h4 className="font-medium text-base-content mb-2">
              Lifestyle Preferences
            </h4>
            <div className="flex gap-2 flex-wrap">
              {listing.lifestylePrefs?.map((tag, idx) => (
                <span
                  key={idx}
                  className="text-xs bg-[#f59e0b40] px-2 py-0.5 rounded-full border"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="mt-6">
              <button
                onClick={handleLikeClick}
                disabled={isOwnPost}
                title={
                  isOwnPost
                    ? "You cannot like your own post"
                    : "Express interest"
                }
                className="flex items-center gap-2 px-4 py-2 border rounded-md hover:bg-base-100 transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                ❤️ Express Interest
              </button>
              {isOwnPost && (
                <p className="text-xs text-base-content opacity-60 mt-1">
                  * You cannot express interest in your own post.
                </p>
              )}
              {liked && (
                <p className="text-sm text-base-content opacity-80 mt-2">
                  Contact: <strong>{listing.contactInfo}</strong>
                </p>
              )}
              {!liked &&
                !isOwnPost && ( //
                  <p className="text-xs text-base-content opacity-60 mt-1">
                    * Click the button to reveal contact information
                  </p>
                )}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="p-6 shadow-md border border-base-200 rounded-lg bg-base-200">
            <h4 className="font-semibold mb-2">About the Poster</h4>
            <div className="flex items-center gap-2">
              {/* <img
                src={currentUser.photoURL}
                alt=""
                className="w-8 h-8 rounded-full   flex items-center justify-center font-bold"
              ></img> */}
              <div>
                <p className="font-medium text-base-content">
                  {listing?.yourName}
                </p>
                <p className="text-sm text-base-content opacity-80">
                  {listing?.yourEmail}
                </p>
              </div>
            </div>
          </div>

          <div className="p-6 shadow-md border border-base-200 rounded-lg bg-base-200">
            <h4 className="font-semibold mb-2">Location</h4>
            <p className="text-sm text-base-content opacity-60 mb-2">
              {listing.location}
            </p>
            <div className="bg-base-100 p-4 text-center rounded text-sm text-base-content opacity-80">
              Approximate location shown to protect privacy
            </div>
            <p className="text-xs text-base-content opacity-60 mt-2">
              Specific address and directions will be shared when you connect
              with the poster.
            </p>
          </div>

          <div className="p-6 shadow-md border border-base-200 rounded-lg bg-base-200">
            <h4 className="font-semibold mb-2">Safety Tips</h4>
            <ul className="text-sm text-base-content opacity-60 list-disc list-inside space-y-1">
              <li>Meet in a public place first</li>
              <li>Don't share personal financial information</li>
              <li>Trust your instincts</li>
              <li>Consider bringing a friend when viewing</li>
              <li>Verify all information before signing anything</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
