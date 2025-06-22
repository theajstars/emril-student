# SingleLesson Component with VideoSDK.live Integration

A beautiful and feature-rich lesson interface with real-time video conferencing capabilities using VideoSDK.live.

## Features

- 🎥 **Real-time Video Conferencing** - Powered by VideoSDK.live
- 💬 **Live Chat** - Real-time messaging between participants
- 📚 **Lesson Materials** - Access to course materials and downloads
- 👥 **Participant Management** - View and manage lesson participants
- 🎨 **Beautiful UI** - Modern, responsive design with dark/light theme support
- 📱 **Mobile Responsive** - Optimized for all device sizes
- 🎯 **Interactive Controls** - Microphone, camera, screen sharing, and hand raising

## Setup Instructions

### 1. VideoSDK.live Account Setup

1. Sign up for a free account at [VideoSDK.live](https://videosdk.live/)
2. Get your API key from the dashboard
3. Set up token generation on your backend

### 2. Environment Variables

Create a `.env` file in your project root:

```env
REACT_APP_VIDEOSDK_API_KEY=your_videosdk_api_key_here
REACT_APP_VIDEOSDK_TOKEN_ENDPOINT=/api/videosdk/token
```

### 3. Backend Token Generation

You'll need to implement a token generation endpoint on your backend. Here's an example using Node.js:

```javascript
// Example backend endpoint for token generation
app.get("/api/videosdk/token", async (req, res) => {
  const { meetingId } = req.query;

  try {
    const response = await fetch("https://api.videosdk.live/v2/token", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: process.env.VIDEOSDK_API_KEY,
      },
      body: JSON.stringify({
        roomId: meetingId,
        participantId: `participant_${Date.now()}`,
      }),
    });

    const data = await response.json();
    res.json({ token: data.token });
  } catch (error) {
    res.status(500).json({ error: "Failed to generate token" });
  }
});
```

### 4. Component Usage

```tsx
import SingleLesson from "./Pages/SingleLesson";

// In your router
<Route path="/d/lesson/:lessonID" element={<SingleLesson />} />;
```

## Component Structure

### Main Components

- **SingleLesson** - Main container component
- **ParticipantView** - Individual video participant display
- **ChatMessage** - Chat message component
- **VideoControls** - Video control buttons

### Features Breakdown

#### Video Conferencing

- Real-time video and audio streaming
- Participant management
- Screen sharing capabilities
- Video quality optimization

#### Chat System

- Real-time messaging
- Message history
- Participant avatars
- Timestamp display

#### Lesson Materials

- Course agenda display
- Downloadable materials
- Instructor information
- Progress tracking

#### Participant Management

- Online/offline status
- Role-based permissions
- Participant list
- Status indicators

## Customization

### Styling

The component uses CSS modules and CSS variables for easy customization:

```scss
// Customize colors in variables.scss
:root {
  --purple-primary: #6b22ab;
  --blue-primary: #1971c2;
  --green-primary: #0b9851;
}
```

### Configuration

Modify the VideoSDK configuration in `videosdk.config.ts`:

```typescript
export const VIDEO_SDK_CONFIG = {
  apiKey: process.env.REACT_APP_VIDEOSDK_API_KEY,
  defaultConfig: {
    meetingId: "default-meeting",
    micEnabled: true,
    webcamEnabled: true,
    name: "Student",
    debugMode: false,
  },
  // ... other config options
};
```

## API Integration

### Lesson Data Structure

```typescript
interface LessonData {
  id: string;
  title: string;
  description: string;
  duration: string;
  instructor: {
    name: string;
    avatar: string;
    title: string;
  };
  materials: Array<{
    id: number;
    name: string;
    type: string;
    url: string;
  }>;
  agenda: string[];
  participants: Array<{
    id: number;
    name: string;
    avatar: string;
    status: string;
  }>;
}
```

### Chat Message Structure

```typescript
interface ChatMessage {
  id: number;
  name: string;
  avatar?: string;
  text: string;
  timestamp: number;
  type: "text" | "system" | "file";
}
```

## Browser Compatibility

- Chrome 80+
- Firefox 75+
- Safari 13+
- Edge 80+

## Performance Optimization

- Lazy loading of video streams
- Optimized re-renders using React.memo
- Efficient state management
- CSS animations using transform instead of layout properties

## Troubleshooting

### Common Issues

1. **Video not loading**: Check browser permissions and VideoSDK token
2. **Audio issues**: Verify microphone permissions
3. **Connection problems**: Check network connectivity and VideoSDK configuration

### Debug Mode

Enable debug mode in the VideoSDK configuration for detailed logging:

```typescript
debugMode: true;
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This component is part of the Emril Student platform and follows the same licensing terms.
