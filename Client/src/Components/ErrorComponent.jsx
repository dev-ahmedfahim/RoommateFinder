import React from "react";
import { Link } from "react-router";

const ErrorComponent = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-white from-gray-50 to-gray-200 dark:from-gray-800 dark:to-gray-900 text-gray-800 dark:text-gray-200 p-6 text-center">
      <div className="max-w-lg w-full">
        <div className="text-7xl md:text-9xl font-bold text-violet-400 dark:text-violet-500 mb-8">
          <span role="img" aria-label="Confused face">
            🤔
          </span>
        </div>

        <h1 className="text-5xl md:text-7xl font-extrabold text-violet-600 dark:text-violet-500 mb-4">
          404
        </h1>
        <h2 className="text-2xl md:text-4xl text-gray-500 font-semibold mb-3">
          Oops! Page Not Found.
        </h2>
        <p className="text-md md:text-lg text-gray-600 dark:text-gray-400 mb-8 max-w-md mx-auto">
          It seems like the page you were looking for doesn't exist or has been
          moved. Please check the URL or head back home.
        </p>
        <Link
          to="/" // Link to your homepage
          className="inline-block px-8 py-3 bg-violet-600 hover:bg-violet-700 text-white font-semibold rounded-lg shadow-lg transform transition-transform duration-300 ease-in-out hover:scale-105 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:ring-opacity-50"
        >
          Go Back Home
        </Link>

        <p className="mt-12 text-sm text-gray-500 dark:text-gray-500">
          If you believe this is an error, please contact support.
        </p>
      </div>
    </div>
  );
};

export default ErrorComponent;
