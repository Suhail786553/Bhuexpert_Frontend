"use client";
import { useState } from "react";
import { Filters } from "../types";

interface Props {
  onSearch: (filters: Filters) => void;
}

export default function SearchForm({ onSearch }: Props) {
  const [filters, setFilters] = useState<Filters>({ city: "" });

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSearch(filters);
      }}
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 p-4 bg-white shadow rounded-md"
    >
      <input
        placeholder="City"
        className="p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        onChange={(e) => setFilters({ ...filters, city: e.target.value })}
      />
      <input
        placeholder="Min Price"
        type="number"
        className="p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        onChange={(e) => setFilters({ ...filters, minPrice: +e.target.value })}
      />
      <input
        placeholder="Max Price"
        type="number"
        className="p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        onChange={(e) => setFilters({ ...filters, maxPrice: +e.target.value })}
      />
      <input
        placeholder="Property Type"
        className="p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        onChange={(e) =>
          setFilters({ ...filters, propertyType: e.target.value })
        }
      />
      <input
        placeholder="Min Bedrooms"
        type="number"
        className="p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        onChange={(e) =>
          setFilters({ ...filters, minBedrooms: +e.target.value })
        }
      />
      <button
        type="submit"
        className="bg-blue-600 text-white font-semibold p-2 rounded-md hover:bg-blue-700 transition col-span-full sm:col-span-2 lg:col-span-1"
      >
        Search
      </button>
    </form>
  );
}
