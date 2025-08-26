# 🎲 Housie Game with Backend Routes

एक interactive Housie (Tambola) game जिसमें backend routes हैं और आप next number set कर सकते हैं।

## 🚀 Features

- **Interactive Game Board**: 1-90 तक के numbers के साथ
- **Set Next Number**: आप जो number डालेंगे वही next call होगा
- **Auto Call**: Automatic number calling
- **Voice Support**: Text-to-Speech के साथ
- **Dark Mode**: Theme toggle
- **Responsive Design**: Mobile और desktop दोनों के लिए
- **Backend API**: Express server के साथ

## 🛠️ Installation

1. **Dependencies install करें:**
   ```bash
   npm install
   ```

2. **Server start करें:**
   ```bash
   npm start
   ```

3. **Browser में खोलें:**
   ```
   http://localhost:3000
   ```

## 🎯 How to Use

### Set Next Number
1. "Set Next Number" section में जाएं
2. Input field में 1-90 के बीच कोई number डालें
3. "Set Next" button click करें
4. अब जब आप "Call Number" करेंगे तो वही number call होगा

### Clear Next Number
- "Clear" button click करके next number को clear कर सकते हैं

### Game Controls
- **Call Number**: Next number call करने के लिए
- **Start Auto Call**: Automatic calling start करने के लिए
- **Stop Auto Call**: Automatic calling stop करने के लिए
- **Reset**: Game reset करने के लिए

## 🔧 API Routes

- `GET /` - Main game page
- `GET /api/game/status` - Current game status
- `POST /api/game/set-next` - Set next number to be called
- `POST /api/game/call` - Call next number
- `POST /api/game/reset` - Reset game
- `GET /api/game/history` - Game history

## 🎨 UI Features

- **Modern Design**: Beautiful और responsive UI
- **Dark Mode**: Theme toggle button
- **Mobile Friendly**: सभी screen sizes के लिए optimized
- **Visual Feedback**: Called numbers को highlight करता है
- **History Display**: Called numbers की history दिखाता है

## 🎵 Voice Features

- **Text-to-Speech**: Called numbers को voice में announce करता है
- **Voice Cheat**: Long press करके voice से number set कर सकते हैं

## 🔒 Cheat Features

- **Manual Input**: Ctrl+Shift+C से cheat input show करें
- **Double Click**: Board पर double click करके number queue करें
- **Voice Input**: Voice recognition के साथ

## 📱 Responsive Design

- **Desktop**: Full layout with side-by-side sections
- **Tablet**: Optimized for medium screens
- **Mobile**: Stacked layout for small screens

## 🚨 Troubleshooting

अगर server start नहीं हो रहा है:
1. Port 3000 available है या नहीं check करें
2. Node.js installed है या नहीं check करें
3. Dependencies properly installed हैं या नहीं check करें

## 🎉 Enjoy Playing!

अब आप अपने Housie Game में next number set कर सकते हैं और enjoy कर सकते हैं!
