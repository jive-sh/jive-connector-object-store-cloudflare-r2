/* eslint-disable */
/**
 * Generated `api` utility.
 *
 * THIS CODE IS AUTOMATICALLY GENERATED.
 *
 * To regenerate, run `npx convex dev`.
 * @module
 */

import type * as buckets from "../buckets.js";
import type * as cloudflare_answers from "../cloudflare/answers.js";
import type * as cloudflare_download from "../cloudflare/download.js";
import type * as cloudflare_failure from "../cloudflare/failure.js";
import type * as cloudflare_http_impl from "../cloudflare/http/impl.js";
import type * as cloudflare_http_interface from "../cloudflare/http/interface.js";
import type * as cloudflare_r2 from "../cloudflare/r2.js";
import type * as cloudflare_signIn from "../cloudflare/signIn.js";
import type * as cloudflare_system from "../cloudflare/system.js";
import type * as connection from "../connection.js";
import type * as connector from "../connector.js";
import type * as deviceSignIn from "../deviceSignIn.js";

import type {
  ApiFromModules,
  FilterApi,
  FunctionReference,
} from "convex/server";
import { anyApi, componentsGeneric } from "convex/server";

const fullApi: ApiFromModules<{
  buckets: typeof buckets;
  "cloudflare/answers": typeof cloudflare_answers;
  "cloudflare/download": typeof cloudflare_download;
  "cloudflare/failure": typeof cloudflare_failure;
  "cloudflare/http/impl": typeof cloudflare_http_impl;
  "cloudflare/http/interface": typeof cloudflare_http_interface;
  "cloudflare/r2": typeof cloudflare_r2;
  "cloudflare/signIn": typeof cloudflare_signIn;
  "cloudflare/system": typeof cloudflare_system;
  connection: typeof connection;
  connector: typeof connector;
  deviceSignIn: typeof deviceSignIn;
}> = anyApi as any;

/**
 * A utility for referencing Convex functions in your app's public API.
 *
 * Usage:
 * ```js
 * const myFunctionReference = api.myModule.myFunction;
 * ```
 */
export const api: FilterApi<
  typeof fullApi,
  FunctionReference<any, "public">
> = anyApi as any;

/**
 * A utility for referencing Convex functions in your app's internal API.
 *
 * Usage:
 * ```js
 * const myFunctionReference = internal.myModule.myFunction;
 * ```
 */
export const internal: FilterApi<
  typeof fullApi,
  FunctionReference<any, "internal">
> = anyApi as any;

export const components = componentsGeneric() as unknown as {};
