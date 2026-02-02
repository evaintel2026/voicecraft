# VoiceCraft Studio

Professional voice talent platform with AI-powered features for audio watermarking, voice cloning approval management, and intelligent voice direction.

![VoiceCraft](https://img.shields.io/badge/React-18-blue) ![Vite](https://img.shields.io/badge/Vite-5-purple) ![TailwindCSS](https://img.shields.io/badge/Tailwind-3-cyan)

## Features

### 🎤 Voice Talent Marketplace
- Browse professional voice artists
- Filter by language, gender, style
- Listen to demo reels
- Add talents to castings

### 🔒 Audio Watermarking & Traceability
- Embed inaudible watermarks in audio files
- Track usage across TV, Radio, Streaming, and Social media
- Real-time detection monitoring
- Global coverage with regional breakdown
- Export detailed traceability reports

### ✅ Voice Clone Approval System
- Clients can create AI-cloned voice content
- Voice talents review and approve/reject usage
- Listen to AI-generated previews before approval
- Full control over voice usage rights
- Compensation transparency

### 🎬 Voice Director Interface
- Natural language voice direction
- Speak or type directions (no prompting required)
- AI translates directions into TTS parameters
- Multiple takes with rating system
- Quick direction presets
- Session management and export

## Tech Stack

- **Frontend:** React 18 + Vite
- **Styling:** Tailwind CSS
- **Icons:** Lucide React
- **State:** React Hooks

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
```

## Project Structure

```
src/
├── components/
│   └── Sidebar.jsx
├── pages/
│   ├── Dashboard.jsx
│   ├── VoiceTalents.jsx
│   ├── Watermarking.jsx
│   ├── CloneApprovals.jsx
│   └── VoiceDirector.jsx
├── data/
│   └── mockData.js
├── App.jsx
├── main.jsx
└── index.css
```

## Screenshots

### Dashboard
Overview with stats, recent watermark detections, and media distribution.

### Voice Talents
Browse and filter professional voice artists with demo playback.

### Watermarking
Visual demo of watermark technology with traceability timeline.

### Clone Approvals
Talent view for reviewing and approving AI voice usage requests.

### Voice Director
Conversational interface for directing AI voice generation naturally.

## Design

- Dark theme optimized for audiovisual industry
- Purple/Pink accent colors
- Glass morphism cards
- Smooth animations
- Responsive layout

## Mock Data

All data is mocked in `src/data/mockData.js` for frontend demonstration. No backend required.

## License

MIT
