"use client";

import { useState, useEffect } from "react";
import Link from "next/link.js";
import { getLocationLatLongList } from "@/lib/location-info.js";
import Image from "next/image.js";

const LocationSwicher = () => {
  const [switcher, setSwitcher] = useState(false);
  const [locationList, setLocationList] = useState([]);
  useEffect(() => {
    const getLocation = async () => {
      const locationList = await getLocationLatLongList();
      setLocationList(locationList);
    };

    getLocation();
  }, []);

  return (
    <>
      <div class="relative">
        <button onClick={() => setSwitcher(!switcher)}>
          <Image
            class="size-9"
            src="link.svg"
            alt="link icon"
            width={36}
            height={36}
          />
        </button>
        {switcher && (
          <div className="absolute left-0 top-12 z-[999] w-full min-w-[280px] rounded-md bg-white p-4 shadow max-md:-translate-x-1/2">
            <ul
              role="list"
              className="divide-y divide-gray-100 [&>*]:py-2 [&>li]:cursor-pointer"
            >
              {locationList.map((item) => (
                <li key={item.location}>
                  <Link
                    href={`/${item.location}?latitude=${item.latitude}&longitude=${item.longitude}`}
                  >
                    {item.location}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </>
  );
};

export default LocationSwicher;
