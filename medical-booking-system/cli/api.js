import axios from "axios";

const BASE_URL = "http://localhost:8080";

export async function submitBooking(payload) {
  try {
    const res = await axios.post(`${BASE_URL}/booking`, payload,{headers:{"Content-Type":"application/json" }});
    return res.data.bookingId;
  } catch (err) {
    // Show detailed error info
    if (err.response) {
      throw new Error(`Request failed with status code ${err.response.status}: ${err.response.data.message || err.response.statusText}`);
    } else {
      throw new Error(err.message);
    }
  }
}

export async function pollBookingStatus(bookingId) {
  let finished = false;

  while (!finished) {
    try {
      const res = await axios.get(`${BASE_URL}/booking/${bookingId}/status`);
      const { status, message } = res.data;

      console.log(`➡ ${status}${message ? ` - ${message}` : ""}`);

      if (["SUCCESS", "FAILED"].includes(status)) {
        finished = true;
        console.log("\nFinal Status:", status);
        if (message) console.log("ℹ️", message);
      }
    } catch (err) {
      console.error("Error fetching booking status:", err.message);
      finished = true; // stop polling on error
    }

    await new Promise((r) => setTimeout(r, 1500));
  }
}
