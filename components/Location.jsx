import { getLocationData } from "@/lib/location-info.js";
import Image from "next/image.js";
import React from "react";
import LocationSwicher from "./LocationSwicher.jsx";

const Location = async ({ lat, lon }) => {
  const data = await getLocationData(lat, lon);
  console.log(data);

  return (
    <>
      <div class="col-span-12 flex flex-col justify-end lg:col-span-8 2xl:col-span-9">
        <div>
          <div class="mb-2 flex items-center gap-2">
            <h2 class="text-3xl font-bold text-white lg:text-4xl 2xl:text-[40px]">
              {data.continent}
            </h2>
            <LocationSwicher />
          </div>
          <p class="text-lg text-[#C4C4C4] lg:text-xl">
            {data.locality} | {data.countryName}
          </p>
          <div class="flex items-center gap-2 text-xs text-[#92B6F5] lg:text-sm">
            <span>{new Date().toLocaleTimeString()}</span>
            <span>{new Date().toDateString()}</span>
          </div>
        </div>
      </div>
    </>
  );
};

export default Location;
