// src/components/Navbar.jsx
import React from "react";
import { useDispatch } from "react-redux";
import { setSearchQuery } from "../store/dashboardSlice";

const Navbar = () => {
  const dispatch = useDispatch();

  const handleSearch = (e) => {
    dispatch(setSearchQuery(e.target.value));
  };

  return (
    <nav className="w-full bg-white shadow px-4 py-3 flex flex-col sm:flex-row items-center justify-between">
      <h1 className="text-2xl font-bold text-gray-800 mb-2 sm:mb-0">
        Dashboard
      </h1>
      <div className="flex flex-col sm:flex-row items-center w-full sm:w-auto gap-2">
        <input
          type="text"
          placeholder="Search widgets..."
          onChange={handleSearch}
          className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full sm:w-64"
        />
      
      </div>
    </nav>
  );
};

export default Navbar;
