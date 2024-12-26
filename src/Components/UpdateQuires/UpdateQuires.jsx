import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";

const UpdateQuires = () => {
  const { id } = useParams();
  const [quire, setQuire] = useState({});

  useEffect(() => {
    const fetchQuire = async () => {
      try {
        const { data } = await axios.get(
          `${import.meta.env.VITE_API_URL}/all-quires/${id}`
        );
        setQuire(data);
      } catch (error) {
        console.error("Error fetching quire data:", error.message);
      }
    };

    fetchQuire();
  }, [id]);

  const handleUpdate = async (e) => {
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
      recommendationCount: quire.recommendationCount,
    };

    try {
      const { data } = await axios.put(
        `${import.meta.env.VITE_API_URL}/all-quires/${id}`,
        formData
      );
      setQuire(data);
      form.reset();
      toast.success("Successfully Updated Query.");
    } catch (error) {
      toast.error("Failed to update query.");
      console.error(error.message);
    }
  };

  return (
    <div>
      <div className="flex justify-center items-center min-h-screen bg-gray-100 p-6 mt-10">
        <div className="bg-white p-8 rounded-lg shadow-xl max-w-lg w-full">
          <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">
            Update Query
          </h2>
          <form onSubmit={handleUpdate} className="space-y-6">
            <div className="flex flex-col">
              <label className="text-gray-700">Product Name</label>
              <input
                type="text"
                name="productName"
                defaultValue={quire.productName}
                className="mt-2 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                placeholder="Enter product name"
              />
            </div>

            <div className="flex flex-col">
              <label className="text-gray-700">Product Brand</label>
              <input
                type="text"
                defaultValue={quire.productBrand}
                name="productBrand"
                className="mt-2 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                placeholder="Enter product brand"
              />
            </div>

            <div className="flex flex-col">
              <label className="text-gray-700">Product Image URL</label>
              <input
                type="text"
                name="productImgUrl"
                defaultValue={quire.productImgUrl}
                className="mt-2 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                placeholder="Enter image URL"
              />
            </div>

            <div className="flex flex-col">
              <label className="text-gray-700">Query title</label>
              <input
                type="text"
                name="queryTitle"
                defaultValue={quire.queryTitle}
                className="mt-2 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                placeholder="Enter your query title"
              />
            </div>

            <div className="flex flex-col">
              <label className="text-gray-700">Boycotting Reason Details</label>
              <textarea
                name="boycottReason"
                defaultValue={quire.boycottReason}
                className="mt-2 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                placeholder="Why don't you want this product?"
                rows="4"
              ></textarea>
            </div>

            <div className="flex justify-center">
              <button
                type="update"
                className="bg-blue-600 text-white py-3 px-6 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-400"
              >
                Update Query
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default UpdateQuires;
