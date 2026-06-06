# KHR/USD Exchange Rate Tracker

A real-time application to track and follow up exchange rates between Khmer Riel (KHR) and US Dollar (USD).

## Features

✨ **Real-time Exchange Rates**
- Live KHR/USD exchange rate tracking
- Auto-refresh every 5 minutes
- Manual refresh button

💱 **Currency Converter**
- Convert between KHR and USD
- Swap currencies with one click
- Real-time conversion calculations

📊 **Rate History**
- View exchange rate history
- Filter by time period (24 hours, 100 records, 500 records)
- Track rate changes over time

🎨 **Beautiful UI**
- Responsive design (mobile, tablet, desktop)
- Modern gradient styling
- Intuitive user interface

## Tech Stack

**Backend:**
- Node.js
- Express.js
- CORS support

**Frontend:**
- React 18
- CSS3 with gradients and animations
- Axios for API calls

**API:**
- ExchangeRate-API for real-time rates

## Installation

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Setup

1. **Clone the repository**
```bash
git clone https://github.com/steveneang168-cmd/BQR.git
cd BQR
```

2. **Install backend dependencies**
```bash
npm install
```

3. **Install frontend dependencies**
```bash
cd client
npm install
cd ..
```

4. **Create environment file**
```bash
cp .env.example .env
```

## Usage

### Development Mode

Run both backend and frontend concurrently:
```bash
npm run dev
```

Or run them separately:

**Terminal 1 - Backend:**
```bash
npm run server
```

**Terminal 2 - Frontend:**
```bash
cd client && npm start
```

The application will open at `http://localhost:3000`

### Production Mode

**Build the frontend:**
```bash
npm run build
```

**Start the server:**
```bash
npm start
```

## API Endpoints

### Get Current Exchange Rate
```
GET /api/current-rate
```
Returns the current KHR/USD exchange rate

### Get Rate History
```
GET /api/rate-history?limit=100
```
Returns historical exchange rates (default limit: 100)

### Get Today's Rates
```
GET /api/today-rates
```
Returns all exchange rate records from today

### Convert Currency
```
POST /api/convert
Body: {
  "amount": 100,
  "from": "USD"
}
```
Converts between currencies

### Health Check
```
GET /api/health
```
Verifies the server is running

## Project Structure

```
.
├── server.js                 # Main backend server
├── package.json             # Backend dependencies
├── .env.example             # Environment variables template
├── README.md                # This file
└── client/
    ├── package.json         # Frontend dependencies
    ├── public/
    │   └── index.html       # HTML template
    └── src/
        ├── index.js         # React entry point
        ├── index.css        # Global styles
        ├── App.js           # Main app component
        ├── App.css          # App styles
        └── components/
            ├── ExchangeRateCard.js
            ├── ExchangeRateCard.css
            ├── Converter.js
            ├── Converter.css
            ├── RateHistory.js
            └── RateHistory.css
```

## Features Breakdown

### 1. Exchange Rate Display
- Shows current KHR/USD rate
- Displays last update timestamp
- One-click refresh functionality

### 2. Converter
- Input amount to convert
- Select source currency (KHR or USD)
- Swap currencies instantly
- Real-time conversion results

### 3. History Tracking
- View up to 500 exchange rate records
- Filter by time period
- Organized in table format with timestamps

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Data Source

Exchange rates are fetched from [ExchangeRate-API](https://exchangerate-api.com/), which provides:
- Real-time rates
- High accuracy
- Free tier available
- Reliable uptime

## Customization

### Change Update Frequency
Edit `server.js` line with interval:
```javascript
setInterval(fetchExchangeRate, 5 * 60 * 1000); // Change 5 to desired minutes
```

### Change History Limit
Edit `server.js` line:
```javascript
if (exchangeRates.length > 1000) { // Change 1000 to desired limit
```

### Customize Colors
Edit `client/src/index.css` and component CSS files to change the gradient colors.

## Troubleshooting

**Port already in use:**
```bash
# Kill the process on port 5000
kill -9 $(lsof -t -i :5000)
```

**API not working:**
- Check internet connection
- Verify ExchangeRate-API is accessible
- Check browser console for CORS errors

**Frontend not connecting to backend:**
- Ensure backend is running on port 5000
- Check proxy setting in `client/package.json`

## Future Enhancements

- [ ] Historical charts with Chart.js
- [ ] Multiple currency pairs
- [ ] Rate alerts/notifications
- [ ] Exchange rate predictions
- [ ] Database persistence
- [ ] User authentication
- [ ] Mobile app (React Native)

## License

MIT License

## Contributing

Contributions are welcome! Feel free to submit pull requests or open issues.

## Support

For issues or questions, please open an issue on GitHub.

---

**Made with ❤️ for tracking KHR/USD exchange rates**
