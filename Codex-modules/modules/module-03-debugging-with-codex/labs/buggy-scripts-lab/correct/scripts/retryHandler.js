const requestedRetries = Number(process.argv[2]);
const maxRetries = Number.isFinite(requestedRetries) && requestedRetries > 0 ? Math.max(1, Math.floor(requestedRetries)) : 3;
const windows = new Array(maxRetries).fill(1000);
console.log("Retry windows:", windows);
