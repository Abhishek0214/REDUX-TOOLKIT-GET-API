import React from "react";
import { useDispatch } from "react-redux";
import { setSearchItem } from "../../../redux/slice/stateSlice";

function ProductSearch() {
  const dispatch = useDispatch();
  return (
    <div className="w-full flex justify-center">
      <input
        type="text"
        placeholder="Search Items..."
        onChange={(e) => dispatch(setSearchItem(e.target.value))}
        className="
      w-full
      max-w-md
      px-4
      py-2
      border
      border-gray-300
      rounded-lg
      outline-none
      focus:ring-2
      focus:ring-blue-500
      focus:border-blue-500
      text-sm
      sm:text-base
      bg-white
    "
      />
    </div>
  );
}

export default ProductSearch;
