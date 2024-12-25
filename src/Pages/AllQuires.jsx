import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../Provider/AuthProvider";
import axios from "axios";
import AllQuiresCard from "../Components/AllQuiresCard/AllQuiresCard";

const AllQuires = () => {
  const { user } = useContext(AuthContext);
  const [quires, setQuires] = useState([]);
  const [search, setSearch] = useState("");
  const [gridColumns, setGridColumns] = useState(3);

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
    <div className="container px-6 mx-auto min-h-[calc(100vh-306px)] flex flex-col">
      <div className="flex flex-col md:flex-row justify-center items-center gap-5">
        <div className="flex p-1 border-blue-500 overflow-hidden border rounded-lg focus-within:ring focus-within:ring-opacity-40 focus-within:border-blue-400 focus-within:ring-blue-300">
          <input
            className="px-6 py-2 text-gray-700 placeholder-gray-500 bg-white outline-none focus:placeholder-transparent"
            type="text"
            name="search"
            onChange={(e) => setSearch(e.target.value)}
            value={search}
            placeholder="Search a quire"
            aria-label="Enter quire Title"
          />

          <button className="px-1 md:px-4 py-3 text-sm font-medium tracking-wider text-gray-100 uppercase transition-colors duration-300 transform bg-blue-400 rounded-md hover:bg-gray-600 focus:bg-gray-600 focus:outline-none">
            Search
          </button>
        </div>

        <button onClick={handleReset} className="btn bg-lime-400">
          Reset
        </button>

        <div className="flex justify-center gap-4 my-4">
          <button
            onClick={() => setGridColumns(1)}
            className={`btn ${
              gridColumns === 1 ? "bg-blue-500 text-white" : "bg-gray-300"
            }  hidden sm:block`}
          >
            1 Column
          </button>
          <button
            onClick={() => setGridColumns(2)}
            className={`btn ${
              gridColumns === 2 ? "bg-blue-500 text-white" : "bg-gray-300"
            }  hidden sm:block`}
          >
            2 Columns
          </button>
          <button
            onClick={() => setGridColumns(3)}
            className={`btn ${
              gridColumns === 3 ? "bg-blue-500 text-white" : "bg-gray-300"
            }  hidden sm:block`}
          >
            3 Columns
          </button>
        </div>
      </div>

      <div
        className={`grid gap-4 my-4 ${
          gridColumns === 1
            ? "grid-cols-1"
            : gridColumns === 2
            ? "grid-cols-1 sm:grid-cols-2"
            : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
        }`}
      >
        {quires.map((quire, indx) => (
          <AllQuiresCard key={indx} quires={quire}></AllQuiresCard>
        ))}
      </div>
    </div>
  );
};

export default AllQuires;
