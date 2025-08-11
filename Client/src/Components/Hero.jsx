import Lottie from "lottie-react";
import animation from "../assets/animation02.json"



export default function Hero() {
  return (
    <section className=" w-full py-16 bg-base-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Text */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-base-content">
            How <span className="text-violet-600">RoomMate</span>
            <span className="text-[#f59e0b]">Finder</span> Works
          </h2>
          <p className="mt-2 text-base-content opacity-80">
            Find your ideal roommate in minutes
          </p>
        </div>

        {/* Content */}
        <div className=" flex flex-col lg:flex-row items-center justify-between gap-10">
          {/* Steps */}
          <div className=" space-y-8 max-w-lg w-full">
            {/* Step 1 */}
            <div className="flex items-start">
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-violet-600 text-base-100 flex items-center justify-center text-lg font-bold">
                1
              </div>
              <div className="ml-4">
                <h4 className="text-lg font-semibold text-base-content">
                  Create Your Profile
                </h4>
                <p className="text-base-content opacity-80 text-sm">
                  Sign up and build your profile with your preferences,
                  lifestyle, and budget requirements.
                </p>
              </div>
            </div>

            {/* Step 2 */}
            <div className="flex items-start">
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-violet-600 text-base-100 flex items-center justify-center text-lg font-bold">
                2
              </div>
              <div className="ml-4">
                <h4 className="text-lg font-semibold text-base-content">
                  Browse Listings
                </h4>
                <p className="text-base-content opacity-80 text-sm">
                  Browse hundreds of listings or create your own to find your
                  perfect match.
                </p>
              </div>
            </div>

            {/* Step 3 */}
            <div className="flex items-start">
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-violet-600 text-base-100 flex items-center justify-center text-lg font-bold">
                3
              </div>
              <div className="ml-4">
                <h4 className="text-lg font-semibold text-base-content">
                  Connect & Confirm
                </h4>
                <p className="text-base-content opacity-80 text-sm">
                  Like listings to reveal contact details and connect with
                  potential roommates.
                </p>
              </div>
            </div>
          </div>

          {/* Visual (Replace with animation or image later) */}
          <div className="w-1/2 lg:w-1/3 flex justify-center">
            <Lottie animationData={animation}></Lottie>
          </div>
        </div>
      </div>
    </section>
  );
}
