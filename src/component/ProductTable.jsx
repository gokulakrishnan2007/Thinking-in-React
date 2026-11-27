import React from "react";
import ProductCategoryRow from "./ProductCategoryRow";

const ProductTable = ({ products }) => {
  const categories = ["Fruits", "Vegetables"];
  return (
    <table>
      <thead>
        <tr>
          <th>Name</th>
          <th>Price</th>
        </tr>
      </thead>
      <tbody>
        {categories.map((category) => (
             <>

             
            <ProductCategoryRow category={category} />
            {products.filter((product) => product.category === category)
              .map((product) => (
                <tr key={product.name}>
                  <td className={!product.stocked ? "out-stock" : ""}> {product.name}
                  </td>
                  <td>{product.price}</td>
                </tr>
              ))}
          </>


        ))}
      </tbody>
    </table>
  );
};

export default ProductTable;