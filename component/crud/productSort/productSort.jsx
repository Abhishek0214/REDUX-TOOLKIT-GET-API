import React from "react";
import { useDispatch } from "react-redux";
import { setSortOrder } from "../../../redux/slice/stateSlice";

function ProductSort() {
  const dispatch = useDispatch();
  return (
    <div className="w-full sm:w-auto">
      <select
        defaultValue=""
        onChange={(e) => dispatch(setSortOrder(e.target.value))}
        className="w-full sm:w-auto min-w-[120px] px-4 py-2 border border-gray-300 rounded-lg bg-white text-gray-700 text-sm sm:text-base shadow-sm cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
      >
        <option value="" disabled>
          Sort
        </option>
        <option value="asc">A → Z</option>
        <option value="desc">Z → A</option>
      </select>
    </div>
  );
}

export default ProductSort;
