import AqiComponents from "@/components/AqiComponents.jsx";
import NoLocationInfo from "@/components/NoLocationInfo.jsx";
import { getSolvedLatLong } from "@/lib/location-info.js";
import React from "react";

const AqiPage = async ({
  params: { location },
  searchParams: { latitude, longitude },
}) => {
  const solved = await getSolvedLatLong(location, latitude, longitude);
  if (solved?.lat && solved?.lon) {
    return <AqiComponents lat={solved.lat} lon={solved.lon} />;
  } else {
    return <NoLocationInfo msg="NO AQI DATA" />;
  }
};

export default AqiPage;
