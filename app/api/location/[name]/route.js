import { getLocationByName } from "../location-utils.js";

export async function GET(_request, { params }) {
  const { name } = params;

  const data = await getLocationByName(name);
  return Response.json(data);
}
