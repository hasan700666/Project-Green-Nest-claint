import React, { useEffect, useState } from "react";
import { useLoaderData, useParams } from "react-router";

const PlantsTips = () => {
  const [tree, SetTree] = useState(null);

  const data = useLoaderData();

  //console.log(data);

  const { id } = useParams();

  //console.log(id);

  useEffect(() => {
    const findID = data.find((data) => id == data.id);

    SetTree(findID);
  }, []);

  //console.log(tree);

  return (
    <div>
      <section className="min-h-screen  flex flex-col items-center justify-center py-10 px-6">
        <div className="text-7xl font-bold text-center my-15">
          Tips of {tree?.plantName}
        </div>
        <div className="max-w-5xl w-full bg-white rounded-2xl shadow-lg overflow-hidden grid md:grid-cols-2">
          {/* Left Side - Plant Image */}
          <div className="bg-[#f8f8ec] flex items-center justify-center p-6">
            <img
              src={tree?.img}
              alt="Rubber Plant"
              className="rounded-xl shadow-md object-cover w-full max-w-sm"
            />
          </div>

          {/* Right Side - Plant Tips */}
          <div className="p-8 space-y-5">
            <h2 className="text-3xl font-semibold text-[#176b39]">
              {tree?.plantName}
            </h2>
            <p className="text-gray-600 text-sm italic">
              Learn how to keep your{" "}
              <span className="font-medium text-[#176b39]">
                {tree?.plantName}
              </span>{" "}
              healthy and thriving indoors.
            </p>

            <div className="space-y-4 text-gray-700">
              <div>
                <h3 className="font-semibold text-[#176b39]">💧 Watering</h3>
                <p>{tree?.watering}</p>
              </div>

              <div>
                <h3 className="font-semibold text-[#176b39]">🌤 Sunlight</h3>
                <p>{tree?.sunlight}</p>
              </div>

              <div>
                <h3 className="font-semibold text-[#176b39]">🌱 Fertilizing</h3>
                <p>{tree?.fertilizing}</p>
              </div>

              <div>
                <h3 className="font-semibold text-[#176b39]">
                  🧴 Fertilizer Type
                </h3>
                <p>{tree?.fertilizer}</p>
              </div>
            </div>
            <div className="flex sm:block justify-center items-center">
              <button className="mt-4 btn bg-[#176b39] hover:bg-[#4ec06e] hover:text-[#f8f8ec] text-[#f8f8ec]">
                Read More
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
export default PlantsTips;
