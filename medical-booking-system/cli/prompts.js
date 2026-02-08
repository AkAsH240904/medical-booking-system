import inquirer from "inquirer";

const SERVICES = {
  Male: [
    { name: "Orthopedic (₹600)", value: { name: "Orthopedic", price: 600 } },
    { name: "General Checkup (₹400)", value: { name: "General Checkup", price: 400 } },
    { name: "Blood Test (₹300)", value: { name: "Blood Test", price: 300 } },
  ],
  Female: [
    { name: "Gynecology (₹700)", value: { name: "Gynecology", price: 700 } },
    { name: "General Checkup (₹400)", value: { name: "General Checkup", price: 400 } },
    { name: "Blood Test (₹300)", value: { name: "Blood Test", price: 300 } },
  ],
};

function isValidDate(val) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(val)) return false;
  const date = new Date(val);
  return !isNaN(date.getTime());
}

export async function collectUserInput() {
  const user = await inquirer.prompt([
    { type: "input", name: "name", message: "Enter your name:" },
    {
      type: "list",
      name: "gender",
      message: "Select gender:",
      choices: ["Male", "Female"], // restrict to valid options only
    },
    {
      type: "input",
      name: "dob",
      message: "Date of Birth (YYYY-MM-DD):",
      validate: (val) => (isValidDate(val) ? true : "Invalid date format or value"),
    },
  ]);

  // Get services list safely
  const genderServices = SERVICES[user.gender] || [];
  if (genderServices.length === 0) {
    throw new Error(`No services available for gender: ${user.gender}`);
  }

  const services = await inquirer.prompt([
    {
      type: "checkbox",
      name: "services",
      message: "Select medical services:",
      choices: genderServices,
      validate: (input) => (input.length > 0 ? true : "Select at least one service"),
    },
  ]);

  // Defensive check for services
  const selectedServices = Array.isArray(services.services) ? services.services : [];

  return {
    name: user.name,
    gender: user.gender,
    dob: user.dob,
    services: selectedServices,
  };
}
