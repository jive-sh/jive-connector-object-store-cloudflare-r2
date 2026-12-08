# jive-connector-object-store-cloudflare-r2

Cloudflare R2 implements the `object-store` provider's `bucket` resource. It lists object metadata by prefix and gives a workflow an expiring HTTPS GET URL for one key in its bound bucket. The launcher downloads that object from R2.

The Jive app's **Connectors** flow starts a Cloudflare device sign-in for this mount. The existing DNS and backend-host Cloudflare connectors use the same first-party OAuth client. Their current scope sets give different access from the R2 connector.

Install the Convex component as `objectStoreCloudflareR2` and register its `cloudflareIdentity` with that mount. Supply the organization's `CONNECTION_KEY` to the component. Bind the workflow resource to `account-id/jurisdiction/bucket-name`; use `default` for a bucket without a jurisdiction. This connector's sign-in expects a single Cloudflare account on consent. Bucket discovery lists the default jurisdiction. A configured ID can explicitly select a supported jurisdiction.

The signed URL grants a single GET for up to five minutes and can expire earlier with the signing credential. Request it when the launcher is ready to start the download. Keep the URL out of logs and persisted outputs.
