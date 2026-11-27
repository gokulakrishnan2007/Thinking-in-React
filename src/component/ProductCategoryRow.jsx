import React from "react";

const ProductCategoryRow = ({ category }) => {
  return (
    <tr>
      <th>{category}</th>
      <th></th>
    </tr>
  );
};

export default ProductCategoryRow;