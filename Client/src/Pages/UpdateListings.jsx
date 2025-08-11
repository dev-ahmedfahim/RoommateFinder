// src/Pages/UpdateListingPage.jsx
import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router";
import axios from "axios";

import toast from "react-hot-toast";

const UpdateListings = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    location: "",
    rent: "",
    roomType: "",
    lifestylePrefs: [],
    description: "",
    contactInfo: "",
    available: true,
    yourName: "",
    yourEmail: "",
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const lifestyleOptions = [
    "Pet Friendly",
    "Smoking Allowed",
    "Night Owl",
    "Early Riser",
    "Student Friendly",
    "Professional",
    "Vegan/Vegetarian",
    "Quiet",
    "Social",
  ];

  // Fetch existing listing data
  useEffect(() => {
    setLoading(true);
    axios
      .get(`https://rommate-finder-server-side.vercel.app/listings/${id}`)
      .then((response) => {
        const listingData = response.data;

        setFormData({
          title: listingData.title || "",
          location: listingData.location || "",
          rent: listingData.rent || "",
          roomType: listingData.roomType || "",
          lifestylePrefs: listingData.lifestylePrefs || [],
          description: listingData.description || "",
          contactInfo: listingData.contactInfo || "",
          available:
            listingData.available !== undefined ? listingData.available : true,
          yourName: listingData.yourName || "",
          yourEmail: listingData.yourEmail || "",
        });
        setLoading(false);
      })
      .catch((err) => {
        console.error("Failed to fetch listing data:", err);
        setError(
          "Failed to load listing data. " +
            (err.response?.data?.message || err.message)
        );
        toast.error("Failed to load listing data.");
        setLoading(false);
      });
  }, [id]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (type === "checkbox" && name === "lifestylePrefs") {
      setFormData((prev) => ({
        ...prev,
        lifestylePrefs: checked
          ? [...prev.lifestylePrefs, value]
          : prev.lifestylePrefs.filter((pref) => pref !== value),
      }));
    } else if (type === "checkbox" && name === "available") {
      setFormData((prev) => ({ ...prev, available: checked }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    const { yourName, yourEmail, ...updateData } = formData;

    const dataToSubmit = {
      ...updateData,
      rent: Number(updateData.rent),
    };

    try {
      await axios.put(
        `https://rommate-finder-server-side.vercel.app/listings/${id}`,
        dataToSubmit
      );
      toast.success("Listing updated successfully!");

      navigate("/my-listing");
    } catch (err) {
      console.error("Failed to update listing:", err);
      setError(
        "Failed to update listing. " +
          (err.response?.data?.message || err.message)
      );
      toast.error(
        "Failed to update listing. " +
          (err.response?.data?.message || "Please try again.")
      );
    }
  };

  if (loading)
    return (
      <div className="p-6 text-center">
        <span className="loading loading-spinner loading-lg"></span>
      </div>
    );

  return (
    <div className="p-6 max-w-4xl mx-auto text-base-content">
      <h1 className="text-3xl font-semibold mb-8 text-center">
        Update Your Listing
      </h1>
      {error && (
        <p className="text-red-500 text-center mb-4 bg-red-100 p-3 rounded">
          {error}
        </p>
      )}
      <form
        onSubmit={handleSubmit}
        className="space-y-6 bg-base-100 p-8 shadow-xl rounded-lg border border-base-200"
      >
        <div>
          <label className="block text-sm font-medium text-base-content">
            Your Name
          </label>
          <input
            type="text"
            name="yourName"
            value={formData.yourName}
            readOnly
            className="mt-1 block w-full px-3 py-2 border border-base-300 rounded-md shadow-sm bg-base-200 text-base-content opacity-70 cursor-not-allowed focus:outline-none sm:text-sm"
          />
        </div>

        {/* Your Email (Read-only) */}
        <div>
          <label className="block text-sm font-medium text-base-content">
            Your Email
          </label>
          <input
            type="email"
            name="yourEmail"
            value={formData.yourEmail}
            readOnly
            className="mt-1 block w-full px-3 py-2 border border-base-300 rounded-md shadow-sm bg-base-200 text-base-content opacity-70 cursor-not-allowed focus:outline-none sm:text-sm"
          />
        </div>

        {/* Title */}
        <div>
          <label
            htmlFor="title"
            className="block text-sm font-medium text-base-content"
          >
            Title *
          </label>
          <input
            type="text"
            name="title"
            id="title"
            value={formData.title}
            onChange={handleChange}
            required
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-violet-500 focus:border-violet-500 sm:text-sm"
          />
        </div>

        {/* Location */}
        <div>
          <label
            htmlFor="location"
            className="block text-sm font-medium text-base-content"
          >
            Location *
          </label>
          <input
            type="text"
            name="location"
            id="location"
            value={formData.location}
            onChange={handleChange}
            required
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-violet-500 focus:border-violet-500 sm:text-sm"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Rent Amount */}
          <div>
            <label
              htmlFor="rent"
              className="block text-sm font-medium text-base-content"
            >
              Rent Amount ($/month) *
            </label>
            <input
              type="number"
              name="rent"
              id="rent"
              value={formData.rent}
              onChange={handleChange}
              required
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-violet-500 focus:border-violet-500 sm:text-sm"
            />
          </div>
          {/* Room Type */}
          <div>
            <label
              htmlFor="roomType"
              className="block text-sm font-medium text-base-content"
            >
              Room Type *
            </label>
            <select
              name="roomType"
              id="roomType"
              value={formData.roomType}
              onChange={handleChange}
              required
              className="mt-1 block w-full px-3 py-2 border border-base-300 bg-base-100 text-base-content rounded-md shadow-sm focus:ring-primary focus:border-primary sm:text-sm"
            >
              <option value="">Select room type</option>
              <option value="Single">Single</option>
              <option value="Double">Double</option>
              <option value="Studio">Studio</option>
              <option value="Shared">Shared</option>
            </select>
          </div>
        </div>

        {/* Lifestyle Preferences */}
        <div>
          <label className="block text-sm font-medium text-base-content mb-1">
            Lifestyle Preferences
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-2 text-sm">
            {lifestyleOptions.map((pref) => (
              <label key={pref} className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  name="lifestylePrefs"
                  value={pref}
                  checked={formData.lifestylePrefs.includes(pref)}
                  onChange={handleChange}
                  className="focus:ring-violet-500 h-4 w-4 text-violet-600 border-gray-300 rounded"
                />
                <span>{pref}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Description */}
        <div>
          <label
            htmlFor="description"
            className="block text-sm font-medium text-base-content"
          >
            Description
          </label>
          <textarea
            name="description"
            id="description"
            rows="4"
            value={formData.description}
            onChange={handleChange}
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-violet-500 focus:border-violet-500 sm:text-sm"
          ></textarea>
        </div>

        {/* Contact Info */}
        <div>
          <label
            htmlFor="contactInfo"
            className="block text-sm font-medium text-base-content"
          >
            Contact Info *
          </label>
          <input
            type="text"
            name="contactInfo"
            id="contactInfo"
            value={formData.contactInfo}
            onChange={handleChange}
            required
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-violet-500 focus:border-violet-500 sm:text-sm"
          />
        </div>

        {/* Availability */}
        <div className="flex items-center">
          <input
            type="checkbox"
            name="available"
            id="available"
            checked={formData.available}
            onChange={handleChange}
            className="focus:ring-violet-500 h-4 w-4 text-violet-600 border-gray-300 rounded"
          />
          <label
            htmlFor="available"
            className="ml-2 block text-sm text-base-content"
          >
            Currently Available
          </label>
        </div>

        <div className="flex justify-end gap-4 pt-4">
          <button
            type="button"
            onClick={() => navigate("/my-listing")}
            className="py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-base-content hover:bg-base-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-violet-500"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-violet-600 hover:bg-violet-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-violet-500"
          >
            Update Listing
          </button>
        </div>
      </form>
    </div>
  );
};

export default UpdateListings;
