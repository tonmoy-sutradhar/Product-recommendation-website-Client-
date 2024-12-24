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
        // setQuires(data);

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
      {/* <div className="w-full max-w-[340px] space-y-3 rounded-xl bg-white p-4 shadow-lg dark:bg-[#18181B]">
        <div className="relative flex h-48 w-full justify-center lg:h-[260px]">
          <div className="absolute left-4 right-4 top-4 flex items-center justify-between">
           
            <div className="flex items-center">
              <svg
                width={30}
                className="cursor-pointer fill-transparent stroke-white stroke-2 hover:fill-red-500 hover:stroke-red-500"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M2 9.1371C2 14 6.01943 16.5914 8.96173 18.9109C10 19.7294 11 20.5 12 20.5C13 20.5 14 19.7294 15.0383 18.9109C17.9806 16.5914 22 14 22 9.1371C22 4.27416 16.4998 0.825464 12 5.50063C7.50016 0.825464 2 4.27416 2 9.1371Z"></path>
              </svg>
            </div>
            <button className="rounded-xl bg-[#0095FF] px-3 py-1 font-medium text-white duration-200 hover:bg-[#0095FF]/90">
              30% off
            </button>
          </div>
          <img
            width={400}
            height={400}
            className="rounded-lg bg-black/40 object-cover"
            src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt="card navigate ui"
          />
        </div>
        <div className="space-y-2 font-semibold">
          <h6 className="text-sm md:text-base lg:text-lg">Product Name</h6>
          <p className="text-xs font-semibold text-gray-400 md:text-sm">
            Waterproof Sport HD Monitor for MacBook
          </p>
          <p>$20</p>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-6 text-sm md:text-base">
          <button className="rounded-lg bg-[#49B2FF] px-4 py-2 font-semibold text-white duration-300 hover:scale-105 hover:bg-sky-600">
            View Details
          </button>
          <button className="rounded-lg bg-gray-400 px-4 py-2 font-semibold text-white duration-300 hover:scale-95 hover:bg-gray-600">
            Add to Cart
          </button>
        </div>
      </div> */}

      <div className="w-full max-w-md space-y-4 rounded-lg bg-white p-5 shadow-lg dark:bg-[#18181B]">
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
