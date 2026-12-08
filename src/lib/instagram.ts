import "server-only";
import { cacheLife } from "next/cache";

export interface InstagramPost {
  id: string;
  permalink: string;
  image: string;
  caption: string;
}

/**
 * Latest posts from the Instagram API with Instagram Login, when INSTAGRAM_ACCESS_TOKEN is set.
 * Returns null when not configured or on failure, so callers fall back to the curated grid.
 */
export async function getLatestInstagramPosts(limit = 6): Promise<InstagramPost[] | null> {
  "use cache";
  cacheLife("hours");

  const token = process.env.INSTAGRAM_ACCESS_TOKEN;
  if (!token) return null;

  try {
    const url = new URL("https://graph.instagram.com/me/media");
    url.searchParams.set("fields", "id,caption,media_type,media_url,thumbnail_url,permalink");
    url.searchParams.set("limit", String(limit));
    url.searchParams.set("access_token", token);
    const res = await fetch(url, { signal: AbortSignal.timeout(5000) });
    if (!res.ok) return null;
    const json = (await res.json()) as {
      data?: { id: string; caption?: string; media_type: string; media_url?: string; thumbnail_url?: string; permalink: string }[];
    };
    return (json.data ?? []).flatMap((p) => {
      const image = p.media_type === "VIDEO" ? p.thumbnail_url : p.media_url;
      return image ? [{ id: p.id, permalink: p.permalink, image, caption: p.caption?.slice(0, 120) ?? "" }] : [];
    });
  } catch {
    return null;
  }
}
