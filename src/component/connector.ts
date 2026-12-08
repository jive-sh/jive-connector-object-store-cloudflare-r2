import { defineConnector } from "jive-abstract-connector";
import { objectStore } from "jive-abstract-connector-object-store";
import { CloudflareFailure } from "./cloudflare/failure";
import { CLOUDFLARE } from "./cloudflare/http/impl";
import type { CloudflareToken } from "./cloudflare/http/interface";
import { cloudflareSystem } from "./cloudflare/system";

export const cloudflare = cloudflareSystem(() => ({
  api: process.env["CLOUDFLARE_API_URL"] ?? CLOUDFLARE.api,
  auth: process.env["CLOUDFLARE_AUTH_URL"] ?? CLOUDFLARE.auth,
}), function* () {
  return yield* new CloudflareFailure({ message: "R2 signing credentials are not configured" });
});

export const connector: ReturnType<typeof defineConnector<readonly [typeof objectStore], CloudflareToken>> = defineConnector({
  providers: [objectStore],
  system: cloudflare,
  requireAccountActivation: () => process.env["REQUIRE_ACCOUNT_ACTIVATION"] === "true",
});
