// job-portal-client/src/sidebar/Sidebar.jsx
import React from "react";

const Sidebar = ({ handleChange, handleClick }) => {
  return (
    <div>
      <h3 className="text-lg font-semibold mb-4">Filters</h3>

      {/* SALARY TYPE (buttons) */}
      <div className="mb-6">
        <h4 className="text-sm font-semibold mb-2">Salary Type</h4>
        <div className="inline-flex rounded-md shadow-sm border overflow-hidden">
          <button
            type="button"
            value="Hourly"
            onClick={handleClick}
            className="px-4 py-1.5 text-sm hover:bg-blue-50"
          >
            Hourly
          </button>
          <button
            type="button"
            value="Monthly"
            onClick={handleClick}
            className="px-4 py-1.5 text-sm border-l hover:bg-blue-50"
          >
            Monthly
          </button>
          <button
            type="button"
            value="Yearly"
            onClick={handleClick}
            className="px-4 py-1.5 text-sm border-l hover:bg-blue-50"
          >
            Yearly
          </button>
        </div>
      </div>

      {/* 🔽 UPDATED: SALARY RANGE (YEARLY) ONLY */}
      <div className="mb-6">
        <h4 className="text-sm font-semibold mb-2">
          Salary Range <span className="text-xs text-gray-500">(Yearly)</span>
        </h4>

        <div className="space-y-2 text-sm text-gray-700">
          <label className="flex items-center gap-2">
            <input
              type="radio"
              name="salaryRange"
              value=""
              defaultChecked
              onChange={handleChange}
            />
            <span>All</span>
          </label>

          <label className="flex items-center gap-2">
            <input
              type="radio"
              name="salaryRange"
              value="300000"        // up to 3 LPA
              onChange={handleChange}
            />
            <span>0 – 3 LPA</span>
          </label>

          <label className="flex items-center gap-2">
            <input
              type="radio"
              name="salaryRange"
              value="500000"        // up to 5 LPA
              onChange={handleChange}
            />
            <span>3 – 5 LPA</span>
          </label>

          <label className="flex items-center gap-2">
            <input
              type="radio"
              name="salaryRange"
              value="800000"        // up to 8 LPA
              onChange={handleChange}
            />
            <span>5 – 8 LPA</span>
          </label>

          <label className="flex items-center gap-2">
            <input
              type="radio"
              name="salaryRange"
              value="1000000"       // high cap, 8+ approx
              onChange={handleChange}
            />
            <span>8 LPA &amp; above</span>
          </label>
        </div>
      </div>

      {/* DATE OF POSTING (unchanged) */}
      <div className="mb-6">
        <h4 className="text-sm font-semibold mb-2">Date of Posting</h4>
        <div className="space-y-2 text-sm text-gray-700">
          <label className="flex items-center gap-2">
            <input
              type="radio"
              name="datePosting"
              value=""
              defaultChecked
              onChange={handleChange}
            />
            <span>All Time</span>
          </label>

          <label className="flex items-center gap-2">
            <input
              type="radio"
              name="datePosting"
              value="24_hours"
              onChange={handleChange}
            />
            <span>Last 24 Hours</span>
          </label>

          <label className="flex items-center gap-2">
            <input
              type="radio"
              name="datePosting"
              value="7_days"
              onChange={handleChange}
            />
            <span>Last 7 Days</span>
          </label>

          <label className="flex items-center gap-2">
            <input
              type="radio"
              name="datePosting"
              value="30_days"
              onChange={handleChange}
            />
            <span>Last 30 Days</span>
          </label>
        </div>
      </div>

      {/* EXPERIENCE LEVEL (unchanged) */}
      <div className="mb-6">
        <h4 className="text-sm font-semibold mb-2">Experience Level</h4>
        <div className="space-y-2 text-sm text-gray-700">
          <label className="flex items-center gap-2">
            <input
              type="radio"
              name="experience"
              value=""
              defaultChecked
              onChange={handleChange}
            />
            <span>All</span>
          </label>

          <label className="flex items-center gap-2">
            <input
              type="radio"
              name="experience"
              value="Fresher/No Experience"
              onChange={handleChange}
            />
            <span>Fresher / No Experience</span>
          </label>

          <label className="flex items-center gap-2">
            <input
              type="radio"
              name="experience"
              value="Internship"
              onChange={handleChange}
            />
            <span>Internship</span>
          </label>

          <label className="flex items-center gap-2">
            <input
              type="radio"
              name="experience"
              value="Remote Work"
              onChange={handleChange}
            />
            <span>Experienced / Remote</span>
          </label>
        </div>
      </div>

      {/* EMPLOYMENT TYPE (unchanged) */}
      <div className="mb-2">
        <h4 className="text-sm font-semibold mb-2">Employment Type</h4>
        <div className="space-y-2 text-sm text-gray-700">
          <label className="flex items-center gap-2">
            <input
              type="radio"
              name="employmentType"
              value=""
              defaultChecked
              onChange={handleChange}
            />
            <span>All</span>
          </label>

          <label className="flex items-center gap-2">
            <input
              type="radio"
              name="employmentType"
              value="Full-Time"
              onChange={handleChange}
            />
            <span>Full-Time</span>
          </label>

          <label className="flex items-center gap-2">
            <input
              type="radio"
              name="employmentType"
              value="Part-Time"
              onChange={handleChange}
            />
            <span>Part-Time</span>
          </label>

          <label className="flex items-center gap-2">
            <input
              type="radio"
              name="employmentType"
              value="Temporary"
              onChange={handleChange}
            />
            <span>Temporary</span>
          </label>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;