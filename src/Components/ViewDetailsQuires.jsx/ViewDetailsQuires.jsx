import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../../Provider/AuthProvider";
import { useParams } from "react-router-dom";
import axios from "axios";

const ViewDetailsQuires = () => {
  const { user } = useContext(AuthContext);
  const { id } = useParams();
  const [viewQuires, setViewQuires] = useState([]);

  useEffect(() => {
    ViewDetailsData();
  }, [id]);

  const ViewDetailsData = async () => {
    const { data } = await axios.get(
      `${import.meta.env.VITE_API_URL}/all-quires/${id}`
    );
    setViewQuires(data);
  };

  const {
    boycottReason,
    queryTitle,
    productImgUrl,
    productBrand,
    productName,
    _id,
  } = viewQuires || {};

  return (
    <div>
      <div className="my-4 bg-gray-50 flex items-center justify-center">
        <div className="max-w-5xl bg-white rounded-lg shadow-md overflow-hidden flex flex-col md:flex-row">
          <div className="md:w-1/2 p-6 flex justify-center">
            <img
              src={productImgUrl} // Replace with actual image URL
              alt="Whiskas Dry Adult Dewasa 7+"
              className="w-full max-w-xs object-contain"
            />
          </div>

          {/* Right Section: Product Details */}
          <div className="md:w-1/2 p-6">
            <h2 className="text-2xl font-bold text-gray-800">
              Product Name: <span className="text-blue-500">{productName}</span>
            </h2>
            <p className="text-xl text-black mt-2">
              Product Brand:{" "}
              <span className="text-blue-500 text-bold">{productBrand}</span>
            </p>
            <p className="text-yellow-500 font-bold text-lg mt-1">★★★★★</p>

            {/* Description */}
            <div className="mt-4">
              <h3 className="font-bold text-gray-700">
                Boycotting Reason Details:
              </h3>
              <ul className="list-disc pl-5 text-gray-600 text-sm mt-2 space-y-1">
                <li>{boycottReason}</li>
              </ul>
            </div>

            {/* Size Options */}
            <div className="mt-6">
              <h3 className="font-bold text-gray-700">
                Recommend product:{" "}
                <span className="text-blue-500"> {queryTitle}</span>
              </h3>
            </div>

            {/* Ingredients */}
            <div className="mt-6">
              <h3 className="font-bold text-gray-700">View the Product:</h3>
              <p className="text-sm text-gray-600 mt-1">
                Could you clarify what product you're referring to? I'd be happy
                to help you write a description for it!
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ViewDetailsQuires;
