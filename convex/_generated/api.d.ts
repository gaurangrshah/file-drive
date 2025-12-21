/* eslint-disable */
/**
 * Generated `api` utility.
 *
 * THIS CODE IS AUTOMATICALLY GENERATED.
 *
 * To regenerate, run `npx convex dev`.
 * @module
 */

import type * as clerk from "../clerk.js";
import type * as crons from "../crons.js";
import type * as http from "../http.js";
import type * as mutations_favorites from "../mutations/favorites.js";
import type * as mutations_files from "../mutations/files.js";
import type * as mutations_users from "../mutations/users.js";
import type * as queries_favorites from "../queries/favorites.js";
import type * as queries_files from "../queries/files.js";
import type * as queries_users from "../queries/users.js";
import type * as utils from "../utils.js";

import type {
  ApiFromModules,
  FilterApi,
  FunctionReference,
} from "convex/server";

declare const fullApi: ApiFromModules<{
  clerk: typeof clerk;
  crons: typeof crons;
  http: typeof http;
  "mutations/favorites": typeof mutations_favorites;
  "mutations/files": typeof mutations_files;
  "mutations/users": typeof mutations_users;
  "queries/favorites": typeof queries_favorites;
  "queries/files": typeof queries_files;
  "queries/users": typeof queries_users;
  utils: typeof utils;
}>;

/**
 * A utility for referencing Convex functions in your app's public API.
 *
 * Usage:
 * ```js
 * const myFunctionReference = api.myModule.myFunction;
 * ```
 */
export declare const api: FilterApi<
  typeof fullApi,
  FunctionReference<any, "public">
>;

/**
 * A utility for referencing Convex functions in your app's internal API.
 *
 * Usage:
 * ```js
 * const myFunctionReference = internal.myModule.myFunction;
 * ```
 */
export declare const internal: FilterApi<
  typeof fullApi,
  FunctionReference<any, "internal">
>;

export declare const components: {};
