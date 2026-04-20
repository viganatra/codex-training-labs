const defaults = {
  host: "api.example.com",
  retries: 3,
  timeout: 5000
};

let overrides = {};

if (process.env.CONFIG_OVERRIDES) {
  try {
    overrides = JSON.parse(process.env.CONFIG_OVERRIDES);
  } catch {
    console.log("CONFIG_OVERRIDES must be valid JSON. Using defaults.");
  }
}

const consolidated = { ...defaults, ...overrides };
console.log("Merged configuration:", consolidated);
