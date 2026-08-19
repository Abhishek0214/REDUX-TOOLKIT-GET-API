import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  getProductByCategory,
  listData,
} from "../../../redux/slice/stateSlice";

function ProductCategory() {
  const { categories } = useSelector((state) => state.counter);

  const dispatch = useDispatch();

  const [open, setOpen] = useState(false);

  return (
    <div>
      {/* DESKTOP NAVBAR */}
      <select
        onChange={(e) => {
          const value = e.target.value;

          if (value === "all") {
            dispatch(listData());
          } else {
            dispatch(getProductByCategory(value));
          }
        }}
        className="w-full sm:w-auto px-4 py-2 border border-gray-300 rounded-md bg-white text-gray-700 shadow-sm cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
      >
        <option value="all">All Categories</option>

        {categories?.map((item, idx) => (
          <option key={idx} value={item.slug}>
            {item.name}
          </option>
        ))}
      </select>
    </div>
  );
}

export default ProductCategory;
