import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../Provider/AuthProvider";
import axios from "axios";
import AllQuiresCard from "../Components/AllQuiresCard/AllQuiresCard";

const AllQuires = () => {
  const { user } = useContext(AuthContext);
  const [quires, setQuires] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetchAllQuires = async () => {
      try {
        const { data } = await axios.get(
          `${import.meta.env.VITE_API_URL}/all-quires?search=${search}`
        );
        setQuires(data);
      } catch (error) {
        console.error("Error fetching jobs:", error);
      }
    };
    fetchAllQuires();
  }, [search]);

  const handleReset = () => {
    setSearch("");
  };

  // useEffect(() => {
  //   allQuires();
  // }, []);

  // const allQuires = async () => {
  //   const { data } = await axios.get(
  //     `${import.meta.env.VITE_API_URL}/all-quires`
  //   );
  //   setQuires(data);
  // };
  // console.log(quires);
  return (
    <div className="container px-6  mx-auto min-h-[calc(100vh-306px)] flex justify-between">
      <div>
        <div className="flex flex-col md:flex-row justify-center items-center gap-5 ">
          {/* <form> */}
          <div className="flex p-1 border-blue-500 overflow-hidden border rounded-lg    focus-within:ring focus-within:ring-opacity-40 focus-within:border-blue-400 focus-within:ring-blue-300">
            <input
              className="px-6 py-2 text-gray-700 placeholder-gray-500 bg-white outline-none focus:placeholder-transparent"
              type="text"
              name="search"
              // For search we can user onChange || onBlur
              // onBlur={(e) => setSearch(e.target.value)}
              // value={search}
              placeholder="Search a quire"
              aria-label="Enter Job Title"
            />

            <button className="px-1 md:px-4 py-3 text-sm font-medium tracking-wider text-gray-100 uppercase transition-colors duration-300 transform bg-blue-400  rounded-md hover:bg-gray-600 focus:bg-gray-600 focus:outline-none">
              Search
            </button>
          </div>

          <button onClick={handleReset} className="btn bg-lime-400">
            Reset
          </button>
        </div>
        <div className="grid grid-cols-1 gap-4 my-4 md:grid-cols-2 lg:grid-cols-3 ">
          {quires.map((quires, indx) => (
            <AllQuiresCard key={indx} quires={quires}></AllQuiresCard>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AllQuires;
