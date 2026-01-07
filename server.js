const express = require("express");
const cors = require("cors");
const axios = require("axios");
require("dotenv").config();

const app = express();
app.use(cors());

app.get("/", (req, res) => {
  res.send("YT API AKTIF");
});

app.get("/youtube", async (req, res) => {
  try {
    const q = req.query.q || "shopping online";

    const response = await axios.get(
      "https://www.googleapis.com/youtube/v3/search",
      {
        params: {
          part: "snippet",
          q,
          maxResults: 9,
          type: "video",
          key: process.env.YT_API_KEY
        }
      }
    );

    res.json(response.data.items);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: "YouTube API error" });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`SERVER YOUTUBE JALAN http://localhost:${PORT}`);
});
