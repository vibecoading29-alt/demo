# Deploy to Netlify - Step by Step Guide

## Prerequisites
1. Node.js and npm installed on your machine
2. Git installed and your project committed to a Git repository
3. A Netlify account (free tier is sufficient)

## Step 1: Install Netlify CLI
Open your terminal and run:
```bash
npm install -g netlify-cli
```

## Step 2: Login to Netlify
```bash
netlify login
```
This will open a browser window for you to authenticate with Netlify.

## Step 3: Check if site is already linked
```bash
netlify status
```
This will show if you're already linked to a Netlify site.

## Step 4: Initialize and link your site
If you're not linked to a site yet, run:
```bash
netlify init
```
Follow the prompts:
1. Choose "Create & configure a new site"
2. Enter a site name (or leave blank for auto-generated)
3. Select your team (if you have one)
4. Choose your build command: `npm run build`
5. Choose your publish directory: `.next`

## Step 5: Deploy to Netlify
For a preview deployment (non-production):
```bash
netlify deploy
```

For a production deployment:
```bash
netlify deploy --prod
```

## Step 6: Set up continuous deployment (optional but recommended)
1. Push your code to GitHub, GitLab, or Bitbucket
2. Connect your repository in the Netlify dashboard
3. Netlify will automatically deploy when you push changes

## Important Notes
- Your `netlify.toml` file is already configured for Next.js
- The build command is `npm run build`
- The publish directory is `.next`
- Node.js version is set to 20 in the configuration

## Troubleshooting
If you encounter issues:
1. Check Netlify build logs in the Netlify dashboard
2. Verify your `netlify.toml` configuration
3. Ensure all environment variables are set in Netlify dashboard
4. Run `netlify logs` to see deployment logs

## Your Current Configuration
Your `netlify.toml` file contains:
```toml
[build]
  command = "npm run build"
  publish = ".next"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200

[build.environment]
  NODE_VERSION = "20"
```

This configuration is optimized for Next.js static site generation.