"use client";

import { useState } from "react";
import axios from "axios";

interface Doctor {
  objectID: string;
  doc_name?: string;
  DeptName?: string;
  experience?: string;
  major_surgeries?: string;
  SpecDesc?: string;
  qualification?: string;
  "doc_codes.designation"?: string;
}

export default function DoctorsSearch() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Doctor[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    setError("");

    try {
      const res = await axios.get("/api/doctors", {
        params: { query },
      });

      setResults(res.data?.data.hits || []);
      console.log("Results:", res.data?.data);
    } catch (err: any) {
      console.error("Search failed:", err);
      setError("Failed to fetch doctors. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="max-w-3xl mx-auto py-10">
      <h1 className="text-2xl font-bold mb-6 text-center">
        Doctors Search (API-based)
      </h1>

      {/* Search Form */}
      <form onSubmit={handleSearch} className="flex gap-2 mb-6">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search doctors..."
          className="border border-gray-300 rounded-md p-2 flex-grow focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          type="submit"
          disabled={loading}
          className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors disabled:opacity-50"
        >
          {loading ? "Searching..." : "Search"}
        </button>
      </form>

      {/* Error message */}
      {error && <p className="text-red-500 text-center">{error}</p>}

      {/* Results */}
      <div className="grid gap-4">
        {results.length > 0
          ? results.map((doc) => (
              <div
                key={doc.objectID}
                className="border p-4 rounded-lg shadow-md hover:shadow-lg transition-shadow"
              >
                <h2 className="text-lg font-semibold">{doc.doc_name}</h2>
                <p className="text-gray-700">
                  <strong>Designation:</strong>{" "}
                  {doc["doc_codes.designation"] || "N/A"}
                </p>
                <p className="text-gray-700">
                  <strong>Department:</strong> {doc.DeptName || "N/A"}
                </p>
                <p className="text-gray-700">
                  <strong>Speciality:</strong> {doc.SpecDesc || "N/A"}
                </p>
                <p className="text-gray-700">
                  <strong>Qualification:</strong> {doc.qualification || "N/A"}
                </p>
                <p className="text-gray-700">
                  <strong>Experience:</strong> {doc.experience || "0"} years
                </p>
                <p className="text-gray-700">
                  <strong>Major Surgeries:</strong> {doc.major_surgeries || "0"}
                </p>
              </div>
            ))
          : !loading &&
            query && (
              <p className="text-center text-gray-500">No results found.</p>
            )}
      </div>
    </main>
  );
}
