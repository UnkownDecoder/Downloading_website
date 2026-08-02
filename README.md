# 🚀 ZenX

<p align="center">
  <img src="./frontend/public/logo.png" alt="ZenX Logo" width="150"/>
</p>

<h3 align="center">
The Ultimate All-in-One Social Media Downloader
</h3>

<p align="center">
Download videos, photos, reels, shorts, audio, thumbnails, and more from multiple social media platforms using just a URL.
</p>

<p align="center">
  <img src="https://img.shields.io/github/license/your-username/ZenX?style=for-the-badge" />
  <img src="https://img.shields.io/github/stars/your-username/ZenX?style=for-the-badge" />
  <img src="https://img.shields.io/github/forks/your-username/ZenX?style=for-the-badge" />
  <img src="https://img.shields.io/github/issues/your-username/ZenX?style=for-the-badge" />
  <img src="https://img.shields.io/badge/Version-1.0-blue?style=for-the-badge" />
</p>

---

## 📖 About

**ZenX** is a modern, powerful, and high-performance media downloader that allows users to download publicly accessible content from multiple social media platforms with a single URL.

Whether it's YouTube videos, Instagram Reels, Facebook videos, Pinterest images, Reddit posts, or content from many other supported websites, ZenX provides a fast, clean, and reliable downloading experience.

Built with **React**, **Node.js**, **Express**, **Tailwind CSS**, and **yt-dlp**, ZenX focuses on speed, simplicity, and excellent user experience.

---

# ✨ Features

### 🎥 Video Downloads
- Download videos in multiple qualities
- Support for HD, Full HD, 2K & 4K (when available)
- MP4 output
- High-speed downloading

### 🎵 Audio Downloads
- Extract audio from supported videos
- High quality audio
- Fast conversion

### 🖼 Images
- Download images
- Download galleries
- Preserve original quality

### 📱 Social Media Support
- YouTube
- Instagram
- Facebook
- X (Twitter)
- Pinterest
- Reddit
- TikTok
- Vimeo
- Dailymotion
- SoundCloud
- Many more...

### ⚡ Performance
- Fast backend processing
- Optimized downloads
- Clean API architecture
- Minimal loading time

### 🎨 UI
- Modern design
- Fully responsive
- Dark theme
- Premium user experience

---

# 🚀 Tech Stack

## Frontend

- React.js
- Tailwind CSS
- Axios
- React Icons

## Backend

- Node.js
- Express.js
- yt-dlp
- FFmpeg
- REST API

---

# 📂 Project Structure

```
ZenX/
│
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── backend/
│   ├── controllers/
│   ├── routes/
│   ├── services/
│   ├── utils/
│   ├── downloads/
│   ├── server.js
│   └── package.json
│
└── README.md
```

---

# 🌍 Supported Platforms

| Platform | Videos | Images | Audio |
|----------|:------:|:------:|:-----:|
| YouTube | ✅ | Thumbnail | ✅ |
| Instagram | ✅ | ✅ | ✅ |
| Facebook | ✅ | ❌ | ✅ |
| X (Twitter) | ✅ | ✅ | ✅ |
| Pinterest | ✅ | ✅ | ❌ |
| Reddit | ✅ | ✅ | ✅ |
| TikTok | ✅ | ❌ | ✅ |

---

# 📦 Installation

## Clone Repository

```bash
git clone https://github.com/your-username/ZenX.git
```

```
cd ZenX
```

---

## Install Frontend

```bash
cd frontend
npm install
```

Run

```bash
npm run dev
```

---

## Install Backend

```bash
cd backend
npm install
```

Run

```bash
npm run dev
```

---

# ⚙ Environment Variables

Create a `.env` file inside the backend folder.

```env
PORT=5000

CLIENT_URL=http://localhost:5173

NODE_ENV=development
```

---

# 📡 API Endpoints

### Health Check

```
GET /api/health
```

---

### Fetch Media Information

```
POST /api/info
```

Body

```json
{
    "url":"https://youtube.com/watch?v=example"
}
```

---

### Download Media

```
POST /api/download
```

Body

```json
{
   "url":"https://youtube.com/watch?v=example",
   "formatId":"137"
}
```

---

# 🎯 Upcoming Features

- Playlist Download
- Bulk Downloads
- Download History
- User Accounts
- Download Queue
- Thumbnail Download
- Subtitle Download
- Cookies Support
- Download Progress
- Video Trimming
- QR Code Sharing
- Browser Extension
- Mobile App
- Docker Support

---

# 📸 Screenshots

```
Coming Soon...
```

---

# 🤝 Contributing

Contributions are always welcome!

1. Fork the project
2. Create your feature branch

```
git checkout -b feature/NewFeature
```

3. Commit changes

```
git commit -m "Added New Feature"
```

4. Push

```
git push origin feature/NewFeature
```

5. Open a Pull Request

---

# 📜 License

This project is licensed under the **MIT License**.

---

# ⚠ Disclaimer

ZenX is intended for downloading **publicly accessible content** only.

Users are solely responsible for ensuring that they have the necessary rights or permissions to download and use any content. Please respect the Terms of Service and copyright laws applicable to each platform.

The developers of ZenX are not responsible for any misuse of this software.

---

# ❤️ Support

If you found this project helpful,

⭐ Star this repository

🍴 Fork it

🐞 Report bugs

💡 Suggest new features

---

# 👨‍💻 Author

**Vishal Pal**

Made with ❤️ using React, Node.js, Tailwind CSS & yt-dlp.

---

<p align="center">

### 🚀 Download Smarter. Faster. Better.

**ZenX — One Link. Every Platform.**

</p>
