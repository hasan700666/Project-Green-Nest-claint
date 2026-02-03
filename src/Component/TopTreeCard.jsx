import React from "react";
import { NavLink } from "react-router";
import { FaStar } from "react-icons/fa";

const TopTreeCard = ({ data }) => {
  //console.log(data);

  return (
    <div>
      <div className="m-auto flex  flex-col items-center">
        <div className="card bg-base-100 w-96 shadow-sm">
          <NavLink to={`plant_details/${data.plantId}`}>
            <figure className="px-10 pt-10">
              <img
                src={data.image}
                alt="Shoes"
                className="rounded-xl w-100 h-60 object-cover"
              />
            </figure>
            <div className="card-body items-center text-center">
              <h2 className="card-title">{data.plantName}</h2>
              <div className="flex justify-between w-full">
                <p className="bg-[#176b39] rounded-4xl text-white mx-10">${data.price}</p>
                <p className="flex justify-center items-center bg-[#176b39] rounded-4xl text-white mx-10" ><FaStar />{data.rating}</p>
              </div>
              <div className="card-actions">
                <button className="btn bg-[#176b39] hover:bg-[#4ec06e] hover:text-[#f8f8ec] text-[#f8f8ec]">View Details</button>
              </div>
            </div>
          </NavLink>
        </div>
      </div>
    </div>
  );
};

export default TopTreeCard;
