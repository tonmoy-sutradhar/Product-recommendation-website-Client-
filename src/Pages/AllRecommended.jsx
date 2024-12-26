import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../Provider/AuthProvider";
import axios from "axios";
import AllRecommendedCard from "../Components/AllRecommendedCard.jsx/AllRecommendedCard";

const AllRecommended = () => {
  const { user } = useContext(AuthContext);
  const [recommend, setRecommend] = useState([]);

  useEffect(() => {
    const fetchAllQuires = async () => {
      try {
        const { data } = await axios.get(
          `${import.meta.env.VITE_API_URL}/all-recommended`
        );
        setRecommend(data);
      } catch (error) {
        console.error("Error fetching jobs:", error);
      }
    };
    fetchAllQuires();
  }, []);
  return (
    <>
      <div className=" w-[70%] mx-auto mt-16">
        {recommend.map((reco) => (
          <AllRecommendedCard key={reco._id} reco={reco}></AllRecommendedCard>
        ))}
      </div>
    </>
  );
};

export default AllRecommended;
