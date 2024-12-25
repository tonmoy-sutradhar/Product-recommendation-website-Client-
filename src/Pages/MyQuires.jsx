import axios from "axios";
import React, { useContext, useEffect, useState } from "react";
import { AuthContext } from "../Provider/AuthProvider";
import MyQuiresCard from "../Components/MyQuires_Card/MyQuiresCard";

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
      <div className="ml-10 mb-3">
        <p className="text-xl">
          User Name: <span className="text-blue-500">{user?.displayName}</span>
        </p>
        <h1 className="text-xl">
          User Email: <span className="text-blue-500">{user?.email}</span>
        </h1>
      </div>
      <div>
        <div className="grid grid-cols-1 my-7 mx-auto md:grid-cols-2 lg:grid-cols-3 gap-4  px-9">
          {quires.map((quire) => (
            <MyQuiresCard
              key={quire._id}
              quire={quire}
              setQuires={setQuires}
            ></MyQuiresCard>
          ))}
        </div>
      </div>
    </>
  );
};

export default MyQuires;
