import NoLocationInfo from "@/components/NoLocationInfo.jsx";
import WeatherComponent from "@/components/WeatherComponent.jsx";
import { getSolvedLatLong } from "@/lib/location-info.js";
import React from "react";

const WeatherPage = async ({
  params: { location },
  searchParams: { latitude, longitude },
}) => {
  const solved = await getSolvedLatLong(location, latitude, longitude);
  if (solved?.lat && solved?.lon) {
    return <WeatherComponent lat={solved.lat} lon={solved.lon} />;
  } else {
    return <NoLocationInfo msg="NO WEATHER DATA" />;
  }
};

export default WeatherPage;
