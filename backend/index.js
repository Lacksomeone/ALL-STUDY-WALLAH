const express = require("express");
const cors = require("cors");
require("dotenv").config();

const { z } = require("zod");
const { db, admin } = require("./src/firebaseAdmin");
const nodemailer = require("nodemailer");
const { XMLParser } = require("fast-xml-parser");

const app = express();

app.use(
  cors({
    origin: process.env.CORS_ORIGIN ? process.env.CORS_ORIGIN.split(",") : true,
    credentials: true,
  })
);
app.use(express.json({ limit: "1mb" }));

app.get("/health", (_req, res) => {
  res.json({ ok: true, service: "all-study-wallah-backend" });
});

function getEmailTransport() {
  const user = process.env.GMAIL_USER;
  const pass = process.env.GMAIL_APP_PASSWORD;
  if (!user || !pass) return null;
  return nodemailer.createTransport({
    service: "gmail",
    auth: { user, pass },
  });
}

async function sendLeadEmailIfConfigured({ id, name, phone, message, source }) {
  const to = process.env.EMAIL_TO || "hakersuccess@gmail.com";
  const from = process.env.EMAIL_FROM || process.env.GMAIL_USER;
  const transport = getEmailTransport();
  if (!transport || !from) return;

  const subject = `ASW Callback Request — ${name} (${phone})`;
  const text =
    `New callback request\n\n` +
    `Lead ID: ${id}\n` +
    `Name: ${name}\n` +
    `Phone: ${phone}\n` +
    `Source: ${source || "website"}\n` +
    `Message: ${message || ""}\n` +
    `Time: ${new Date().toISOString()}\n`;

  await transport.sendMail({ to, from, subject, text });
}

async function requireFirebaseAuth(req, res, next) {
  try {
    const authHeader = req.headers.authorization || "";
    const match = authHeader.match(/^Bearer (.+)$/);
    if (!match) return res.status(401).json({ error: "Missing Bearer token" });

    const decoded = await admin.auth().verifyIdToken(match[1]);
    req.user = decoded;
    next();
  } catch (e) {
    return res.status(401).json({ error: "Invalid token" });
  }
}

app.post("/api/leads", async (req, res) => {
  const LeadSchema = z.object({
    name: z.string().min(2).max(80),
    phone: z.string().min(7).max(20),
    message: z.string().max(500).optional().default(""),
    source: z.string().max(120).optional().default("website"),
  });

  const parsed = LeadSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: "Invalid payload", details: parsed.error.flatten() });
  }

  const doc = {
    ...parsed.data,
    createdAt: admin.firestore.FieldValue.serverTimestamp(),
  };
  const ref = await db.collection("leads").add(doc);
  sendLeadEmailIfConfigured({ id: ref.id, ...parsed.data }).catch(() => {});
  res.status(201).json({ id: ref.id });
});

async function resolveChannelIdFromHandle(handle) {
  const safe = String(handle || "").replace(/^@/, "");
  if (!safe) return null;
  const urls = [
    `https://www.youtube.com/@${encodeURIComponent(safe)}`,
    `https://www.youtube.com/@${encodeURIComponent(safe)}/videos`,
  ];

  for (const url of urls) {
    const res = await fetch(url, {
      headers: {
        "user-agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/122.0 Safari/537.36",
        "accept-language": "en-US,en;q=0.9",
      },
    });
    if (!res.ok) continue;
    const html = await res.text();

    const patterns = [
      /\"channelId\"\s*:\s*\"(UC[^\"]+)\"/,
      /\"browseId\"\s*:\s*\"(UC[^\"]+)\"/,
      /\"externalId\"\s*:\s*\"(UC[^\"]+)\"/,
    ];

    for (const p of patterns) {
      const m = html.match(p);
      if (m) return m[1];
    }
  }

  return null;
}

app.get("/api/youtube/videos", async (req, res) => {
  try {
    const handle = String(req.query.handle || process.env.YOUTUBE_HANDLE || "aswcbseboard9th10th");
    const channelId =
      String(req.query.channelId || process.env.YOUTUBE_CHANNEL_ID || "") ||
      (await resolveChannelIdFromHandle(handle));

    if (!channelId) {
      return res.status(400).json({ error: "Could not resolve channel id" });
    }

    const feedRes = await fetch(`https://www.youtube.com/feeds/videos.xml?channel_id=${channelId}`);
    if (!feedRes.ok) return res.status(502).json({ error: "YouTube feed fetch failed" });

    const xml = await feedRes.text();
    const parser = new XMLParser({ ignoreAttributes: false, attributeNamePrefix: "@_" });
    const data = parser.parse(xml);

    const entries = data?.feed?.entry ? (Array.isArray(data.feed.entry) ? data.feed.entry : [data.feed.entry]) : [];
    const videos = entries.map((e) => {
      const link = Array.isArray(e.link) ? e.link.find((l) => l["@_rel"] === "alternate")?.["@_href"] : e.link?.["@_href"];
      const id = e["yt:videoId"] || e.id;
      const title = e.title;
      const published = e.published;
      const thumbnail = e["media:group"]?.["media:thumbnail"]?.["@_url"] || null;
      return { id, title, link, published, thumbnail };
    });

    res.json({ channelId, handle: `@${handle.replace(/^@/, "")}`, videos });
  } catch (e) {
    res.status(500).json({ error: "Failed to load videos" });
  }
});

app.get("/api/me", requireFirebaseAuth, async (req, res) => {
  res.json({ uid: req.user.uid, email: req.user.email || null, name: req.user.name || null });
});

const port = Number(process.env.PORT || 5001);
app.listen(port, () => {
  // eslint-disable-next-line no-console
  console.log(`Backend listening on http://localhost:${port}`);
});

