import React from "react";
import { useNavigate } from "react-router-dom";

function ProductItem({ item }) {
  const navigate = useNavigate();

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition duration-300 flex flex-col">
      <div className="h-56 overflow-hidden">
        <img
          src={item.thumbnail}
          alt={item.title}
          className="w-full h-full object-cover hover:scale-105 transition duration-300 p-2"
        />
      </div>

      <div className="p-4 flex flex-col flex-grow">
        <h3 className="text-lg font-semibold text-gray-800 line-clamp-1">
          {item.title}
        </h3>
        <p className="text-green-600 font-bold text-xl mt-2">${item.price}</p>
        <p className="text-gray-600 text-sm mt-2 flex-grow">
          {item.description.slice(0, 80)}...
        </p>

        <button
          onClick={() => navigate(`/products/${item.id}`)}
          className="mt-4 w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition duration-300"
        >
          Wiew Details
        </button>
      </div>
    </div>
  );
}

export default ProductItem;
