// index.js
// This script checks for the presence of the SUPER_SECRET_TOKEN environment variable.
// In a real application, this token could be an API key, database password, or auth token.

const token = process.env.SUPER_SECRET_TOKEN;

console.log("==========================================");
console.log("   GitHub Secrets Verification Script     ");
console.log("==========================================");

if (!token) {
  console.error("❌ Error: SUPER_SECRET_TOKEN environment variable is NOT set.");
  console.error("Please configure it in GitHub Secrets and pass it as an environment variable in your workflow.");
  process.exit(1);
}

console.log("✅ Success: SUPER_SECRET_TOKEN was successfully read from the environment!");
console.log(`📏 Secret details:`);
console.log(`   - Length: ${token.length} characters`);

if (token.length > 4) {
  const masked = token.substring(0, 2) + "...[masked]..." + token.substring(token.length - 2);
  console.log(`   - Preview: ${masked}`);
} else {
  console.log(`   - Preview: ...[masked]...`);
}

console.log("==========================================");
