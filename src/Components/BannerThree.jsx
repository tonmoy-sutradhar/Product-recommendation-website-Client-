// import React from "react";

// const BannerThree = () => {
//   return <div></div>;
// };

// export default BannerThree;

import React from "react";
import { Link } from "react-router-dom";

const BannerThree = () => {
  return (
    <div className="flex flex-col items-center px-4 py-10 bg-gray-50 mt-6">
      <div className="flex flex-col lg:flex-row gap-8 w-full max-w-6xl">
        {/* Left Section - Images */}
        <div className="flex  gap-4 lg:w-1/2">
          <img
            src="https://wizzy.ai/blog/wp-content/uploads/2021/09/Product-detail-page-1024x541.png"
            alt="Team meeting"
            className="w-full rounded-lg mt-8 mr-8  shadow-md"
          />
          {/* <img
            src="https://wizzy.ai/blog/wp-content/uploads/2021/09/Product-detail-page-1024x541.png"
            alt="Office space"
            className="w-full rounded-lg shadow-md"
          /> */}
        </div>

        {/* Right Section - Text Content */}
        <div className="flex flex-col gap-6 lg:w-1/2">
          {/* Stats */}
          <div className="flex gap-8">
            <div className="text-center bg-lime-200 p-1 rounded-lg">
              <h2 className="text-4xl font-bold text-black">10+</h2>
              <p className="text-gray-600">Years of experience</p>
            </div>
            <div className="text-center  bg-blue-200 p-1 rounded-lg">
              <h2 className="text-4xl font-bold text-black">1.2K</h2>
              <p className="text-gray-600">Happy customers</p>
            </div>
          </div>

          {/* Heading and Description */}
          <div>
            <h1 className="text-3xl font-bold text-black">
              Defining the future of online experiences!
            </h1>
            <p className="mt-2 text-gray-700">
              Embrace a new era of digital success with Mizzle. Our team
              combines cutting-edge design with robust development to deliver
              websites that captivate and convert.
            </p>
          </div>

          {/* Features List */}
          <ul className="space-y-2">
            <li className="flex items-center">
              <span className="text-green-600 mr-2">✔</span>
              Emphasis on ROI-driven solutions
            </li>
            <li className="flex items-center">
              <span className="text-green-600 mr-2">✔</span>
              Expert team with diverse skill
            </li>
            <li className="flex items-center">
              <span className="text-green-600 mr-2">✔</span>
              Proven track record of delivering results
            </li>
          </ul>

          {/* CTA Button */}
          <Link
            to="/allQuires"
            className="bg-lime-400 text-center text-white px-6 py-2 rounded-lg hover:bg-gray-800"
          >
            Discover more
          </Link>
        </div>
      </div>
    </div>
  );
};

export default BannerThree;
