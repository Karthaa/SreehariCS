// Worker entry: wraps the OpenNext worker with the canonical-host redirect.
//
// When the CANONICAL_HOST var is set (for example "sreeharicatering.com"),
// requests to the old workers.dev address and to www.<domain> get a one-to-one
// 301 to the same path and query on the canonical host. Preview URLs
// (<version>-sreehari-catering...) are left alone so previews keep working.
// With CANONICAL_HOST unset this does nothing.
import handler from "./.open-next/worker.js";

export { DOQueueHandler, DOShardedTagCache, BucketCachePurge } from "./.open-next/worker.js";

const LEGACY_HOST = "sreehari-catering.sreehari-catering.workers.dev";

export default {
  async fetch(request, env, ctx) {
    const canonical = env.CANONICAL_HOST;
    if (canonical) {
      const url = new URL(request.url);
      if (url.hostname === LEGACY_HOST || url.hostname === `www.${canonical}`) {
        url.protocol = "https:";
        url.hostname = canonical;
        url.port = "";
        return Response.redirect(url.toString(), 301);
      }
    }
    return handler.fetch(request, env, ctx);
  },
};
