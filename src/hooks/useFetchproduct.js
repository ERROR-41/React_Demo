import React, { useEffect, useState } from "react";
import apiClient from "../services/api-client";

const useFetchproduct = (
  currentpage,
  selectCategory,
  selectSort,
  priceRange,
  searchQuery
) => {
  const [products, setProduct] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      const url = `/pets/?category=${selectCategory}&search=${searchQuery}&page=${currentpage}&ordering=${selectSort}&min_price=${priceRange[0] || 0}&max_price=${priceRange[1] || 100000}`;
      try {
        const res = await apiClient.get(url);
        // Log the response to debug
        console.log("API Response:", res);
        const results = Array.isArray(res.data?.results)
          ? res.data.results
          : [];
        setProduct(results);
        const count = Number(res.data?.count) || results.length || 1;
        setTotalPages(Math.max(1, Math.ceil(count / (results.length || 1))));
      } catch (err) {
        console.error("API Error:", err);
        setError(err?.message || "Failed to load products");
        setProduct([]);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [selectCategory, searchQuery, selectSort, priceRange, currentpage]);

  return { products, loading, totalPages, error };
};

export default useFetchproduct;
