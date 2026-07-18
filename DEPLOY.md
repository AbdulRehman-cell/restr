# Deployment Guide for Static Site

This guide provides step-by-step instructions to deploy your static HTML/CSS/JS site on Render using Docker.

## Prerequisites
- Install Docker
- Create a Render account
- Login to your Docker Hub account
- Get API token from Render (Settings -> API Keys)

## Step-by-step Deployment

1. Clone this repository:
   ```bash
   git clone https://github.com/your-username/your-repo.git
   cd your-repo
   ```

2. Build and push your Docker image:
   ```bash
   docker build -t your-dockerhub-user/repo-name:v1.0.0 .
   docker push your-dockerhub-user/repo-name:v1.0.0
   ```

3. Deploy to Render:
   ```bash
   curl -X POST https://api.render.com/v1/services/YOUR_SERVICE_ID/deploy -H "Authorization: Bearer YOUR_API_TOKEN"
   ```

4. Visit your Render service URL to access your site.