"use client";
import axios from 'axios';
import { useState } from 'react';
import SearchForm from './components/SearchForm';
import PropertyGrid from './components/PropertyGrid';
import Pagination from './components/Pagination';
import { Filters, Property } from './types';

function App() {
  const [properties, setProperties] = useState<Property[]>([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const fetchData = async (filters: Filters, page = 1) => {
    const res = await axios.get(`http://localhost:5000/api/properties/search`, {
      params: { ...filters, page, limit: 6 }
    });
    setProperties(res.data.properties);
    setPage(page);
    setTotalPages(res.data.totalPages);
  };

  return (
    <main className="max-w-7xl mx-auto p-4 space-y-6">
      <h1 className="text-3xl font-bold text-center text-blue-700">Property Search</h1>
      <SearchForm onSearch={(filters) => fetchData(filters, 1)} />
      <PropertyGrid properties={properties} />
      <Pagination
        currentPage={page}
        totalPages={totalPages}
        onPageChange={(p) => fetchData({ city: '' }, p)}
      />
    </main>
  );
}

export default App;
