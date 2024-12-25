import React from "react";
import Banner from "../Components/Banner";
import BannerTwo from "../Components/BannerTwo";
import BannerThree from "../Components/BannerThree";
import HomePageQuires from "./HomePageQuires";

const Home = () => {
  return (
    <div>
      <Banner></Banner>
      <BannerTwo></BannerTwo>
      <BannerThree></BannerThree>
      <HomePageQuires></HomePageQuires>
    </div>
  );
};

export default Home;
