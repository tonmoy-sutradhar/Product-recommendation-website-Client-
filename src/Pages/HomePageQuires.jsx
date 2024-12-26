import axios from "axios";
import { useEffect, useState } from "react";
import HomePageQureCard from "../Components/HomePageQureCard";

const HomePageQuires = () => {
  const [quires, setQuires] = useState([]);

  useEffect(() => {
    const fetchAllQuires = async () => {
      try {
        const { data } = await axios.get(
          `${import.meta.env.VITE_API_URL}/all-quires`
        );
        setQuires(data);
      } catch (error) {
        console.error("Error fetching jobs:", error);
      }
    };
    fetchAllQuires();
  }, []);
  return (
    <>
      <h1 className="text-lime-500 text-center text-4xl font-bold">
        All Product's
      </h1>
      <div className="grid grid-cols-1 my-7 mx-auto md:grid-cols-2 lg:grid-cols-3 gap-4  px-9">
        {quires.map((query, indx) => (
          <HomePageQureCard key={indx} query={query}></HomePageQureCard>
        ))}
      </div>
    </>
  );
};

export default HomePageQuires;
