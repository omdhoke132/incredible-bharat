import { MODEL, aiConfigured } from "./_guide-lib.js";

export default function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  res.status(200).json({
    success: true,
    service: "Incredible Bharat AI Guide",
    aiConfigured: aiConfigured(),
    model: MODEL
  });
}
