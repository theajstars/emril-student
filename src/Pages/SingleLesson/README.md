# SingleLesson Component with VideoSDK Integration

A beautiful, modern video lesson interface built with React, Mantine UI, and VideoSDK.live for real-time video conferencing.

## Features

### 🎥 Video Conferencing

- **Theatre Mode**: Large teacher video display
- **Student Carousel**: Scrollable grid of student videos
- **Real-time Video/Audio**: Powered by VideoSDK.live
- **Screen Sharing**: Built-in screen sharing capabilities
- **Video Controls**: Mute, camera toggle, screen share, fullscreen

### 💬 Chat System

- **Real-time Messaging**: Live chat with all participants
- **Message Persistence**: Chat history maintained during session
- **Teacher/Student Indicators**: Visual distinction between roles
- **Timestamp Display**: Real-time message timestamps

### 👥 Participant Management

- **Live Participant List**: Real-time participant updates
- **Status Indicators**: Audio/video status for each participant
- **Role Badges**: Teacher/student role identification
- **Speaking Indicators**: Visual feedback for active speakers

### 🎨 Beautiful UI

- **Modern Design**: Clean, professional interface
- **Responsive Layout**: Works on desktop and tablet
- **Smooth Animations**: Framer Motion animations
- **Dark/Light Theme**: Theme-aware styling
- **Custom Styling**: SCSS modules for precise control

## VideoSDK Integration

### Prerequisites

1. **VideoSDK Account**: Sign up at [VideoSDK.live](https://app.videosdk.live/)
2. **API Key**: Get your API key from the VideoSDK dashboard
3. **Node.js Backend**: For token generation (required for production)

### Installation

1. **Install VideoSDK package**:

   ```bash
   npm install @videosdk.live/react-sdk
   ```

2. **Set up environment variables**:
   Create a `.env` file in your project root:

   ```env
   REACT_APP_VIDEOSDK_API_KEY=your_videosdk_api_key_here
   REACT_APP_VIDEOSDK_TOKEN_ENDPOINT=http://localhost:3001/api/videosdk/token
   ```

3. **Set up token generation server**:

   Create a new file `token-server.js`:

   ```javascript
   const express = require("express");
   const cors = require("cors");
   const fetch = require("node-fetch");

   const app = express();
   const PORT = 3001;

   app.use(cors());
   app.use(express.json());

   const VIDEOSDK_API_KEY = "YOUR_VIDEOSDK_API_KEY";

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

4. **Install server dependencies**:

   ```bash
   npm install express cors node-fetch
   ```

5. **Start the token server**:
   ```bash
   node token-server.js
   ```

### Configuration

The component uses the following configuration in `videosdk.config.ts`:

```typescript
export const VIDEO_SDK_CONFIG = {
  apiKey: process.env.REACT_APP_VIDEOSDK_API_KEY,
  defaultConfig: {
    meetingId: "lesson-123",
    micEnabled: true,
    webcamEnabled: true,
    name: "Student",
    debugMode: false,
  },
  tokenEndpoint: process.env.REACT_APP_VIDEOSDK_TOKEN_ENDPOINT,
};
```

### Usage

```tsx
import SingleLesson from "./Pages/SingleLesson";

function App() {
  return (
    <div>
      <SingleLesson />
    </div>
  );
}
```

## Component Structure

### Main Components

1. **SingleLesson**: Main wrapper with MeetingProvider
2. **SingleLessonContent**: Core lesson interface
3. **VideoParticipant**: Individual video participant display

### Key Features

- **MeetingProvider**: VideoSDK context provider
- **useMeeting**: Main meeting hook for connection management
- **useParticipant**: Individual participant data and streams
- **usePubSub**: Real-time messaging system

## Styling

The component uses SCSS modules for styling:

- `SingleLesson.module.scss`: Main component styles
- Responsive design with CSS Grid
- Custom animations and transitions
- Theme-aware color schemes

## Browser Permissions

The component requires the following browser permissions:

- **Camera Access**: For video streaming
- **Microphone Access**: For audio communication
- **Screen Sharing**: For screen share functionality

## Troubleshooting

### Common Issues

1. **"Failed to join meeting"**

   - Check your VideoSDK API key
   - Verify token generation is working
   - Check network connectivity

2. **Video not showing**

   - Allow camera permissions in browser
   - Check if camera is being used by another application
   - Verify VideoSDK configuration

3. **Audio not working**

   - Allow microphone permissions
   - Check system audio settings
   - Verify microphone is not muted

4. **Token generation errors**
   - Check your backend server is running
   - Verify API key in token server
   - Check network connectivity to VideoSDK API

### Development vs Production

**Development**:

- Use test tokens from VideoSDK dashboard
- Run token server locally
- Enable debug mode for troubleshooting

**Production**:

- Implement proper token generation on your backend
- Use environment variables for API keys
- Add authentication and rate limiting
- Deploy token server to production environment

## API Reference

### VideoSDK Hooks Used

- `useMeeting()`: Main meeting management
- `useParticipant(participantId)`: Individual participant data
- `usePubSub(topic)`: Real-time messaging

### Key Properties

- `participants`: Map of all meeting participants
- `localParticipant`: Current user's participant data
- `webcamStream`: Video stream for participant
- `micStream`: Audio stream for participant
- `webcamOn`: Camera status
- `micOn`: Microphone status

## Performance Considerations

- Video streams are automatically optimized by VideoSDK
- Chat messages are persisted during the session
- Participant list updates in real-time
- Efficient re-rendering with React hooks

## Security

- Always use proper token generation in production
- Never expose API keys in client-side code
- Implement authentication for your token server
- Use HTTPS in production

## Support

For VideoSDK-specific issues:

- [VideoSDK Documentation](https://docs.videosdk.live/)
- [VideoSDK Support](https://support.videosdk.live/)

For component-specific issues:

- Check the troubleshooting section above
- Review the configuration setup
- Verify all dependencies are installed
