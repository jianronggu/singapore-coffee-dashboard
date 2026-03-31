# ☕ Singapore Coffee Market Dashboard

A real-time interactive dashboard displaying market share data for Singapore's top coffee chains with live stock prices, news feed, and comprehensive market analysis.

![Dashboard Preview](https://img.shields.io/badge/Status-Live-brightgreen)
![Node.js](https://img.shields.io/badge/Node.js-v18+-green)
![License](https://img.shields.io/badge/License-MIT-blue)

## 🎯 Features

- **Real-Time Market Data**: Live market share visualization with automatic updates every 2 seconds
- **Interactive Dashboard**: Beautiful doughnut chart showing market distribution of 7 major coffee chains
- **Live Stock Prices**: Real-time stock data from Alpha Vantage API
- **News Feed**: Latest Singapore coffee industry news
- **Market Analysis Report**: Comprehensive market research with detailed chain profiles
- **Beautiful UI**: Lighter orange sunset color scheme with dispersed background logos
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile

## 📊 Market Coverage

Tracks the top 7 coffee chains in Singapore:
- ☕ **Starbucks** (29% market share)
- ☕ **The Coffee Bean & Tea Leaf** (20%)
- ☕ **Costa Coffee** (16%)
- ☕ **Ya Kun Kaya Toast** (13%)
- ☕ **Toast Box** (10%)
- ☕ **Luckin Coffee** (6%)
- ☕ **Others** (6%)

## 🚀 Getting Started

### Prerequisites
- Node.js (v18+)
- npm (v8+)
- Modern web browser

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/singapore-coffee-dashboard.git
cd singapore-coffee-dashboard
```

2. **Install backend dependencies**
```bash
cd backend
npm install
```

3. **Start the server**
```bash
npm start
```

The server will run on `http://localhost:8080`

4. **Open in browser**
```
http://localhost:8080
```

## 📋 Project Structure

```
singapore-coffee-dashboard/
├── index.html                    # Main dashboard
├── script.js                     # Frontend logic
├── style.css                     # Orange theme styling
├── QUICK_START.md               # Quick reference guide
├── RESEARCH_SUMMARY.md          # Market analysis summary
├── COFFEE_MARKET_DATA_2026.md   # Detailed market research
├── MARKET_ANALYSIS_REPORT.html  # Interactive report
├── README.md                    # This file
├── logos/                       # Coffee chain logos
│   ├── starbucks.png
│   ├── coffeebean&tealeaf.png
│   ├── costacoffee.png
│   ├── yakun.png
│   ├── toastbox.png
│   └── luckin.png
└── backend/
    ├── server.js               # Express API server
    ├── package.json            # Dependencies
    └── node_modules/           # Installed packages
```

## 🎨 Design Features

- **Color Scheme**: Lighter orange sunset theme
  - Background: #FFB366 → #FFC680
  - Headers: #FF9966 → #FFB366
  - Accents: #FFB366

- **Background Elements**: 6 coffee chain logos dispersed as watermarks
  - 8% opacity for subtle effect
  - Rotated at different angles
  - Fixed position while scrolling

- **Chart**: Real-time doughnut chart
  - Market share visualization
  - Auto-updating every 2 seconds
  - Responsive sizing

## 📱 API Endpoints

### Main API
- **URL**: `http://localhost:8080/market-share`
- **Method**: GET
- **Returns**: JSON with market data, stock prices, and news

### Response Format
```json
{
  "timestamp": "2026-03-31T12:00:00Z",
  "chains": [
    {
      "name": "Starbucks",
      "marketShare": 29,
      "outlets": 162,
      "strategy": "Premiumization, drive-thru expansion, AI-powered personalization"
    },
    ...
  ],
  "stockData": {
    "SBUX": { "price": 86.45, "change": "0.23" },
    ...
  },
  "news": [...]
}
```

## 🔧 Technologies Used

### Frontend
- HTML5
- CSS3 (with gradient backgrounds and flexbox)
- Vanilla JavaScript
- Chart.js (for doughnut chart)

### Backend
- Node.js
- Express.js
- Axios (HTTP requests)
- Cheerio (web scraping)
- CORS

### APIs
- Alpha Vantage (stock prices)
- Business Times Singapore (news)

## 📈 Market Research

The dashboard is based on comprehensive market research covering:
- Euromonitor International data
- Grand View Research reports
- Singapore Economic Development Board statistics
- Company financial reports
- Industry analysis

**Data Current As Of**: March 31, 2026

## 🌐 GitHub Pages Deployment

This dashboard is hosted on GitHub Pages for easy access and sharing.

### Access the Live Dashboard
🔗 **[Visit Singapore Coffee Market Dashboard](https://yourusername.github.io/singapore-coffee-dashboard/)**

### Deployment Steps (Already Done)
1. Repository is set to public
2. GitHub Pages is enabled in repository settings
3. Branch: main (or gh-pages)
4. Configured to serve the root folder

## 🔄 Auto-Update Intervals

- **Market Data**: Every 2 seconds
- **Stock Prices**: Every 5 minutes (API rate limit)
- **News Feed**: Every hour
- **Timestamp**: Every 1 second

## 📝 Documentation

Comprehensive documentation included:
- **QUICK_START.md** - Quick reference (5 min read)
- **RESEARCH_SUMMARY.md** - Executive summary (15 min read)
- **COFFEE_MARKET_DATA_2026.md** - Detailed analysis (20 min read)
- **MARKET_ANALYSIS_REPORT.html** - Interactive report
- **README.md** - Complete technical documentation

## 🎯 Dashboard Tabs

### Dashboard Tab (📊)
- Main dashboard with market chart
- Real-time market data
- Chain details with 2026 strategies
- Stock prices table
- News feed

### Market Analysis Report Tab (📈)
- Opens comprehensive market research
- Detailed chain profiles
- Industry analysis
- Growth opportunities
- Strategic recommendations

## 🔐 Security & Performance

- ✅ CORS enabled for safe cross-origin requests
- ✅ Responsive design for all devices
- ✅ Optimized API calls with caching
- ✅ Client-side rendering for instant updates
- ✅ No authentication required (public data)

## 📦 File Sizes

- HTML: ~3 KB
- CSS: ~6 KB
- JavaScript: ~7 KB
- Total Core: ~16 KB (excluding images)
- Logo Assets: ~500 KB (6 images)

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Find process on port 8080
netstat -ano | findstr :8080

# Kill the process
taskkill /PID <PID> /F

# Restart server
npm start
```

### Missing Dependencies
```bash
cd backend
npm install
```

### Clear Cache
```bash
# Hard refresh in browser
Ctrl+Shift+Delete (Chrome/Firefox) or Cmd+Shift+Delete (Safari)
```

## 🤝 Contributing

Contributions are welcome! Feel free to:
- Report bugs
- Suggest improvements
- Submit pull requests
- Share market data updates

## 📄 License

MIT License - feel free to use this project for personal or commercial purposes.

## 👨‍💻 Author

Created March 31, 2026

## 📞 Support

For issues or questions:
1. Check the **QUICK_START.md** for quick answers
2. Review **README.md** for detailed information
3. Check **MARKET_ANALYSIS_REPORT.html** for market insights

## 🙏 Acknowledgments

- Euromonitor International for market data
- Alpha Vantage for stock price API
- Business Times Singapore for news
- Singapore Economic Development Board for statistics

---

**Last Updated**: March 31, 2026  
**Status**: ✅ Production Ready  
**Version**: 1.0.0

Enjoy exploring Singapore's dynamic coffee market! ☕📊

