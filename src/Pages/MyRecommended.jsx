import axios from "axios";
import { useContext, useEffect, useState } from "react";
import MyRecommendTable from "../Components/MyRecommendTable/MyRecommendTable";
import { AuthContext } from "../Provider/AuthProvider";

const MyRecommended = () => {
  const { user } = useContext(AuthContext);
  const [recommend, setMyRecommend] = useState([]);

  useEffect(() => {
    if (user?.email) {
      fetchAllBids(user.email);
    }
  }, [user?.email]);

  const fetchAllBids = async (email) => {
    try {
      const { data } = await axios.get(
        `${import.meta.env.VITE_API_URL}/all-recommended/${email}`
      );
      setMyRecommend(data);
    } catch (error) {
      console.error("Error fetching recommendations:", error);
    }
  };

  return (
    <>
      <div>
        <div className="overflow-x-auto px-3 mt-10 ">
          <table className="w-full shadow-md border mx-auto border-gray-100 my-6">
            <thead>
              <tr className="bg-[#0095FF] text-white">
                <th className="py-4 px-6 text-lg text-left border-b">
                  Recommend Image
                </th>
                <th className="py-4 px-6 text-lg text-left border-b">
                  Recommend Product Name
                </th>
                <th className="py-4 px-6 text-lg text-left border-b">
                  Recommend reason
                </th>
                <th className="py-4 px-6 text-lg text-left border-b">
                  Actual Product Name
                </th>
                <th className="py-4 px-6 text-lg text-left border-b">Date</th>
                <th className="py-4 px-6 text-lg border-b text-end">Action</th>
              </tr>
            </thead>
            <tbody>
              {recommend.map((recomm, indx) => (
                <MyRecommendTable
                  key={indx}
                  setMyRecommend={setMyRecommend}
                  recomm={recomm}
                ></MyRecommendTable>
              ))}
              {/* {loading ? (
                <p>Loading recommendations...</p>
              ) : recommend.length > 0 ? (
                recommend.map((recomm) => (
                  <MyRecommendTable
                    key={recomm.id || recomm.email || recomm.someUniqueField} // Use a unique field from your data
                    setMyRecommend={setMyRecommend}
                    recomm={recomm}
                  />
                ))
              ) : (
                <p>No recommendations available</p>
              )} */}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
};

export default MyRecommended;
