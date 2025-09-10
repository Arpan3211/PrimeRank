import express from "express";
import fetch from "node-fetch";
import dotenv from "dotenv";
import cors from "cors";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors()); // allow frontend (React) to call backend

const TRACKER_GG_BASE_URL =
  "https://api.tracker.gg/api/v2/valorant/standard/profile/riot";

app.get("/api/player/:username/:tag", async (req, res) => {
  const { username, tag } = req.params;
  const playerIdentifier = `${username}%23${tag}`;
  const apiUrl = `${TRACKER_GG_BASE_URL}/${playerIdentifier}`;

  try {
    const response = await fetch(apiUrl, {
      headers: {
        "Accept": "application/json",
        "TRN-Api-Key": process.env.TRACKER_GG_API_KEY, // ✅ use your API key
      },
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("Tracker.gg error:", errorText);
      return res.status(response.status).json({
        error: `Tracker.gg API error (${response.status}): ${response.statusText}`,
        details: errorText,
      });
    }

    const data = await response.json();
    console.log("Tracker.gg API success:", data.data?.platformInfo?.platformUserIdentifier || "no player found");
    res.json(data);
  } catch (err) {
    console.error("Backend fetch error:", err.message);
    res.status(500).json({ error: "Failed to fetch player stats" });
  }
});

app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
});
