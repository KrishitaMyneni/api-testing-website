require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const axios = require('axios');
const ApiTest = require('./models/ApiTest');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoose
  .connect(process.env.MONGO_URI || 'mongodb://localhost:27017/api_tester')
  .then(() => console.log('Connected to MongoDB'))
  .catch((err) => console.error('MongoDB connection error:', err));

// Routes

const { testApi } = require('./utils/testApi');

/**
 * Route: POST /test-api
 * Description: Proxies an API request, measures response time, and saves result to MongoDB.
 */
app.post('/test-api', async (req, res) => {
  const { url, method, headers, body } = req.body;

  if (!url || !method) {
    return res.status(400).json({ error: 'URL and Method are required.' });
  }

  // Determine if body should be parsed (Stringified JSON by default from Frontend)
  let parsedBody = undefined;
  if (body) {
    try {
      parsedBody = typeof body === 'string' ? JSON.parse(body) : body;
    } catch (e) {
      parsedBody = body; // Pass it raw if it fails
    }
  }

  // Call the modular test utility
  const { responseData, statusCode, responseTime } = await testApi(
    url,
    method,
    headers,
    parsedBody
  );

  // Save results to Database
  try {
    const apiTestLog = new ApiTest({
      url,
      method,
      statusCode,
      responseTime,
      responseData,
    });
    
    await apiTestLog.save();
    
    // Return both the proxy test outcome and the database log
    res.status(200).json({
      success: true,
      data: apiTestLog,
    });
  } catch (dbError) {
    console.error('Error saving to database:', dbError);
    res.status(500).json({ error: 'Failed to save test log to database.' });
  }
});

/**
 * Route: GET /history
 * Description: Returns all previous API test logs sorted by newest first.
 */
app.get('/history', async (req, res) => {
  try {
    const logs = await ApiTest.find().sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      count: logs.length,
      data: logs,
    });
  } catch (error) {
    console.error('Error fetching history:', error);
    res.status(500).json({ error: 'Failed to fetch history logs.' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
