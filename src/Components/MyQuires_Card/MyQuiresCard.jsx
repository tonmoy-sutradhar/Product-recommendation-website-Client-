import axios from "axios";
import { Link } from "react-router-dom";
import Swal from "sweetalert2";

const MyQuiresCard = ({ quire, setQuires }) => {
  const {
    boycottReason,
    queryTitle,
    productImgUrl,
    productBrand,
    productName,
    _id,
  } = quire;

  const handleDelete = async (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    }).then(async (result) => {
      if (result.isConfirmed) {
        const response = await axios.delete(
          `${import.meta.env.VITE_API_URL}/quires-delete/${id}`
        );
        const { data } = response;

        if (data.deletedCount > 0) {
          Swal.fire({
            title: "Deleted!",
            text: "Your file has been deleted.",
            icon: "success",
          });
          setQuires((prevQuires) =>
            prevQuires.filter((quire) => quire._id !== id)
          );
        }
      }
    });
  };

  return (
    <>
      <div className="w-full hover:scale-[1.05] transition-all max-w-md space-y-4 rounded-lg bg-white p-5 shadow-lg dark:bg-[#18181B]">
        <div className="flex flex-col space-y-1.5">
          <h3 className="text-2xl text-white font-semibold ">
            Product Name: <span className="text-blue-500">{productName}</span>
          </h3>
          <p className="text-sm text-gray-500 dark:text-white/60">
            Boycotting Reason:{" "}
            <span className="text-white">{boycottReason}</span>
          </p>
        </div>
        <div className="flex items-end justify-between">
          <h2 className="text-center text-orange-300  font-medium">
            Recommend Product:{" "}
            <span className="text-blue-500">{queryTitle}</span>
          </h2>
          <p className="rounded-lg bg-gray-800 p-2 text-center text-sm text-white">
            Brand: <span className="text-lime-500">{productBrand}</span>
          </p>
        </div>
        <img
          width={400}
          height={300}
          className="h-[300px] w-full rounded-lg bg-gray-600 object-cover"
          src={productImgUrl}
          alt="Product Image"
        />
        <div className="flex gap-3 items-center justify-evenly ">
          <Link to={`/viewDetailsQuires/${_id}`}>
            <button className="w-full rounded-lg bg-lime-500 px-6 py-2 text-[12px] font-semibold text-white hover:bg-slate-900 sm:text-sm md:text-base">
              View Details
            </button>
          </Link>
          <Link to={`/updateQuires/${_id}`}>
            <button className="w-full rounded-lg bg-lime-500 px-6 py-2 text-[12px] font-semibold text-white hover:bg-slate-900 sm:text-sm md:text-base">
              Update
            </button>
          </Link>
          <Link>
            {" "}
            <button
              onClick={() => handleDelete(_id)}
              className="w-full rounded-lg bg-red-500 px-6 py-2 text-[12px] font-semibold text-white hover:bg-slate-900 sm:text-sm md:text-base"
            >
              Delete
            </button>
          </Link>
        </div>
      </div>
    </>
  );
};

export default MyQuiresCard;
