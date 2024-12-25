import axios from "axios";
import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../Provider/AuthProvider";
import MyRecommendTable from "../Components/MyRecommendTable/MyRecommendTable";

const MyRecommended = () => {
  const { user } = useContext(AuthContext);
  const [recommend, setMyRecommend] = useState([]);

  useEffect(() => {
    fetchAllBids();
  }, [user?.email]);

  const fetchAllBids = async () => {
    const { data } = await axios.get(
      `${import.meta.env.VITE_API_URL}/all-recommended/${user?.email}}`
    );
    setMyRecommend(data);
  };
  return (
    <>
      <div>
        <div className="overflow-x-auto px-3">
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
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
};

export default MyRecommended;
