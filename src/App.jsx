import React, { useState } from "react";
import products from "./assets/data/Product";
import SearchBar from "./component/SearchBar";
import ProductTable from "./component/ProductTable";
import "./App.css";

const App = () => {
  const [search, setSearch] = useState("");
  const [inStockOnly, setInStockOnly] = useState(false);

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase()) && (inStockOnly ? product.stocked : true));

  return (
    <div className="container">
      <SearchBar
        search={search}
        setSearch={setSearch}
        inStockOnly={inStockOnly}
        setInStockOnly={setInStockOnly} />
      <ProductTable products={filteredProducts} />
    </div>
  );
};

export default App;