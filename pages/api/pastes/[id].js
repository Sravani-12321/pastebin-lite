import { redis } from "@/lib/redis";

export default async function handler(req, res) {
  const { id } = req.query;
  const key = `paste:${id}`;

  const paste = await redis.get(key);
  if (!paste) {
    return res.status(404).json({ error: "Not found" });
  }

  const now =
    process.env.TEST_MODE === "1" && req.headers["x-test-now-ms"]
      ? Number(req.headers["x-test-now-ms"])
      : Date.now();

  if (paste.expires_at && now > paste.expires_at) {
    await redis.del(key);
    return res.status(404).json({ error: "Expired" });
  }

  const isHtmlView = req.headers["x-html-view"] === "1";

  // Only count views for API requests (NOT HTML page)
  if (!isHtmlView) {
    if (paste.max_views && paste.views >= paste.max_views) {
      await redis.del(key);
      return res.status(404).json({ error: "View limit exceeded" });
    }

    paste.views += 1;
    await redis.set(key, paste);
  }

  res.status(200).json({
    content: paste.content,
    remaining_views: paste.max_views
      ? paste.max_views - paste.views
      : null,
    expires_at: paste.expires_at
      ? new Date(paste.expires_at).toISOString()
      : null,
  });
}
