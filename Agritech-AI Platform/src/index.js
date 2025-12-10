const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const { VertexAI } = require('@google-cloud/vertexai');
const { genkit } = require('genkit');
const { vertexAI } = require('@genkit-ai/vertexai');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use(express.static('public'));

const vertex_ai = new VertexAI({
  project: process.env.GOOGLE_CLOUD_PROJECT,
  location: process.env.GOOGLE_CLOUD_LOCATION || 'us-central1'
});

const ai = genkit({
  plugins: [vertexAI()],
  model: `vertexai/${process.env.VERTEX_AI_MODEL || 'gemini-1.5-pro'}`,
});

app.get('/', (req, res) => {
  res.sendFile(__dirname + '/public/index.html');
});

app.post('/api/analyze-crop', async (req, res) => {
  try {
    const { imageData, location, cropType } = req.body;
    
    if (!imageData || !location || !cropType) {
      return res.status(400).json({ 
        success: false, 
        error: 'Missing required fields: imageData, location, cropType' 
      });
    }

    const diseaseDetection = await ai.generate({
      prompt: `Analyze this crop image for disease detection. The image is in base64 format: ${imageData.substring(0, 100)}... Consider the crop type: ${cropType} and location: ${location}. Provide diagnosis and treatment recommendations.`,
    });

    res.json({
      success: true,
      analysis: diseaseDetection.text,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error('Crop analysis error:', error);
    res.status(500).json({ 
      success: false, 
      error: 'Failed to analyze crop image. Please try again.' 
    });
  }
});

app.post('/api/soil-analysis', async (req, res) => {
  try {
    const { soilData, location, cropPlans } = req.body;
    
    if (!soilData || !location) {
      return res.status(400).json({ 
        success: false, 
        error: 'Missing required fields: soilData, location' 
      });
    }

    const analysis = await ai.generate({
      prompt: `Analyze soil data for agricultural recommendations. Soil data: ${JSON.stringify(soilData)}. Location: ${location}. Planned crops: ${cropPlans || 'Not specified'}. Provide fertilizer recommendations and soil improvement suggestions.`,
    });

    res.json({
      success: true,
      recommendations: analysis.text,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error('Soil analysis error:', error);
    res.status(500).json({ 
      success: false, 
      error: 'Failed to analyze soil data. Please try again.' 
    });
  }
});

app.post('/api/market-prices', async (req, res) => {
  try {
    const { crop, location, timeframe } = req.body;
    
    if (!crop || !location || !timeframe) {
      return res.status(400).json({ 
        success: false, 
        error: 'Missing required fields: crop, location, timeframe' 
      });
    }

    const priceForecast = await ai.generate({
      prompt: `Current date and time: ${new Date().toLocaleString()}. Provide market price forecast for ${crop} in ${location} for the next ${timeframe}. Consider seasonal trends, weather patterns, and market demand. Include price ranges and optimal selling times.`,
    });

    res.json({
      success: true,
      forecast: priceForecast.text,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error('Market price error:', error);
    res.status(500).json({ 
      success: false, 
      error: 'Failed to get market prices. Please try again.' 
    });
  }
});

app.listen(PORT, () => {
  console.log(`AgriTech AI Platform running on port ${PORT}`);
});
