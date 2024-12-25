const AllRecommendedCard = ({ reco }) => {
  const {
    productName,
    currentDate,
    rProductName,
    rTitle,
    rProductImage,
    rEmail,
    rName,
    queryId,

    email,
  } = reco;
  return (
    <>
      <div className="flex hover:scale-[1.05] transition-all justify-center w-full border-4 border-blue-500 items-center rounded-lg my-3 p-3">
        <div className="w-[50%] lg:w-[10%] ">
          <img className="w-[50%] h-[40%]" src={rProductImage} alt="" />
        </div>
        <div className="w-[80%]">
          <p className="text-gray-500">
            Date: <span className="text-black">{currentDate}</span>
          </p>
          <h1 className="text-gray-500">
            Actual product name:{" "}
            <span className="text-black">{productName}</span>
          </h1>
          <h1 className="text-gray-500">
            Recommended product name:{" "}
            <span className="text-black">{rProductName}</span>
          </h1>
          <h1 className="text-gray-500">
            Recommended product title:{" "}
            <span className="text-black">{rTitle}</span>
          </h1>
          <h1 className="text-gray-500">
            Recommended email: <span className="text-blue-500">{email}</span>
          </h1>
        </div>
      </div>
    </>
  );
};

export default AllRecommendedCard;
