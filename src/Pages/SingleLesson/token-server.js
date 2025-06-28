// Simple Node.js server for VideoSDK token generation
// Save this as token-server.js and run with: node token-server.js

const express = require("express");
const cors = require("cors");
const fetch = require("node-fetch");

const app = express();
const PORT = 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Your VideoSDK API key (get from dashboard)
const VIDEOSDK_API_KEY = "YOUR_VIDEOSDK_API_KEY";

// Token generation endpoint
app.get("/api/videosdk/token", async (req, res) => {
  try {
    const { meetingId } = req.query;

    if (!meetingId) {
      return res.status(400).json({ error: "Meeting ID is required" });
    }

    // Generate a unique participant ID
    const participantId = `participant-${Date.now()}-${Math.random()
      .toString(36)
      .substr(2, 9)}`;

    // Call VideoSDK's token generation API
    const response = await fetch("https://api.videosdk.live/v2/token", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: VIDEOSDK_API_KEY,
      },
      body: JSON.stringify({
        roomId: meetingId,
        participantId: participantId,
      }),
    });

    if (!response.ok) {
      throw new Error(`VideoSDK API error: ${response.status}`);
    }

    const data = await response.json();

    res.json({
      token: data.token,
      participantId: participantId,
    });
  } catch (error) {
    console.error("Token generation error:", error);
    res.status(500).json({
      error: "Failed to generate token",
      details: error.message,
    });
  }
});

// Health check endpoint
app.get("/health", (req, res) => {
  res.json({ status: "OK", message: "Token server is running" });
});

app.listen(PORT, () => {
  console.log(`Token server running on http://localhost:${PORT}`);
  console.log("Make sure to:");
  console.log("1. Replace YOUR_VIDEOSDK_API_KEY with your actual API key");
  console.log("2. Install dependencies: npm install express cors node-fetch");
  console.log(
    "3. Update your .env file with: REACT_APP_VIDEOSDK_TOKEN_ENDPOINT=http://localhost:3001/api/videosdk/token"
  );
});

/*
SETUP INSTRUCTIONS:

1. Install dependencies:
   npm install express cors node-fetch

2. Replace YOUR_VIDEOSDK_API_KEY with your actual VideoSDK API key

3. Run the server:
   node token-server.js

4. Update your React app's .env file:
   REACT_APP_VIDEOSDK_TOKEN_ENDPOINT=http://localhost:3001/api/videosdk/token

5. Test the token generation:
   curl http://localhost:3001/api/videosdk/token?meetingId=test-meeting

For production deployment:
- Deploy this server to your backend (Heroku, AWS, etc.)
- Update the endpoint URL in your React app
- Add proper authentication and rate limiting
- Use environment variables for the API key
*/
