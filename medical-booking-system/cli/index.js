import { collectUserInput } from "./prompts.js";
import { submitBooking, pollBookingStatus } from "./api.js";

async function startCLI() {
  console.log("Medical Clinic Booking System\n");

  try {
    const bookingRequest = await collectUserInput();
    console.log(bookingRequest);

    console.log("\nSubmitting booking request...\n");

    const bookingId = await submitBooking(bookingRequest);

    console.log(`Booking request created. ID: ${bookingId}\n`);
    console.log("Tracking booking status...\n");

    await pollBookingStatus(bookingId);
  } catch (err) {
    console.error("Error:", err.message);
  }
}

startCLI();
