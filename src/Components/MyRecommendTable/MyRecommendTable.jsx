import { MdDelete } from "react-icons/md";
const MyRecommendTable = ({ recomm }) => {
  const {
    uName,
    uEmail,
    productName,
    queryTitle,
    queryId,
    rProductImage,
    rReason,
    rTitle,
    rProductName,
    currentDate,
    rName,
    rEmail,
  } = recomm || {};
  return (
    <>
      <tr className="hover:bg-gray-50 border-b transition duration-300">
        <td className="py-4 px-4 flex justify-start">
          <img
            src={rProductImage}
            alt="table navigate ui"
            className="h-16 w-16 object-cover bg-gray-300"
          />
        </td>
        <td className="py-4 px-6 border-b font-medium">{rProductName}</td>
        {/* <td className="py-4 px-6 border-b  font-medium">{rReason}</td> */}
        <td className="py-4 px-6 border-b font-medium" title={rReason}>
          {rReason.split(" ").slice(0, 3)}...
        </td>

        <td className="py-4 px-6 border-b  font-medium">{productName}</td>
        <td className="py-4 px-6 border-b  font-medium">{currentDate}</td>
        <td className="py-4 px-6 border-b text-end">
          <button className="bg-red-500 hover:scale-110 scale-100 transition-all duration-100 text-white py-2 px-4 rounded-md">
            <div className="flex items-center gap-1">
              <div>Delete</div>
              <div>
                <MdDelete></MdDelete>
              </div>
            </div>
          </button>
        </td>
      </tr>
    </>
  );
};

export default MyRecommendTable;
{
  /* <tr className="hover:bg-gray-50 border-b transition duration-300">
        <td className="py-4 px-4 flex justify-start">
          <img
            src="https://source.unsplash.com/64x64/?microphone"
            alt="table navigate ui"
            className="h-16 w-16 object-cover bg-gray-300"
          />
        </td>
        <td className="py-4 px-6 border-b text-xl font-medium">Dual Speaker</td>
        <td className="py-4 px-6 border-b text-xl font-medium">Dual tonmoy</td>
        <td className="py-4 px-6 border-b text-lg font-medium">$99.99</td>
        <td className="py-4 px-6 border-b text-end">
          <button className="bg-blue-500 hover:scale-110 scale-100 transition-all duration-100 text-white py-2 px-4 rounded-md">
            Details
          </button>
        </td>
      </tr> */
}
