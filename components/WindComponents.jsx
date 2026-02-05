import { getWindData } from "@/lib/weather-info.js";
import React from "react";
import Card from "./Card.jsx";
import Image from "next/image.js";

const WindComponents = async ({ lat, lon }) => {
  const { speed, deg } = await getWindData(lat, lon);

  return (
    <>
      <>
        <Card>
          <h6 className="feature-name">Wind</h6>
          <div className="feature-main">
            <Image
              className="max-w-20"
              src="/icon_wind.png"
              alt="wind icon"
              width={50}
              height={50}
            />
            <h3 className="feature-title">{speed} meter/sec</h3>
            <span className="feature-name">{deg} degrees</span>
          </div>
        </Card>
      </>
    </>
  );
};

export default WindComponents;
