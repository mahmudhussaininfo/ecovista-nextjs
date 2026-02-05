import Location from "@/components/Location.jsx";
import NoLocationInfo from "@/components/NoLocationInfo.jsx";
import { getSolvedLatLong } from "@/lib/location-info.js";
import React from "react";

const LocationPage = async ({
  params: { location },
  searchParams: { latitude, longitude },
}) => {
  const solved = await getSolvedLatLong(location, latitude, longitude);
  if (solved?.lat && solved?.lon) {
    return <Location lat={solved.lat} lon={solved.lon} />;
  } else {
    return <NoLocationInfo msg="NO LOCATION DATA" />;
  }
};

export default LocationPage;
