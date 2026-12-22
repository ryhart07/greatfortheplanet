const BASE_URL = "https://api.carbonintensity.org.uk";
export const PUBLIC_URL = "https://carbonintensity.org.uk/";

async function fetchFromAPI(endpoint) {
  const response = await fetch(`${BASE_URL}${endpoint}`);

  if (!response.ok) {
    throw new Error(`API error: ${response.status} ${response.statusText}`);
  }

  return response.json();
}

export async function getNationalIntensity() {
  const json = await fetchFromAPI("/intensity");
  console.log("API Response:", json);
  return json.data[0];
}

export async function getRegionalIntensity() {
  const json = await fetchFromAPI("/regional");
  console.log("API Response:", json);

  if (json.data?.length) {
    return { regions: json.data[0].regions, lastUpdated: null };
  }
  return getLastPublishedRegionalIntensity();
}

// The API can stop publishing for days, so step back a day at a time to its newest readings
async function getLastPublishedRegionalIntensity() {
  const dayInMs = 24 * 60 * 60 * 1000;

  for (let daysBack = 0; daysBack < 14; daysBack++) {
    const time = new Date(Date.now() - daysBack * dayInMs).toISOString().slice(0, 16) + "Z";
    const json = await fetchFromAPI(`/regional/intensity/${time}/pt24h`);
    const latest = json.data?.at(-1);

    if (latest) {
      return { regions: latest.regions, lastUpdated: latest.to };
    }
  }
  throw new Error("No recent carbon intensity data");
}