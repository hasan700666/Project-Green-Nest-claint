import React from "react";
import { NavLink } from "react-router";

const TreeCareTips = ({ data }) => {
  //console.log(data);

  return (
    <div>
      <div className="m-auto flex  flex-col items-center">
        <div className="card bg-base-100 w-96 shadow-sm">
          <NavLink to={`plant_Tips/${data.id}`}>
            <figure className="px-10 pt-10">
              <img
                src={data.img}
                alt="Shoes"
                className="rounded-xl w-100 h-60 object-cover"
              />
            </figure>
            <div className="card-body items-center text-center">
              <h2 className="card-title">{data.plantName}</h2>
              <div className=" w-full">
                <button className="btn bg-[#176b39] hover:bg-[#4ec06e] hover:text-[#f8f8ec] text-[#f8f8ec] w-full">
                  See Tips
                </button>
              </div>
            </div>
          </NavLink>
        </div>
      </div>
    </div>
  );
};

export default TreeCareTips;
