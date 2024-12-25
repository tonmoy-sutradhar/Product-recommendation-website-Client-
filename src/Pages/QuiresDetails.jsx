import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../Provider/AuthProvider";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { format } from "date-fns";
import { toast } from "react-toastify";

const QuiresDetails = () => {
  const navi = useNavigate();
  const { user } = useContext(AuthContext);
  const { id } = useParams();
  const [startDate, setStartDate] = useState(new Date());

  const [job, setJob] = useState({});

  useEffect(() => {
    fetchJobData();
  }, [id]);

  const fetchJobData = async () => {
    const { data } = await axios.get(
      `${import.meta.env.VITE_API_URL}/all-quires/${id}`
    );
    setJob(data);
    // setStartDate(new Date(data.deadline));
  };

  const {
    boycottReason,
    queryTitle,
    productImgUrl,
    productBrand,
    productName,
    _id,
    recommendInfo,
  } = job || {};

  const handleSubmit = async (e) => {
    e.preventDefault();

    const form = e.target;
    const rTitle = form.rTitle.value;
    const rProductName = form.rProductName.value;
    const rReason = form.rReason.value;
    const rProductImage = form.rProductImage.value;
    const queryId = _id;
    const queryTi = queryTitle;
    const queryPrName = productName;
    const uEmail = user?.email;
    const uName = user?.displayName;
    // console.log(rTitle, rProductImage, rProductName, rTitle, rReason);

    // Bid user validation
    // if (user?.email === recommendInfo?.email) {
    //   return toast.error("Action not permitted.");
    // }

    // Date validation --->
    // if (compareAsc(new Date(), new Date(deadline)) === 1) {
    //   return toast.error("Deadline crossed");
    // }

    // Price Validation ----.
    // if (price > parseInt(max_price)) {
    //   return toast.error("Offer less or at least equal price");
    // }

    //Offered deadline is within seller deadline Validation --->
    // if (compareAsc(new Date(startDate), new Date(deadline)) === 1) {
    //   return toast.error("Offered deadline cross in seller deadline.");
    // }

    const recommendData = {
      uName,
      uEmail,
      productName,
      queryTitle,
      queryId,
      rProductImage,
      rReason,
      rTitle,
      rProductName,
      currentDate: startDate,
      rName: recommendInfo?.recommendName,
      rEmail: recommendInfo?.recommendEmail,
    };
    console.table(recommendData);

    try {
      await axios.post(
        `${import.meta.env.VITE_API_URL}/add-recommended`,
        recommendData
      );
      form.reset();
      navi("/myRecommended");
      toast.success("Recommended added Successful!!");
    } catch (err) {
      // console.log(err);
      // Backend side theke err data paour jonno --> err?.rresponse?.data use korci
      toast.error(err?.response?.data);
    }
  };

  return (
    <div className="flex flex-col md:flex-row justify-around gap-5  items-center min-h-[calc(100vh-306px)] md:max-w-screen-xl mx-auto ">
      {/* Recommender Information */}
      <div className="flex-1  px-4 py-7 bg-white rounded-md shadow-md md:min-h-[350px]">
        <div>
          <img className="w-16 h-16 rounded-lg" src={productImgUrl} alt="" />
        </div>
        <div>
          <h1 className="mt-2 text-3xl font-semibold text-gray-800 ">
            {/* {job_title} */}
          </h1>

          <p className="mt-2 text-lg text-gray-600 ">
            Product Name: {productName}
          </p>
          <p className="mt-2 text-lg text-gray-600 ">
            Product Brand: {productBrand}
          </p>
          <p className="mt-2 text-lg text-gray-600 ">
            Boycott reason: {boycottReason}
          </p>
          <p className="mt-6 text-sm font-bold text-gray-600 ">
            Recommender Information:
          </p>
          <div className="flex items-center gap-5">
            <div>
              <p className="mt-2 text-sm  text-gray-600 ">
                Name: {recommendInfo?.recommendName}
              </p>
              <p className="mt-2 text-sm  text-gray-600 ">
                Email:{" "}
                <span className="text-blue-500">
                  {recommendInfo?.recommendEmail}
                </span>
              </p>
            </div>
            <div className="rounded-full object-cover overflow-hidden w-14 h-14">
              <img
                referrerPolicy="no-referrer" //In the case in google url img don't show use this
                src={recommendInfo?.recommendPhoto}
                alt="Buyer photo"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Recommend Form */}
      <section className="p-6 w-full  bg-white rounded-md shadow-md flex-1 md:min-h-[350px]">
        <h2 className="text-lg font-semibold text-gray-700 capitalize ">
          Add your Recommendation
        </h2>

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 gap-6 mt-4 sm:grid-cols-2">
            <div>
              <div>
                <label className="text-gray-700 " htmlFor="price">
                  Recommendation Title
                </label>
                <input
                  type="text"
                  name="rTitle"
                  required
                  className="block w-full px-4 py-2 mt-2 text-gray-700 bg-white border border-gray-200 rounded-md   focus:border-blue-400 focus:ring-blue-300 focus:ring-opacity-40  focus:outline-none focus:ring"
                />
              </div>

              <div>
                <label className="text-gray-700 " htmlFor="comment">
                  Recommended product Name
                </label>
                <input
                  id="comment"
                  name="rProductName"
                  type="text"
                  className="block w-full px-4 py-2 mt-2 text-gray-700 bg-white border border-gray-200 rounded-md   focus:border-blue-400 focus:ring-blue-300 focus:ring-opacity-40  focus:outline-none focus:ring"
                />
              </div>
              <div>
                <label className="text-gray-700 " htmlFor="comment">
                  Recommended Product Image
                </label>
                <input
                  id="comment"
                  name="rProductImage"
                  type="text"
                  className="block w-full px-4 py-2 mt-2 text-gray-700 bg-white border border-gray-200 rounded-md   focus:border-blue-400 focus:ring-blue-300 focus:ring-opacity-40  focus:outline-none focus:ring"
                />
              </div>
              <div>
                <label className="text-gray-700 " htmlFor="comment">
                  Recommendation reason
                </label>
                <input
                  id="comment"
                  name="rReason"
                  type="text"
                  className="block w-full px-4 py-2 mt-2 text-gray-700 bg-white border border-gray-200 rounded-md   focus:border-blue-400 focus:ring-blue-300 focus:ring-opacity-40  focus:outline-none focus:ring"
                />
              </div>
            </div>

            {/* -------email div */}
            <div>
              <div>
                <label className="text-gray-700 " htmlFor="emailAddress">
                  Email Address
                </label>
                <input
                  id="emailAddress"
                  type="email"
                  name="email"
                  defaultValue={user?.email}
                  disabled
                  className="block w-full px-4 py-2 mt-2 text-gray-700 bg-white border border-gray-200 rounded-md   focus:border-blue-400 focus:ring-blue-300 focus:ring-opacity-40  focus:outline-none focus:ring"
                />
              </div>
            </div>
          </div>

          <div className="flex justify-start mt-6">
            <button
              type="submit"
              className="px-8 py-2.5 leading-5 text-white transition-colors duration-300 transform bg-lime-400 rounded-md hover:bg-gray-600 focus:outline-none focus:bg-gray-600"
            >
              Submit
            </button>
          </div>
        </form>
      </section>
    </div>
  );
};

export default QuiresDetails;
