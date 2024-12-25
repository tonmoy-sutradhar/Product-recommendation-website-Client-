import React from "react";
import { Link } from "react-router-dom";

const AllQuiresCard = ({ quires }) => {
  const {
    boycottReason,
    queryTitle,
    productImgUrl,
    productBrand,
    productName,
    _id,
  } = quires;
  return (
    <div>
      <div className="w-full hover:scale-[1.05] transition-all mx-auto  space-y-4 rounded-lg bg-white p-5 shadow-lg dark:bg-[#18181B]">
        <div className="flex flex-col space-y-1.5">
          <h3 className="text-2xl text-white font-semibold ">
            Product Name:
            <span className="text-blue-500"> {productName}</span>
          </h3>
          <p className="text-sm text-gray-500 dark:text-white/60">
            Boycotting Reason:{" "}
            <span className="text-white"> {boycottReason}</span>
          </p>
        </div>
        <div className="flex items-end justify-between">
          <h2 className="text-center text-orange-300  font-medium">
            Recommend Count: <span className="text-blue-500">0</span>
          </h2>
          <p className="rounded-lg bg-gray-800 p-2 text-center text-sm text-white">
            Brand:
            <span className="text-lime-500"> {productBrand}</span>
          </p>
        </div>
        <img
          width={400}
          height={300}
          className="h-[300px] w-full rounded-lg bg-gray-600 object-cover"
          src={productImgUrl}
          alt="Product Image"
        />

        <Link to={`/quiresDetails/${_id}`}>
          <button className="w-full rounded-lg bg-lime-500 px-6 py-2 mt-5 text-[12px] font-semibold text-white hover:bg-slate-900 sm:text-sm md:text-base">
            Recommend
          </button>
        </Link>
      </div>
    </div>
  );
};

export default AllQuiresCard;
