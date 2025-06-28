// VideoSDK Configuration
export const VIDEO_SDK_CONFIG = {
  // Replace with your actual VideoSDK API key
  apiKey: process.env.REACT_APP_VIDEOSDK_API_KEY || "YOUR_VIDEOSDK_API_KEY",

  // Default meeting configuration
  defaultConfig: {
    meetingId: "default-meeting",
    micEnabled: true,
    webcamEnabled: true,
    name: "Student",
    debugMode: false,
  },

  // Token generation endpoint (you'll need to implement this on your backend)
  tokenEndpoint:
    process.env.REACT_APP_VIDEOSDK_TOKEN_ENDPOINT || "/api/videosdk/token",

  // UI Configuration
  ui: {
    theme: "light", // or "dark"
    primaryColor: "#6b22ab",
    secondaryColor: "#1971c2",
  },
};

// Helper function to generate meeting token
export const generateToken = async (meetingId: string): Promise<string> => {
  try {
    // In a real application, you would call your backend to generate a token
    // For now, we'll return a placeholder
    const response = await fetch(
      `${VIDEO_SDK_CONFIG.tokenEndpoint}?meetingId=${meetingId}`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    if (!response.ok) {
      throw new Error("Failed to generate token");
    }

    const data = await response.json();
    return data.token;
  } catch (error) {
    console.error("Error generating token:", error);
    // Return a placeholder token for development
    // In production, you should implement proper token generation
    return "YOUR_VIDEOSDK_TOKEN";
  }
};

// Meeting room types
export interface MeetingConfig {
  meetingId: string;
  micEnabled: boolean;
  webcamEnabled: boolean;
  name: string;
  debugMode: boolean;
}

// Participant types
export interface Participant {
  id: string;
  name: string;
  avatar?: string;
  role: "host" | "participant";
  status: "online" | "away" | "offline";
}

// Chat message types
export interface ChatMessage {
  id: number;
  name: string;
  avatar?: string;
  text: string;
  timestamp: number;
  type: "text" | "system" | "file";
}

/*
SETUP INSTRUCTIONS:

1. Install VideoSDK:
   npm install @videosdk.live/react-sdk

2. Get your API key from VideoSDK dashboard:
   - Go to https://app.videosdk.live/
   - Sign up and get your API key
   - Add it to your .env file:
     REACT_APP_VIDEOSDK_API_KEY=your_api_key_here

3. Set up token generation (REQUIRED for production):
   - Create a backend endpoint that generates tokens
   - The endpoint should call VideoSDK's token generation API
   - Example Node.js endpoint:
   
   app.get('/api/videosdk/token', async (req, res) => {
     const { meetingId } = req.query;
     const response = await fetch('https://api.videosdk.live/v2/token', {
       method: 'POST',
       headers: {
         'Content-Type': 'application/json',
       },
       body: JSON.stringify({
         roomId: meetingId,
         participantId: `participant-${Date.now()}`,
       }),
     });
     const data = await response.json();
     res.json({ token: data.token });
   });

4. Update your .env file:
   REACT_APP_VIDEOSDK_API_KEY=your_api_key_here
   REACT_APP_VIDEOSDK_TOKEN_ENDPOINT=http://localhost:3001/api/videosdk/token

5. For development/testing, you can use VideoSDK's test tokens:
   - Go to VideoSDK dashboard
   - Generate a test token
   - Use it temporarily in the generateToken function

6. Enable permissions in your browser:
   - Camera and microphone access
   - Screen sharing (if needed)

7. Test the integration:
   - Open the lesson page
   - Allow camera/microphone permissions
   - You should see your video stream
   - Other participants can join using the same meeting ID

TROUBLESHOOTING:
- If you see "Failed to join meeting", check your API key and token
- If video doesn't show, check browser permissions
- If audio doesn't work, check microphone permissions
- For production, always use proper token generation from your backend
*/
