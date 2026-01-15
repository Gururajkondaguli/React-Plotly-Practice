// src/services/freightService.js

export async function fetchFreightData() {
  const response = await fetch("http://localhost:8000/freight-data", {
    method: "GET"
  });

  if (!response.ok) {
    throw new Error("Failed to fetch freight data");
  }

  const result = await response.json();
  return result.response; // Array(69)
}
