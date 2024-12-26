import React, { useContext, useState } from "react";
import { AuthContext } from "../Provider/AuthProvider";
import DatePicker from "react-datepicker";
import { toast } from "react-toastify";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import img from "../assets/AddQuery.jpg";

const AddQuires = () => {
  const [startDate, setStartDate] = useState(new Date());
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleAddQuires = async (e) => {
    e.preventDefault();
    const form = e.target;
    const productName = form.productName.value;
    const productBrand = form.productBrand.value;
    const productImgUrl = form.productImgUrl.value;
    const queryTitle = form.queryTitle.value;
    const boycottReason = form.boycottReason.value;

    const formData = {
      productName,
      productBrand,
      productImgUrl,
      queryTitle,
      boycottReason,
      recommendInfo: {
        recommendEmail: user?.email,
        recommendName: user?.displayName,
        recommendPhoto: user?.photoURL,
      },
      recommendationCount: 0,
      currentData: startDate,
    };
    console.table(formData);

    try {
      const response = axios.post(
        `${import.meta.env.VITE_API_URL}/add-quires`,
        formData
      );
      form.reset();
      navigate("/myQuires");
      toast.success("Successfully added Quires.");
      // console.log(response);
    } catch (error) {
      toast.error(error.message);
      // console.log(error);
    }
  };

  return (
    <>
      <div className=" w-full bg-gray-100 p-6 mt-10 ">
        <div className="bg-white p-8 rounded-lg shadow-xl  w-[80%] mx-auto bg-gradient-to-r from-pink-300 via-purple-400 to-indigo-700">
          <h2 className="text-2xl font-bold text-center text-lime-400 mb-6">
            ADD QUERY
          </h2>
          <form onSubmit={handleAddQuires} className="space-y-6 w-full ">
            <div className="flex flex-col">
              <label className="text-gray-700">Product Name</label>
              <input
                type="text"
                required
                name="productName"
                className="mt-2 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                placeholder="Enter product name"
              />
            </div>

            <div className="flex flex-col">
              <label className="text-gray-700">Product Brand</label>
              <input
                type="text"
                name="productBrand"
                required
                className="mt-2 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                placeholder="Enter product brand"
              />
            </div>

            <div className="flex flex-col">
              <label className="text-gray-700">Product Image URL</label>
              <input
                type="text"
                name="productImgUrl"
                required
                className="mt-2 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                placeholder="Enter image URL"
              />
            </div>

            <div className="flex flex-col">
              <label className="text-gray-700">Query title</label>
              <input
                type="text"
                name="queryTitle"
                required
                className="mt-2 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                placeholder="Enter your query title"
              />
            </div>

            <div className="flex flex-col">
              <label className="text-gray-700">Boycotting Reason Details</label>
              <textarea
                name="boycottReason"
                required
                className="mt-2 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                placeholder="Why are you boycotting this product?"
                rows="4"
              ></textarea>
            </div>

            <div className="flex justify-center">
              <button
                type="submit"
                className="bg-lime-500 text-white py-3 px-6 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-400"
              >
                Add Query
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

export default AddQuires;
