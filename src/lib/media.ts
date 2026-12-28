import { SITE_URL } from "./seo";

export const STORAGE_PUBLIC_URL = `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/media`;

/**
 * Address of a stored photo on our own domain, for share cards and structured
 * data. Photos on the page itself already go through next/image.
 */
export function siteMediaUrl(url: string) {
  return url.replace(STORAGE_PUBLIC_URL, `${SITE_URL}/media`);
}
