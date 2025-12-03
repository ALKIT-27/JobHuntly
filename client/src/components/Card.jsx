import React from "react";
import { Link } from "react-router-dom";
import {
  FiCalendar,
  FiClock,
  FiDollarSign,
  FiMapPin
} from "react-icons/fi";

const Card = ({ data }) => {
  const {
    _id,
    companyName,
    jobTitle,
    companyLogo,
    minPrice,
    maxPrice,
    salaryType,
    jobLocation,
    employmentType,
    postingDate,
    description
  } = data;

  return (
    <section className="card p-4 border rounded-lg shadow-sm hover:shadow-md transition cursor-pointer">
      <Link
        to={`/job/${_id}`}
        className="flex gap-4 flex-col sm:flex-row items-start w-full"
      >
        {/* Company Logo */}
        <img
          src={companyLogo}
          alt={companyName}
          className="w-16 h-16 object-contain rounded bg-white border"
        />

        {/* Job Info */}
        <div className="flex flex-col">
          <h4 className="text-primary font-semibold mb-1">{companyName}</h4>
          <h3 className="text-lg font-bold mb-2">{jobTitle}</h3>

          {/* Icons + Info Row */}
          <div className="text-primary/70 text-sm flex flex-wrap gap-4 mb-2">
            <span className="flex items-center gap-1">
              <FiMapPin /> {jobLocation}
            </span>

            <span className="flex items-center gap-1">
              <FiClock /> {employmentType}
            </span>

            <span className="flex items-center gap-1">
              <FiDollarSign /> {minPrice} - {maxPrice} {salaryType}
            </span>

            <span className="flex items-center gap-1">
              <FiCalendar /> {postingDate}
            </span>
          </div>

          {/* Trimmed Description for better UI */}
          <p className="text-sm text-primary/70 leading-5">
            {description?.length > 150
              ? description.slice(0, 150) + "..."
              : description}
          </p>
        </div>
      </Link>
    </section>
  );
};

export default Card;