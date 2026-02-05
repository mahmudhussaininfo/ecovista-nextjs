import { getLocations } from "./location-utils.js";

export async function GET() {
  const data = getLocations();

  return Response.json(data);
}
