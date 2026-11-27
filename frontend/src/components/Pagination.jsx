import React from "react";

const Pagination = ({ page, totalPages, onPageChange }) => {
  // Don't render pagination if there's only one page
  if (totalPages <= 1) return null;

  return (
    <nav className="mt-8 flex justify-center">
      <ul className="inline-flex items-center space-x-4 text-sm">

        {/* Previous button */}
        <li>
          <button
            onClick={() => onPageChange(page - 1)}
            disabled={page === 1}
            className={`px-5 py-2 rounded-md border ${
              page === 1
                ? "bg-gray-200 text-gray-500 cursor-not-allowed"
                : "border-gray-300 hover:bg-indigo-700 hover:text-white"
            }`}
          >
            ← Prev
          </button>
        </li>

        {/* Page indicator */}
        <li className="text-gray-600">
          Page {page} of {totalPages}
        </li>

        {/* Next button */}
        <li>
          <button
            onClick={() => onPageChange(page + 1)}
            disabled={page === totalPages}
            className={`px-5 py-2 rounded-md border ${
              page === totalPages
                ? "bg-gray-200 text-gray-500 cursor-not-allowed"
                : "border-gray-300 hover:bg-indigo-700 hover:text-white"
            }`}
          >
            Next →
          </button>
        </li>

      </ul>
    </nav>
  );
};

export default Pagination;
