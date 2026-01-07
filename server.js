import express from "express";
import fetch from "node-fetch";
import cors from "cors";

const app = express();
app.use(cors());

const API_KEY = process.env.YT_API_KEY; // WAJIB dari ENV
const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
  res.send("NHY Tube Backend ON");
});

app.get("/youtube", async (req, res) => {
  try {
    const q = req.query.q || "trending";

    const url = `https://www.googleapis.com/youtube/v3/search?part=snippet&type=video&maxResults=12&q=${encodeURIComponent(
      q
    )}&key=${API_KEY}`;

    const r = await fetch(url);
    const data = await r.json();

    if (data.error) {
      return res.status(500).json(data.error);
    }

    res.json(data.items);
  } catch (err) {
    res.status(500).json({ error: "Backend error" });
  }
});

app.listen(PORT, () => {
  console.log("Server running on port", PORT);
});
