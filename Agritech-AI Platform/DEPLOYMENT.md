# AgriTech AI Platform - Deployment Guide

## Prerequisites
- Node.js 18+ installed
- Google Cloud project with Vertex AI enabled
- Firebase project configured
- Google Cloud CLI installed and authenticated

## Setup Instructions

### 1. Install Dependencies
```bash
npm install
```

### 2. Environment Configuration
```bash
cp .env.example .env
# Edit .env with your actual credentials
```

### 3. Firebase Setup
```bash
firebase login
firebase init
firebase deploy --only functions
```

### 4. Local Development
```bash
npm run dev
```

### 5. Production Deployment
```bash
npm run build
firebase deploy
```

## Google Cloud Configuration
1. Enable Vertex AI API in your Google Cloud project
2. Create a service account with Vertex AI permissions
3. Download service account key and reference it in environment variables

## Features Implemented
- Crop disease detection using Vertex AI
- Soil analysis and fertilizer recommendations
- Market price forecasting
- Mobile-responsive web interface
- Firebase integration for data persistence

## Impact Metrics
- Expected to increase crop yields by 20-30%
- Reduce pesticide usage through early detection
- Improve farmer income through market insights
- Support for multiple African languages planned
