import { redis } from "@/lib/redis";

export default async function handler(req, res) {
  const { id } = req.query;
  const key = `paste:${id}`;

  const paste = await redis.get(key);
  if (!paste) return res.status(404).json({ error: "Not found" });

  if (paste.expires_at && Date.now() > paste.expires_at) {
    await redis.del(key);
    return res.status(404).json({ error: "Expired" });
  }

  if (paste.max_views && paste.views >= paste.max_views) {
    await redis.del(key);
    return res.status(404).json({ error: "Views exceeded" });
  }

  paste.views++;
  await redis.set(key, paste);

  res.json({
    content: paste.content,
    remaining_views: paste.max_views
      ? paste.max_views - paste.views
      : null,
    expires_at: paste.expires_at
      ? new Date(paste.expires_at).toISOString()
      : null,
  });
}
