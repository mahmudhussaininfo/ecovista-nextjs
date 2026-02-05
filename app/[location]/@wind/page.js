import NoLocationInfo from "@/components/NoLocationInfo.jsx";
import WindComponents from "@/components/WindComponents.jsx";
import { getSolvedLatLong } from "@/lib/location-info.js";
import React from "react";

const WindPage = async ({
  params: { location },
  searchParams: { latitude, longitude },
}) => {
  const solved = await getSolvedLatLong(location, latitude, longitude);
  if (solved?.lat && solved?.lon) {
    return <WindComponents lat={solved.lat} lon={solved.lon} />;
  } else {
    return <NoLocationInfo msg="NO WIND DATA" />;
  }
};

export default WindPage;
