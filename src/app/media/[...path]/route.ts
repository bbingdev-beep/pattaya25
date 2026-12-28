import { STORAGE_PUBLIC_URL } from "@/lib/media";

// Supabase Storage answers with "X-Robots-Tag: none", which keeps every photo
// out of image search. Serving the same files from our domain drops it.
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ path: string[] }> }
) {
  const { path } = await params;
  if (path.some((part) => part === "." || part === "..")) {
    return new Response("Not found", { status: 404 });
  }

  const upstream = await fetch(
    `${STORAGE_PUBLIC_URL}/${path.map(encodeURIComponent).join("/")}`,
    { cache: "no-store" }
  );
  const type = upstream.headers.get("content-type") ?? "";
  if (!upstream.ok || !/^(image|video)\//.test(type)) {
    return new Response("Not found", { status: 404 });
  }

  return new Response(upstream.body, {
    headers: {
      "Content-Type": type,
      "Cache-Control":
        "public, max-age=86400, s-maxage=604800, stale-while-revalidate=86400",
      "X-Content-Type-Options": "nosniff",
      // An SVG opened directly must not run scripts on our origin.
      "Content-Security-Policy": "default-src 'none'; sandbox",
    },
  });
}
