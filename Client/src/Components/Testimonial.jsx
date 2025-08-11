import React from "react";
import { FaRegMessage } from "react-icons/fa6";

const testimonials = [
  {
    quote:
      "I found my perfect roommate within days! The platform made it easy to connect with people who matched my preferences.",
    name: "Jennifer K.",
    subtitle: "Student, Chicago",
  },
  {
    quote:
      "As someone new to the city, this platform was a lifesaver. I connected with a roommate who had similar interests and work schedule.",
    name: "Marcus T.",
    subtitle: "Professional, New York",
  },
  {
    quote:
      "I was worried about finding a pet-friendly roommate, but the filtering options made it so simple. Now my dog and I have a great new home!",
    name: "Sophia R.",
    subtitle: "Dog Owner, Austin",
  },
];

export default function Testimonials() {
  return (
    <section className="py-16 bg-base-200">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold text-base-content mb-4">
          Happy Roommates
        </h2>
        <p className="text-base-content mb-10">
          See what others are saying about their experience with{" "}
          <span className="text-violet-600">RoomMate</span>
          <span className="text-[#f59e0b]">Finder</span>
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((item, index) => (
            <div
              key={index}
              className="bg-base-100 dark:bg-base-300 rounded-xl p-6 border border-base-300 shadow-sm hover:shadow-md transition"
            >
              <div className="flex flex-col items-center">
                <div className="bg-blue-100 p-3 rounded-full mb-4">
                  <FaRegMessage className="text-primary w-6 h-6" />
                </div>
                <p className="italic text-base-content text-sm mb-4 text-center">
                  "{item.quote}"
                </p>
                <h4 className="font-semibold text-base-content">{item.name}</h4>
                <span className="text-sm text-violet-600">{item.subtitle}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
