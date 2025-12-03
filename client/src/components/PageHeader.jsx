import React from "react";
import { Link } from "react-router-dom";

const PageHeader = ({ title, path }) => {
  return (
    <div className="py-16 mt-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-md shadow-sm flex items-center justify-center">
      <div className="text-center">
        <h2 className="text-4xl font-semibold text-primary mb-2">{title}</h2>

        <p className="text-sm text-gray-600">
          <Link to="/" className="font-medium text-blue-600 hover:underline">
            Home
          </Link>{" "}
          / <span className="text-gray-800">{path}</span>
        </p>
      </div>
    </div>
  );
};

export default PageHeader;