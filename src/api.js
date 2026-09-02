// Read an API response safely, even when Tomcat sends an empty error response.
export async function readApiResponse(response) {
  if (response.status === 502) {
    throw new Error("The Java backend is not running. Start Tomcat on port 8080 and try again.");
  }

  const text = await response.text();
  let data = {};

  if (text.trim()) {
    try {
      data = JSON.parse(text);
    } catch {
      throw new Error(`The server returned an invalid response (HTTP ${response.status}).`);
    }
  }

  if (!response.ok || data.success === false) {
    throw new Error(data.message || `Request failed (HTTP ${response.status}).`);
  }

  return data;
}
