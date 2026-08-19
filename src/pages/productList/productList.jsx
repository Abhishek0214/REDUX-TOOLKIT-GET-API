import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import ProductCategory from "../../../component/crud/productCategory/productCategory";
import { getCategories, listData } from "../../../redux/slice/stateSlice";
import ProductItem from "../../../component/crud/productItem/productItem";
import ProductSearch from "../../../component/crud/productSearch/productSearch";
import ProductSort from "../../../component/crud/productSort/productSort";
import { Link } from "react-router-dom";
import bizlandLogo from "../../../src/assets/bizlandLogo.jpg";

function ProductList() {
  const { list, searchItem, sortOrder } = useSelector((state) => state.counter);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(listData());
    dispatch(getCategories());
  }, [dispatch]);

  const filterData = list
    .filter((item) =>
      item.title.toLowerCase().includes(searchItem.toLowerCase()),
    )
    .sort((a, b) =>
      sortOrder === "asc"
        ? a.title.localeCompare(b.title)
        : b.title.localeCompare(a.title),
    );
  return (
    <>
      <header className="fixed sticky top-0 z-50 bg-slate-300 shadow-md px-4">
        <div className="max-w-7xl mx-auto py-3">
          <nav className="flex flex-col lg:flex-row items-center justify-between gap-4">
            {/* Logo */}
            <div className="w-35 flex-shrink-0">
              <Link to="/">
                <img src={bizlandLogo} alt="logo" className="w-full h-auto" />
              </Link>
            </div>

            {/* Search */}
            <div className="w-full lg:flex-1 flex justify-center">
              <ProductSearch />
            </div>

            {/* Sort & Category */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 w-full lg:w-auto">
              <ProductSort />
              <ProductCategory />
            </div>
          </nav>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-10 bg-gray-300">
        {filterData?.length === 0 ? (
          <p className="text-center text-lg">No Data Found</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 xl:grid-cols-4 gap-6">
            {filterData?.map((item) => (
              <ProductItem key={item.id} item={item} />
            ))}
          </div>
        )}
      </div>
    </>
  );
}

export default ProductList;
