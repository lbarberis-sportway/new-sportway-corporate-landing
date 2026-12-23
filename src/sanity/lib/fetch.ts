import { client } from "./client";
import type { QueryParams } from "next-sanity";

// Fetch con tag per la revalidazione on-demand via webhook.
export async function sanityFetch<const Query extends string>({
  query,
  params = {},
  tags = [],
}: {
  query: Query;
  params?: QueryParams;
  tags?: string[];
}) {
  // In Next.js 16 `revalidate: false` = cache fino all'invalidazione del tag via webhook.
  return client.fetch(query, params, {
    next: { revalidate: tags.length ? false : 60, tags },
  });
}
