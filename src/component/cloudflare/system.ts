import { Effect, Layer, pipe } from "effect";
import { objectStore } from "jive-abstract-connector-object-store";
import type { ConnectorSystem, DeviceCodeGrant, SystemResource } from "jive-abstract-connector";
import { signDownload, validObjectKey, type R2SigningCredential } from "./download";
import { CloudflareFailure, REFUSALS } from "./failure";
import { cloudflareHttpLayer, type CloudflareAddresses } from "./http/impl";
import type { CloudflareHttp, CloudflareToken } from "./http/interface";
import { getBucket, listBuckets, listObjects, r2Bucket, type R2Bucket } from "./r2";
import * as signIn from "./signIn";

type BucketSystem = SystemResource<typeof objectStore.resourceTypes.bucket, CloudflareToken>;
export type SigningCredentialFor = (input: {
  readonly bucket: R2Bucket;
  readonly token: CloudflareToken;
}) => Effect.fn.Return<R2SigningCredential, CloudflareFailure, CloudflareHttp>;

const readOnly = () => Effect.succeed({ status: "refused" as const, reason: "This connector provides read-only access to R2" });
const unavailable = (reason: string) => ({ status: "unavailable" as const, reason });

type CloudflareSystem = ConnectorSystem<readonly [typeof objectStore], CloudflareToken> & {
  startDevice(): Effect.Effect<Omit<DeviceCodeGrant, "verificationUrlComplete"> & { readonly verificationUrlComplete: string | null }, CloudflareFailure>;
};

export const cloudflareSystem = (addresses: () => CloudflareAddresses, signingCredentialFor: SigningCredentialFor): CloudflareSystem => {
  const run = <A>(step: () => Effect.fn.Return<A, CloudflareFailure, CloudflareHttp>) =>
    pipe(Effect.gen(step), Effect.provide(Layer.suspend(() => cloudflareHttpLayer(addresses()))));

  const bucket: BucketSystem = {
    create: readOnly,
    update: readOnly,
    remove: readOnly,
    get: ({ token, id, immutableIds }) => run(function* () {
      const bucket = r2Bucket(id, token);
      if (bucket === null || immutableIds !== null) return { status: "missing" };
      return yield* getBucket({ token, id, bucket });
    }),
    list: ({ token }) => run(() => listBuckets(token)),
    listObjects: ({ token, id, immutableIds, prefix, cursor }) => run(function* () {
      const bucket = r2Bucket(id, token);
      if (bucket === null || immutableIds !== null) return unavailable("The R2 bucket could not be identified from the grant");
      return yield* listObjects({ token, bucket, prefix, cursor });
    }),
    getObject: ({ token, id, immutableIds, key }) => run(function* () {
      const bucket = r2Bucket(id, token);
      if (bucket === null || immutableIds !== null) return unavailable("The R2 bucket could not be identified from the grant");
      if (!validObjectKey(key)) return unavailable("The object key cannot be used in a download URL");
      const credential = yield* signingCredentialFor({ bucket, token });
      return yield* signDownload({ bucket, key, credential });
    }),
  };

  return {
    system: "cloudflare",
    refusals: REFUSALS,
    startDevice: () => run(signIn.startDevice),
    exchange: (input) => run(() => signIn.exchange(input)),
    refresh: (input) => run(() => signIn.refresh(input)),
    end: ({ token }) => run(() => signIn.endToken(token)),
    secretsOf: signIn.secretsOf,
    tokenOf: signIn.tokenOf,
    issue: () => Effect.succeed(unavailable("This connector issues object download links through buckets.getObject")),
    resources: { bucket },
  };
};
