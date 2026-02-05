import NoLocationInfo from "@/components/NoLocationInfo.jsx";
import TemperatureComponent from "@/components/Temparature.jsx";
import { getSolvedLatLong } from "@/lib/location-info.js";
import React from "react";

const TemperaturePage = async ({
  params: { location },
  searchParams: { latitude, longitude },
}) => {
  const solved = await getSolvedLatLong(location, latitude, longitude);
  if (solved?.lat && solved?.lon) {
    return <TemperatureComponent lat={solved.lat} lon={solved.lon} />;
  } else {
    return <NoLocationInfo msg="NO TEMPERATURE DATA" />;
  }
};

export default TemperaturePage;
