import React from "react";
import { useLoaderData } from "react-router";
import TreeCard from "./TreeCard";

const Plants = () => {
  const data = useLoaderData();


  return (
    <div>
      <div className="text-7xl font-bold text-center my-15">
        All Plants
      </div>
      <div className="grid xl:grid-cols-4 lg:grid-cols-3 md:grid-cols-2 grid-cols-1 m-auto gap-10 mb-10">
        {data.map((data) => (
          <TreeCard data={data}></TreeCard>
        ))}
      </div>
    </div>
  );
};

export default Plants;
