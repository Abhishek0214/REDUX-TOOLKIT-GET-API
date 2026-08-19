import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { getProductById } from "../../../redux/slice/stateSlice";

function ProductDetails() {
  const { id } = useParams();

  const navigate = useNavigate();

  const dispatch = useDispatch();

  const { selectedProduct } = useSelector((state) => state.counter);

  useEffect(() => {
    dispatch(getProductById(id));
  }, [id, dispatch]);

  if (!selectedProduct) {
    return (
      <div className="flex justify-center items-center h-screen">
        <p className="text-xl font-semibold">Loading...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">
      <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-lg overflow-hidden">
        <div className="grid md:grid-cols-2 gap-8 p-8">
          {/* Product Image */}
          <div className="flex justify-center items-center bg-gray-50 rounded-xl p-6">
            <img
              src={selectedProduct.thumbnail}
              alt={selectedProduct.title}
              className="w-full max-w-md object-contain hover:scale-105 transition duration-300"
            />
          </div>

          {/* Product Details */}
          <div className="flex flex-col justify-center">
            <h1 className="text-3xl font-bold text-gray-800 mb-4">
              {selectedProduct.title}
            </h1>

            <div className="flex items-center gap-2 mb-4">
              <span className="text-yellow-500 text-xl">⭐</span>
              <span className="font-medium text-gray-700">
                {selectedProduct.rating}
              </span>
            </div>

            <p className="text-4xl font-bold text-green-600 mb-6">
              ${selectedProduct.price}
            </p>

            <p className="text-gray-600 leading-relaxed mb-8">
              {selectedProduct.description}
            </p>

            <div className="flex gap-4">
              <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition">
                Buy Now
              </button>

              <button className="border border-gray-300 px-6 py-3 rounded-lg hover:bg-gray-100 transition">
                Add To Cart
              </button>

              <button
                onClick={() => navigate("/")}
                className="border border-gray-300 px-6 py-3 rounded-lg hover:bg-gray-100 transition"
              >
                Back
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;
