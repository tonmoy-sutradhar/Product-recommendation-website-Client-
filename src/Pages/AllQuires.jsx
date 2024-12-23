import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../Provider/AuthProvider";
import axios from "axios";

const AllQuires = () => {
  const { user } = useContext(AuthContext);
  const [quires, setQuires] = useState([]);

  useEffect(() => {
    allQuires();
  }, [user?.email]);

  const allQuires = async () => {
    const { data } = await axios.get(
      `${import.meta.env.VITE_API_URL}/all-quires`
    );
    setQuires(data);
  };
  console.log(quires);
  return (
    <div>
      <h1>All Quires {quires.length}</h1>
    </div>
  );
};

export default AllQuires;
