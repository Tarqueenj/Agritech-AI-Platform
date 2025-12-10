# Vertex AI Setup Guide

## Prerequisites
1. Google Cloud Project with Vertex AI API enabled
2. Service account with Vertex AI permissions

## Authentication Methods

### Option 1: Service Account Key (Recommended for Production)
1. Create a service account in Google Cloud Console
2. Grant it the "Vertex AI User" role
3. Download the JSON key file
4. Save it as `service-account-key.json` in the project root
5. Update `.env` with your actual project ID

### Option 2: Application Default Credentials (For Development)
1. Install Google Cloud CLI
2. Run: `gcloud auth application-default login`
3. Set your project: `gcloud config set project YOUR_PROJECT_ID`

## Required Environment Variables
```bash
GOOGLE_CLOUD_PROJECT=your-actual-project-id
GOOGLE_CLOUD_LOCATION=us-central1
GOOGLE_APPLICATION_CREDENTIALS=./service-account-key.json
```

## Enable Required APIs
Make sure these APIs are enabled in your Google Cloud project:
- Vertex AI API
- Cloud Resource Manager API

## Testing
After setup, restart the server and test the crop analysis endpoint.
