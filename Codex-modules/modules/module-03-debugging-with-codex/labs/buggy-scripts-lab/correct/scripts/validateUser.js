const userPayload = process.argv[2];
let user;

if (userPayload) {
  try {
    user = JSON.parse(userPayload);
  } catch {
    console.log("Invalid user payload. Provide valid JSON with a 'roles' array.");
    process.exit(0);
  }
}

function describeAccess(u) {
  const roles = Array.isArray(u?.roles) ? u.roles : [];
  return roles.map((role) => role.toUpperCase()).join(", ");
}

if (!user) {
  console.log("No user payload supplied. Provide a JSON object with a 'roles' array.");
} else {
  console.log("User access:", describeAccess(user));
}
