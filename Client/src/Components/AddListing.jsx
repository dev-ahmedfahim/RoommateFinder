import React, { useContext, useEffect, useState } from "react";
import { AuthContext } from "../Context/AuthContext";
import toast from "react-hot-toast";

const AddListing = () => {
  const { currentUser } = useContext(AuthContext);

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

  useEffect(() => {
    if (currentUser) {
      setFormData((prevFormData) => ({
        ...prevFormData,
        yourName: currentUser.displayName || "",
        yourEmail: currentUser.email || "",
      }));
    }
  }, [currentUser]);

  const [message, setMessage] = useState("");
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

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    if (type === "checkbox" && name === "lifestylePrefs") {
      let newPrefs = [...formData.lifestylePrefs];
      if (checked) {
        newPrefs.push(value);
      } else {
        newPrefs = newPrefs.filter((pref) => pref !== value);
      }
      setFormData({ ...formData, lifestylePrefs: newPrefs });
    } else if (type === "checkbox" && name === "available") {
      setFormData({ ...formData, available: checked });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Basic validation example
    if (
      !formData.title ||
      !formData.location ||
      !formData.rent ||
      !formData.contactInfo
    ) {
      setMessage("Please fill all required fields.");
      return;
    }

    try {
      const res = await fetch(
        "https://rommate-finder-server-side.vercel.app/listings",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            ...formData,
            rent: Number(formData.rent),
          }),
        }
      );
      const data = await res.json();

      if (res.ok) {
        
        toast.success("Listing added successfully!");
        setFormData({
          title: "",
          location: "",
          rent: "",
          roomType: "",
          lifestylePrefs: [],
          description: "",
          contactInfo: "",
          available: true,
          yourName: currentUser?.displayName || "Google User",
          yourEmail: currentUser?.email || "",
        });
      } else {
        setMessage(data.message || "Failed to add listing");
      }
    } catch (err) {
      setMessage("Error: " + err.message);
    }
  };

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <h1 className="text-2xl font-semibold mb-6">Add to Find Roommate</h1>
      <div className="grid md:grid-cols-2 gap-6">
        <form onSubmit={handleSubmit} className="md:col-span-1 space-y-6">
          <div className="bg-base-200 border border-base-300 shadow-md p-6 rounded-xl">
            <h2 className="text-xl font-semibold mb-2">Create a New Listing</h2>
            <h2 className="text-sm text-base-content opacity-60 mb-4">
              Fill out the form below to create your roommate finding listing
            </h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium">Title *</label>
                <input
                  name="title"
                  type="text"
                  placeholder="Looking for a roommate in NYC"
                  value={formData.title}
                  onChange={handleChange}
                  className="w-full border border-base-300 rounded-md p-3 mt-1 focus:outline-none focus:ring-2 focus:ring-violet-500"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium">Location *</label>
                <input
                  name="location"
                  type="text"
                  placeholder="Brooklyn, NY"
                  value={formData.location}
                  onChange={handleChange}
                  className="w-full border border-base-300 rounded-md p-3 mt-1 focus:outline-none focus:ring-2 focus:ring-violet-500"
                  required
                />
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex-1">
                  <label className="block text-sm font-medium">
                    Rent Amount ($/month) *
                  </label>
                  <input
                    name="rent"
                    type="number"
                    placeholder="1200"
                    value={formData.rent}
                    onChange={handleChange}
                    className="w-full border border-base-300 rounded-md p-3 mt-1 focus:outline-none focus:ring-2 focus:ring-violet-500"
                    required
                  />
                </div>
                <div className="flex-1">
                  <label className="block text-sm font-medium">
                    Room Type *
                  </label>
                  <select
                    name="roomType"
                    value={formData.roomType}
                    onChange={handleChange}
                    className="w-full border border-base-300 bg-base-100 text-base-content rounded-md p-3 mt-1 focus:outline-none focus:ring-2 focus:ring-violet-500"
                    required
                  >
                    <option value="">Select room type</option>
                    <option value="Single">Single</option>
                    <option value="Double">Double</option>
                    <option value="Studio">Studio</option>
                    <option value="Shared">Shared</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Lifestyle Preferences
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-sm">
                  {lifestyleOptions.map((pref) => (
                    <label key={pref} className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        name="lifestylePrefs"
                        value={pref}
                        checked={formData.lifestylePrefs.includes(pref)}
                        onChange={handleChange}
                      />
                      <span>{pref}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium">Description</label>
                <textarea
                  name="description"
                  rows="4"
                  placeholder="Describe the place, what you're looking for in a roommate, etc."
                  value={formData.description}
                  onChange={handleChange}
                  className="w-full border border-base-300 rounded-md p-3 mt-1 focus:outline-none focus:ring-2 focus:ring-violet-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium">
                  Contact Info *
                </label>
                <input
                  name="contactInfo"
                  type="text"
                  placeholder="Phone number or preferred contact method"
                  value={formData.contactInfo}
                  onChange={handleChange}
                  className="w-full border border-base-300 rounded-md p-3 mt-1 focus:outline-none focus:ring-2 focus:ring-violet-500"
                  required
                />
              </div>

              <div className="flex items-center space-x-2">
                <input
                  name="available"
                  type="checkbox"
                  checked={formData.available}
                  onChange={handleChange}
                />
                <label className="text-sm">Currently Available</label>
              </div>

              <div>
                <label className="block text-sm font-medium">Your Name</label>
                <input
                  name="yourEmail"
                  type="email"
                  placeholder="Your Name"
                  value={formData.yourName}
                  readOnly
                  className="w-full border border-base-300 rounded-md p-3 mt-1 focus:outline-none focus:ring-2 focus:ring-violet-500 bg-base-300  cursor-not-allowed text-base-content opacity-60"
                />
              </div>

              <div>
                <label className="block text-sm font-medium">Your Email</label>
                <input
                  name="yourEmail"
                  type="email"
                  placeholder="Your Email"
                  value={formData.yourEmail}
                  readOnly
                  className="w-full border border-base-300 rounded-md p-3 mt-1 focus:outline-none focus:ring-2 focus:ring-violet-500 bg-base-300  cursor-not-allowed text-base-content opacity-60"
                />
              </div>

              <button
                type="submit"
                className="bg-violet-600 text-white rounded-md px-4 py-2 w-full mt-4 hover:bg-violet-700"
              >
                Add Listing
              </button>

              {message && (
                <p className="mt-3 text-center text-sm text-green-600">
                  {message}
                </p>
              )}
            </div>
          </div>
        </form>

        <div className="col-span-1 space-y-6">
          <div className="bg-base-200 border border-base-300 shadow-md p-6 rounded-xl">
            <h2 className="text-lg font-semibold mb-2">Listing Preview</h2>
            <p className="text-sm text-base-content opacity-60">
              Here’s how your listing will appear to others
            </p>
            <div className="mt-4">
              <h3 className="font-semibold">
                {formData.title || "Your Listing Title"}
              </h3>
              <p className="text-sm text-base-content opacity-60">
                ${formData.rent ? formData.rent : 0}/month
              </p>
              <p className="text-sm text-base-content opacity-60">
                {formData.roomType || "Room Type"}
              </p>
              <div className="flex items-center space-x-2 mt-2">
                <div className="w-8 h-8 rounded-full bg-gray-300" />
                <div>
                  <p className="text-sm font-medium">
                    {formData.yourName || "Google User"}
                  </p>
                  <p className="text-xs text-base-content opacity-60">
                    {formData.yourEmail || "google@example.com"}
                  </p>
                </div>
              </div>
              <p
                className={`text-sm mt-1 ${
                  formData.available ? "text-green-600" : "text-red-600"
                }`}
              >
                ● {formData.available ? "Available" : "Not Available"}
              </p>
              {formData.description && (
                <p className="mt-2 text-sm text-base-content opacity-85">
                  {formData.description}
                </p>
              )}
              {formData.lifestylePrefs.length > 0 && (
                <div className="mt-2 text-xs text-gray-600">
                  <strong>Lifestyle Preferences:</strong>{" "}
                  {formData.lifestylePrefs.join(", ")}
                </div>
              )}
            </div>
          </div>

          <div className="bg-base-200 border border-base-300 shadow-md p-6 rounded-xl">
            <h2 className="text-lg font-semibold mb-2">
              Tips for a Great Listing:
            </h2>
            <ul className="list-disc pl-5 text-sm text-base-content opacity-85 space-y-1">
              <li>Use a specific, descriptive title</li>
              <li>Include important details about the space</li>
              <li>Be clear about your expectations</li>
              <li>Mention nearby amenities or transportation</li>
              <li>Be honest about any quirks or limitations</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddListing;
