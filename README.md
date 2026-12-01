# 🎵 Spotify Wrapped
Want to go beyond basic Spotify Wrapped? Unlock rich insights and detailed analytics about your musical journey, discovering patterns you never knew existed.

![Spotify Wrapped Deep Dive](https://ik.imagekit.io/manuelalferez/portfolio/projects/SCR-20241217-kbki_u7ECEm_Lf.png?updatedAt=1734429919939)

## ✨ Features

- 📊 **Timeline View**: Visualize your listening history and discover music trends
- 🎧 **Listening Insights**: Understand your shuffle, skip rates and offline listening patterns
- 🌟 **Artist Analytics**: Deep dive into your favorite artists and listening time
- ⏰ **Activity Patterns**: See when you listen to music most with hourly breakdowns
- 📱 **Platform Usage**: Track which devices you use for streaming
- 🎪 **Extra Features**: Podcast analytics, geographic patterns, and more

## 🚀 Quick Start

1. Request your Spotify data from account settings
2. Upload the JSON files when received
3. Start exploring your musical journey!

## 💻 Development

### 1. Clone the repository
```bash
git clone https://github.com/manuelalferez/spotify-wrapped.git
```

### 2. Navigate to the project directory
```bash
cd spotify-wrapped
```

### 3. Install dependencies
```bash
npm install
```

### 4. Start the development server
```bash
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000) in your browser to see the application.

## ☁️ Deployment

The app runs fully in the browser, so it is built as a static export (`out/`) and served by Cloudflare Workers static assets at [spotify-wrapped.manuelalferez.com](https://spotify-wrapped.manuelalferez.com). No environment variables or secrets are needed.

Every push to `main` deploys automatically (`.github/workflows/deploy.yml`, using the `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` repository secrets). To deploy by hand:

```bash
CLOUDFLARE_ACCOUNT_ID=ac40328696a5541f4af4d29417fe6542 npm run deploy
```

## 📝 License

This project is licensed under the Non-Commercial License - see the [LICENSE](LICENSE) file for details.

Copyright © 2024 - All rights reserved
