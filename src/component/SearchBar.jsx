import React from "react";
const SearchBar = ({ search, setSearch, inStockOnly, setInStockOnly }) => {
  return (
    <div>
      <input
        type="text"
        placeholder="Search products"
        value={search}
        onChange={(e) => setSearch(e.target.value)} />
      <br />
      <label>
        <input
          type="checkbox"
          checked={inStockOnly}
          onChange={(e) => setInStockOnly(e.target.checked)} />
        Only show products in stock
      </label>
    </div>
  );
};

export default SearchBar;