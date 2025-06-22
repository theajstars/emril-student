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
