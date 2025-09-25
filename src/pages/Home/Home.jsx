import React from "react";
import "./Home.css";
import Navbar from "../../components/Navbar/Navbar";
import HeroSec from "../../components/herosection/HeroSec";
import TitleCard from "../../components/Title Cards/TitleCard";
import Footer from "../../components/footer/Footer";

const Home = () => {
  return (
    <div className="home">
      <Navbar />
      <HeroSec />
      <TitleCard heading={"Popular On Vidtube"} category={"top_rated"} />
      <TitleCard heading={"Blockbuster Movies"} category={"popular"} />
      <TitleCard heading={"Only On Vidtube"} category={"upcoming"} />
      <TitleCard heading={"Upcoming"} category={"now_playing"} />
      {/* <TitleCard heading={"Top Picks For You"} /> */}
      <Footer />
    </div>
  );
};

export default Home;
