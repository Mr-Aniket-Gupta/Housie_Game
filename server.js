const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname)));

// Game state
let gameState = {
    calledNumbers: [],
    nextNumber: null,
    isGameActive: false,
    gameHistory: []
};

// Routes
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Set Next Number Page
app.get('/set-number', (req, res) => {
    res.sendFile(path.join(__dirname, 'set-number.html'));
});

// Get current game status
app.get('/api/game/status', (req, res) => {
    res.json({
        calledNumbers: gameState.calledNumbers,
        nextNumber: gameState.nextNumber,
        isGameActive: gameState.isGameActive,
        remainingCount: 90 - gameState.calledNumbers.length,
        currentNumber: gameState.calledNumbers[gameState.calledNumbers.length - 1] || null,
        previousNumber: gameState.calledNumbers[gameState.calledNumbers.length - 2] || null
    });
});

// Set next number to be called
app.post('/api/game/set-next', (req, res) => {
    const { number } = req.body;
    
    if (!number || number < 1 || number > 90) {
        return res.status(400).json({ error: 'Invalid number. Must be between 1 and 90.' });
    }
    
    if (gameState.calledNumbers.includes(number)) {
        return res.status(400).json({ error: 'Number already called!' });
    }
    
    gameState.nextNumber = number;
    
    res.json({ 
        message: `Next number set to ${number}`,
        nextNumber: gameState.nextNumber
    });
});

// Call next number
app.post('/api/game/call', (req, res) => {
    if (gameState.calledNumbers.length >= 90) {
        return res.status(400).json({ error: 'All numbers have been called!' });
    }
    
    let numberToCall;
    
    if (gameState.nextNumber !== null) {
        // Use the pre-set number
        numberToCall = gameState.nextNumber;
        gameState.nextNumber = null;
    } else {
        // Generate random number
        do {
            numberToCall = Math.floor(Math.random() * 90) + 1;
        } while (gameState.calledNumbers.includes(numberToCall));
    }
    
    gameState.calledNumbers.push(numberToCall);
    
    // Add to game history
    gameState.gameHistory.push({
        number: numberToCall,
        timestamp: new Date().toISOString(),
        wasPreSet: gameState.nextNumber !== null
    });
    
    res.json({
        calledNumber: numberToCall,
        calledNumbers: gameState.calledNumbers,
        remainingCount: 90 - gameState.calledNumbers.length,
        wasPreSet: gameState.nextNumber !== null
    });
});

// Reset game
app.post('/api/game/reset', (req, res) => {
    gameState = {
        calledNumbers: [],
        nextNumber: null,
        isGameActive: false,
        gameHistory: []
    };
    
    res.json({ message: 'Game reset successfully' });
});

// Get game history
app.get('/api/game/history', (req, res) => {
    res.json({
        gameHistory: gameState.gameHistory,
        totalGames: gameState.gameHistory.length
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`🚀 Housie Game Server running on port ${PORT}`);
    console.log(`🌐 Open http://localhost:${PORT} in your browser`);
});
