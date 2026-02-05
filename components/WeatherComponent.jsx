import { getWeatherData } from "@/lib/weather-info.js";
import React from "react";
import Card from "./Card.jsx";
import Image from "next/image.js";

const WeatherComponent = async ({ lat, lon }) => {
  const { main, description } = await getWeatherData(lat, lon);

  return (
    <>
      <Card>
        <div>
          <h6 className="feature-name">Current Weather</h6>
          <div className="feature-main">
            <Image
              className="max-w-20"
              src="/icon_rain.png"
              alt="rain icon"
              width={50}
              height={50}
            />
            <h3 className="feature-title">{main}</h3>
            <span className="feature-name">{description}</span>
          </div>
        </div>
      </Card>
    </>
  );
};

export default WeatherComponent;
