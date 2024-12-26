import axios from "axios";
import React, { useContext, useEffect, useState } from "react";
import { AuthContext } from "../Provider/AuthProvider";
import MyQuiresCard from "../Components/MyQuires_Card/MyQuiresCard";
import { Link } from "react-router-dom";

const MyQuires = () => {
  const { user } = useContext(AuthContext);
  const [quires, setQuires] = useState([]);

  useEffect(() => {
    allMyQuires();
  }, [user?.email]);

  const allMyQuires = async () => {
    const { data } = await axios.get(
      `${import.meta.env.VITE_API_URL}/my-quires/${user?.email}`
    );
    setQuires(data);
  };
  console.log(quires);
  // console.log(
  //   "API URL:",
  //   `${import.meta.env.VITE_API_URL}/my-quires/${user?.email}`
  // );

  // console.log("User email:", user?.email);

  // useEffect(() => {
  //   if (user?.email) {
  //     fetch(
  //       `${import.meta.env.VITE_API_URL}/all-recommended?email=${user.email}`
  //     )
  //       .then((res) => res.json())
  //       .then((data) => setQuires(data))
  //       .catch((err) => console.error("Error fetching user equipment:", err));
  //   }
  // }, [user?.email]);

  return (
    <>
      <div className="ml-10 mb-3 mt-16">
        <p className="text-xl">
          User Name: <span className="text-blue-500">{user?.displayName}</span>
        </p>
        <h1 className="text-xl">
          User Email: <span className="text-blue-500">{user?.email}</span>
        </h1>
      </div>
      <div>
        <div className="grid grid-cols-1 my-7 mx-auto md:grid-cols-2 lg:grid-cols-3 gap-4  px-9">
          {quires.length > 0 ? (
            quires.map((quire) => (
              <MyQuiresCard
                key={quire._id}
                quire={quire}
                setQuires={setQuires}
              ></MyQuiresCard>
            ))
          ) : (
            <div className=" ">
              <h1 className="text-center mb-3 font-bold text-orange-400 mr-10">
                No queries found. Click the button below to add query!
              </h1>
              <Link className="text-start" to="/addQuires">
                <button className="btn text-start  bg-lime-400">
                  Add Quires
                </button>
              </Link>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default MyQuires;
