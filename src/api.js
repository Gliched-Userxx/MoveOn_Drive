// Read an API response safely, even when Tomcat sends an empty error response.
export async function readApiResponse(response) {
  const text = await response.text();
  let data = {};

  if (text.trim()) {
    try {
      data = JSON.parse(text);
    } catch {
      if (response.status === 502) {
        throw new Error("We could not connect to the Java backend. Please start Tomcat on port 8080 and try again.");
      }
      throw new Error(`The server returned an invalid response (HTTP ${response.status}).`);
    }
  }

  if (!response.ok || data.success === false) {
    const serverMessage = typeof data.message === "string" ? data.message.trim() : "";
    const fallbackMessage = response.status === 502
      ? "We could not connect to the Java backend. Please start Tomcat on port 8080 and try again."
      : `Request failed (HTTP ${response.status}).`;
    throw new Error(serverMessage || fallbackMessage);
  }

  return data;
}
