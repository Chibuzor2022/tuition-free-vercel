
import React, { useEffect, useState } from "react";
import { client } from "../sanityClient";
import ScholarshipCard from "../components/ScholarshipCard";
import HeroSection from "../components/HeroSection";
import Pagination from "../components/Pagination";

const Home = () => {
  const [scholarships, setScholarships] = useState([]);
  const [filteredScholarships, setFilteredScholarships] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const scholarshipsPerPage = 12;

  useEffect(() => {
    client
      .fetch(`*[_type == "scholarship"]{
        _id,
        name,
        country,
        level,
        funding,
        slug,
        image
      }`)
      .then((data) => {
        setScholarships(data);
        setFilteredScholarships(data); // default filtered = all
      });
  }, []);

  // Pagination logic
  const indexOfLast = currentPage * scholarshipsPerPage;
  const indexOfFirst = indexOfLast - scholarshipsPerPage;
  const currentScholarships = filteredScholarships.slice(indexOfFirst, indexOfLast);

  return (
    <>
      <HeroSection
        scholarships={scholarships}
        setFiltered={setFilteredScholarships}
        setCurrentPage={setCurrentPage}
      />

      <h1 className="text-3xl font-bold text-center my-6">Scholarships</h1>
      <div className="max-w-6xl mx-auto p-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {currentScholarships.map((s) => (
          <ScholarshipCard key={s._id} scholarship={s} />
        ))}
      </div>

      <Pagination
  page={currentPage}
  totalPages={Math.ceil(filteredScholarships.length / scholarshipsPerPage)}
  onPageChange={setCurrentPage}
/>

      {/* <div className="flex justify-center mt-6 gap-3 mb-5">
        {Array.from({ length: Math.ceil(filteredScholarships.length / scholarshipsPerPage) }).map(
          (_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentPage(idx + 1)}
              className={`px-4 py-2 rounded ${
                currentPage === idx + 1 ? "bg-yellow-300 text-black" : "bg-gray-200 text-black"
              }`}
            >
              {idx + 1}
            </button>
          )
        )}
      </div> */}
    </>
  );
};

export default Home;