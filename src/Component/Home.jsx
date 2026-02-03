import React, { useEffect, useState } from "react";
import { NavLink, useLoaderData } from "react-router";
import TreeCard from "./TreeCard";
import SlidImg from "./SlidImg";
import TopTreeCard from "./TopTreeCard";
import TreeExperts from "./TreeExperts";
import img1 from "../assets/pngwing.com.png";
import img2 from "../assets/pngwing2.com.png";
import TreeCareTips from "./TreeCareTips";
import Swipers from "./Swipers";
import HeroSwiper from "./HeroSwiper";

const Home = () => {
  const data = useLoaderData();
  const [feachData, setFeachData] = useState(null);
  const [Tips, SetTips] = useState(null);

  //console.log(data);

  useEffect(() => {
    async function TreeExfetshDataFunction() {
      const data = await fetch("/tree_experts_bangladesh.json");
      const res = await data.json();
      setFeachData(res);
    }

    TreeExfetshDataFunction();

    async function TreeTipsFetshDataFunction() {
      const res = await fetch("/PlantCareTips.json");
      const data = await res.json();
      SetTips(data);
    }

    TreeTipsFetshDataFunction();
  }, []);

  //console.log(feachData);

  return (
    <div>
      <div className="flex sm:m-10 m-0 items-center sm:h-[70vh] h-[40vh]">
        <div className="sm:mx-10 mx-0 sm:w-[50vw] bg-green-50 h-full rounded-4xl w-full">
          <HeroSwiper></HeroSwiper>
        </div>
        <div className="sm:w-[50vw] sm:block hidden">
          <SlidImg data={data}></SlidImg>
        </div>
      </div>
      {/* <div>Discount</div> */}
      <div>
        <div className="sm:text-7xl text-5xl font-bold text-center my-15">
          Top Rated Indoor Plant
        </div>
        <div className="grid xl:grid-cols-4 lg:grid-cols-3 md:grid-cols-2 grid-cols-1  m-auto gap-5">
          {data.map((data) => (
            <TopTreeCard data={data}></TopTreeCard>
          ))}
        </div>
        <div className="flex justify-center items-center my-10">
          <NavLink to="/plants">
            <button className="btn bg-[#176b39] hover:bg-[#4ec06e] hover:text-[#f8f8ec] text-[#f8f8ec] text-center m-auto px-10">
              See All
            </button>
          </NavLink>
        </div>
      </div>

      <div>
        <div className="sm:text-7xl text-5xl font-bold text-center my-15">
          Our Tree Experts
        </div>
        <div className="flex justify-center items-center">
          <div>
            <img src={img1} className="w-80 xl:block hidden" alt="" />
          </div>
          <div className="lg:flex grid md:grid-cols-2 grid-cols-1 justify-center items-center gap-10">
            {feachData?.map((data) => (
              <TreeExperts data={data}></TreeExperts>
            ))}
          </div>
          <div>
            <img src={img2} className="w-80 xl:block hidden" alt="" />
          </div>
        </div>
      </div>
      <div>
        <div className="sm:text-7xl text-5xl font-bold text-center my-15">
          Plant of the Week
        </div>
        <div>
          <Swipers></Swipers>
        </div>
      </div>
      <div>
        <div className="sm:text-7xl text-5xl font-bold text-center my-15">
          Plant Care Tips
        </div>
        <div className="grid xl:grid-cols-4 lg:grid-cols-3 md:grid-cols-2 grid-cols-1 m-auto gap-5 mb-10">
          {Tips?.map((data) => (
            <TreeCareTips data={data}></TreeCareTips>
          ))}
        </div>
        <div></div>
      </div>
    </div>
  );
};

export default Home;
