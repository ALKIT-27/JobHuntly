import React from "react";
import { FiMapPin, FiSearch } from "react-icons/fi";

const Banner = ({ query, handleInputChange }) => {
  const locations = [
    "Bangalore",
    "Mumbai",
    "Delhi",
    "Hyderabad",
    "Chennai",
    "Pune",
    "Noida",
    "Gurgaon",
    "Kolkata",
    "Ahmedabad",
  ];

  const handleSubmit = (e) => {
    // prevent full page reload
    e.preventDefault();
    // if later you want to trigger a search, you can do it here
  };

  return (
    <div className="max-w-screen-2xl container mx-auto xl:px-24 px-4 py-14 md:py-20">
      <h1 className="text-5xl font-bold text-primary mb-3">
        Find your <span className="text-blue">new job</span> today
      </h1>
      <p className="text-lg text-black/70 mb-8">
        Thousands of jobs in the software, engineering and technology sector are
        waiting for you.
      </p>

      {/* SEARCH FORM */}
      <form onSubmit={handleSubmit}>
        <div className="flex justify-start md:flex-row flex-col md:gap-0 gap-4">
          {/* Position Input (Left) */}
          <div className="relative flex md:rounded-s-md rounded shadow-sm ring-1 ring-inset focus-within:ring-2 focus-within:ring-indigo-600 md:w-1/2 w-full">
            <FiSearch className="absolute mt-2.5 ml-2 text-gray-400" />
            <input
              type="text"
              placeholder="Position that you are looking for..."
              className="block flex-1 border bg-transparent py-1.5 pl-8 text-gray-900 placeholder:text-gray-400 sm:text-sm sm:leading-6"
              onChange={handleInputChange}
              value={query}
            />
          </div>

          {/* Location Input (Right) with Suggestions */}
          <div className="relative flex md:rounded-none rounded shadow-sm ring-1 ring-inset focus-within:ring-2 focus-within:ring-indigo-600 md:w-1/3 w-full">
            <FiMapPin className="absolute mt-2.5 ml-2 text-gray-400" />

            <input
              list="locationList"
              type="text"
              placeholder="Location"
              className="block flex-1 border bg-transparent py-1.5 pl-8 text-gray-900 placeholder:text-gray-400 sm:text-sm sm:leading-6"
            />

            {/* Cities Suggestion List */}
            <datalist id="locationList">
              {locations.map((city, index) => (
                <option key={index} value={city} />
              ))}
            </datalist>
          </div>

          {/* Search Button */}
          <button
            type="submit"
            className="bg-blue py-2 px-8 text-white md:rounded-none rounded"
          >
            Search
          </button>
        </div>
      </form>
    </div>
  );
};

export default Banner;