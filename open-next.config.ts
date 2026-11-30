import { defineCloudflareConfig } from "@opennextjs/cloudflare";

// No incremental cache is configured: every page is statically generated at
// build time, so the site needs no KV, R2 or D1 (keeps it on the free tier).
export default defineCloudflareConfig();
