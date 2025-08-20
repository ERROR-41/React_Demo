import React, { useState } from "react";
import ProductList from "./ProductList";
import Paginations from "./Paginations";
import useFetchproduct from "../../hooks/useFetchproduct";
import FilterSection from "./FilterSection";
import useFetchCategories from "../../hooks/useFetchCategories";

const ShopPage = () => {
  const [currentpage, setCurrentPage] = useState(1);
  const [priceRange, setPriceRange] = useState([0, 1000]);
  const [selectCategory, SetSelectedCategory] = useState("");
  const [selectSort, setSelectSort] = useState("");
  const [searchQuery, SetSearchQuery] = useState("");
  const { products, loading, totalPages, error } = useFetchproduct(
    currentpage,
    selectCategory,
    selectSort,
    priceRange,
    searchQuery
  );
  const categories = useFetchCategories();

  const handlePriceChange = (index, value) => {
    setPriceRange((prev) => {
      const newRange = [...prev];
      newRange[index] = value;
      return newRange;
    });
    setCurrentPage(1);
  };

  return (
    <>
      <FilterSection
        priceRange={priceRange}
        handlePriceChange={handlePriceChange}
        selectCategory={selectCategory}
        handleCategoryChange={SetSelectedCategory}
        categories={categories}
        selectSort={selectSort}
        handleSortChange={setSelectSort}
        searchQuery={searchQuery}
        handleSearchQuery={SetSearchQuery}
      />
      <ProductList products={products} isloading={loading} error={error} />
      <Paginations
        totalpages={totalPages}
        currentpage={currentpage}
        handlePageChange={setCurrentPage}
      />
    </>
  );
};

export default ShopPage;
