# Quick VideoSDK Setup Guide

Follow these steps to get VideoSDK working in your SingleLesson component:

## Step 1: Get VideoSDK API Key

1. Go to [VideoSDK.live](https://app.videosdk.live/)
2. Sign up for a free account
3. Go to your dashboard
4. Copy your API key

## Step 2: Install Dependencies

```bash
# Install VideoSDK React SDK
npm install @videosdk.live/react-sdk

# Install server dependencies (for token generation)
npm install express cors node-fetch
```

## Step 3: Set Up Environment Variables

Create a `.env` file in your project root:

```env
REACT_APP_VIDEOSDK_API_KEY=your_actual_api_key_here
REACT_APP_VIDEOSDK_TOKEN_ENDPOINT=http://localhost:3001/api/videosdk/token
```

## Step 4: Create Token Server

Create `token-server.js` in your project root:

```javascript
const express = require("express");
const cors = require("cors");
const fetch = require("node-fetch");

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

// Replace with your actual VideoSDK API key
const VIDEOSDK_API_KEY = "your_actual_api_key_here";

app.get("/api/videosdk/token", async (req, res) => {
  try {
    const { meetingId } = req.query;
    const participantId = `participant-${Date.now()}-${Math.random()
      .toString(36)
      .substr(2, 9)}`;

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

    const data = await response.json();
    res.json({ token: data.token, participantId });
  } catch (error) {
    res.status(500).json({ error: "Failed to generate token" });
  }
});

app.listen(PORT, () => {
  console.log(`Token server running on http://localhost:${PORT}`);
});
```

## Step 5: Start the Token Server

```bash
node token-server.js
```

You should see: "Token server running on http://localhost:3001"

## Step 6: Test the Setup

1. Start your React app: `npm start`
2. Navigate to your SingleLesson component
3. Allow camera and microphone permissions
4. You should see your video stream!

## Troubleshooting

### If you see "Failed to join meeting":

- Check that your API key is correct
- Make sure the token server is running
- Verify the environment variables are set

### If video doesn't show:

- Allow camera permissions in your browser
- Check if another app is using your camera
- Try refreshing the page

### If audio doesn't work:

- Allow microphone permissions
- Check your system audio settings
- Make sure your microphone isn't muted

## For Production

1. Deploy the token server to your backend (Heroku, AWS, etc.)
2. Update the `REACT_APP_VIDEOSDK_TOKEN_ENDPOINT` to your production URL
3. Add authentication to your token server
4. Use environment variables for the API key

## Quick Test

To test if everything is working:

```bash
# Test token generation
curl "http://localhost:3001/api/videosdk/token?meetingId=test-meeting"
```

You should get a response like:

```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "participantId": "participant-1234567890-abc123"
}
```

## Next Steps

Once the basic setup is working:

1. Customize the meeting ID in the component
2. Add user authentication
3. Implement proper error handling
4. Add screen sharing functionality
5. Customize the UI styling

That's it! Your VideoSDK integration should now be working perfectly with the beautiful UI we created.
