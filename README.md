# Terry's Roadside Tire Service

A modern, responsive single-page React application for Terry's Roadside Tire Service. Features a professional dark theme with yellow accents matching the company's branding.

## 🚀 Features

- **Responsive Design** - Works seamlessly on mobile, tablet, and desktop
- **Modern UI** - Dark theme with professional styling and smooth animations
- **Contact Integration** - Clickable phone and email links for easy customer contact
- **Service Showcase** - Clear display of all available services
- **24/7 Availability** - Highlights emergency roadside service availability

## 🛠️ Local Development Setup

### Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (v14 or higher) - [Download here](https://nodejs.org/)
- **npm** (comes with Node.js) or **yarn**
- **Git** - [Download here](https://git-scm.com/)

### Installation Steps

1. **Clone the repository**
   ```bash
   git clone https://github.com/dthomason/terrystires.git
   cd terrystires
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```
   or if you prefer yarn:
   ```bash
   yarn install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```
   or with yarn:
   ```bash
   yarn start
   ```

4. **Open in browser**
   
   The app will automatically open in your default browser at:
   ```
   http://localhost:3000
   ```

   If it doesn't open automatically, simply navigate to the URL above.

### 📦 Available Scripts

In the project directory, you can run:

#### `npm start`
Runs the app in development mode.
- Open [http://localhost:3000](http://localhost:3000) to view it in the browser
- The page will reload if you make edits
- You will also see any lint errors in the console

#### `npm test`
Launches the test runner in interactive watch mode.

#### `npm run build`
Builds the app for production to the `build` folder.
- Correctly bundles React in production mode
- Optimizes the build for best performance
- The build is minified and filenames include hashes

#### `npm run eject`
**Note: this is a one-way operation. Once you `eject`, you can't go back!**

If you need full control over the configuration files and build dependencies.

## 🎨 Project Structure

```
terrystires/
├── public/
│   ├── index.html          # HTML template
│   └── favicon.ico         # Website icon
├── src/
│   ├── App.js              # Main application component
│   ├── App.css             # Application styles
│   └── index.js            # Entry point
├── package.json            # Project dependencies
└── README.md              # This file
```

## 💼 Business Information

- **Phone:** [209-484-4154](tel:209-484-4154)
- **Email:** [terryfleming150@gmail.com](mailto:terryfleming150@gmail.com)

### Services Offered
- Fleet Management
- New and Used Tire Repair and Replacement
- Farm and AG Equipment Specialists
- Emergency Roadside Service
- Available 24/7

## 🐛 Troubleshooting

### Port 3000 is already in use
If you get an error that port 3000 is already in use:
```bash
# Kill the process using port 3000
lsof -ti:3000 | xargs kill -9

# Or run on a different port
PORT=3001 npm start
```

### Blank white page
If you see a blank white page:
1. Hard refresh the browser (Cmd+Shift+R on Mac, Ctrl+Shift+R on Windows/Linux)
2. Check browser console for errors (F12 or Cmd+Option+I)
3. Make sure all dependencies are installed: `npm install`
4. Clear npm cache: `npm cache clean --force`

### Node version issues
If you encounter issues with Node.js version:
```bash
# Check your Node version
node --version

# If needed, use nvm to switch versions
nvm install 18
nvm use 18
```

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 🤝 Contributing

1. Create a feature branch (`git checkout -b feature/AmazingFeature`)
2. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
3. Push to the branch (`git push origin feature/AmazingFeature`)
4. Open a Pull Request

## 📄 License

This project is proprietary software for Terry's Roadside Tire Service.

---

**Built with ❤️ using React**