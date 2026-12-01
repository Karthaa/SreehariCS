import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

// Every page is statically generated at build time. The prerendered pages are
// served from Workers static assets (free, no KV/R2/D1), and cache interception
// returns them without booting the Next.js renderer. This keeps CPU time per
// request low, which matters on the free Workers plan: without it, preview
// testing hit "Error 1102: Worker exceeded resource limits" on some requests.
export default defineCloudflareConfig({
  incrementalCache: staticAssetsIncrementalCache,
  enableCacheInterception: true,
});
