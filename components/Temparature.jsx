import { getTemperatureData } from "@/lib/weather-info.js";
import React from "react";
import Card from "./Card.jsx";
import Image from "next/image.js";

const TemperatureComponent = async ({ lat, lon }) => {
  const { temp, feels_like } = await getTemperatureData(lat, lon);

  return (
    <>
      <Card>
        <h6 className="feature-name">Current Temperature</h6>
        <div className="feature-main">
          <Image
            class="max-w-20"
            src="/icon_tempareture.png"
            alt="rain icon"
            width={50}
            height={50}
          />
          <h3 className="feature-title">{temp}°C</h3>

          <span className="feature-name">Feels Like {feels_like}</span>
        </div>
      </Card>
    </>
  );
};

export default TemperatureComponent;
