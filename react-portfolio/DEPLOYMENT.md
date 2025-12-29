# Netlify Deployment Guide

## 🚀 Three Ways to Deploy Your Portfolio

---

## Option 1: Deploy via Netlify CLI (Recommended - Fastest)

### Step 1: Install Netlify CLI
```bash
npm install -g netlify-cli
```

### Step 2: Login to Netlify
```bash
netlify login
```
This will open your browser to authenticate.

### Step 3: Build Your Project
```bash
npm run build
```

### Step 4: Deploy
```bash
netlify deploy --prod
```

Follow the prompts:
- **Create & configure a new site**: Yes
- **Team**: Select your team
- **Site name**: Choose a unique name (e.g., `uday-portfolio`)
- **Publish directory**: `dist`

✅ **Done!** Your site will be live at `https://your-site-name.netlify.app`

---

## Option 2: Deploy via Netlify Web Interface (Drag & Drop)

### Step 1: Build Your Project
```bash
npm run build
```
This creates a `dist` folder with your production files.

### Step 2: Go to Netlify
1. Visit [https://app.netlify.com/](https://app.netlify.com/)
2. Sign up or log in
3. Click **"Add new site"** → **"Deploy manually"**

### Step 3: Drag & Drop
1. Drag the entire `dist` folder into the upload area
2. Wait for deployment to complete

✅ **Done!** Your site will be live at `https://random-name.netlify.app`

You can change the site name in **Site settings** → **Site details** → **Change site name**

---

## Option 3: Deploy via GitHub (Continuous Deployment)

### Step 1: Push to GitHub
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git push -u origin main
```

### Step 2: Connect to Netlify
1. Go to [https://app.netlify.com/](https://app.netlify.com/)
2. Click **"Add new site"** → **"Import an existing project"**
3. Choose **GitHub** and authorize
4. Select your repository

### Step 3: Configure Build Settings
- **Branch to deploy**: `main`
- **Build command**: `npm run build`
- **Publish directory**: `dist`

### Step 4: Deploy
Click **"Deploy site"**

✅ **Done!** Your site will auto-deploy on every push to GitHub!

---

## 📝 After Deployment Checklist

### 1. Add Google Analytics
1. Get your Measurement ID from [Google Analytics](https://analytics.google.com/)
2. Open `src/App.jsx`
3. Replace `'YOUR_MEASUREMENT_ID'` with your actual ID
4. Commit and redeploy (or rebuild and re-upload)

### 2. Test Your Live Site
- ✅ All project demo links work
- ✅ Social media links work
- ✅ Contact form displays correctly
- ✅ Responsive on mobile/tablet
- ✅ All sections scroll smoothly

### 3. Custom Domain (Optional)
1. In Netlify dashboard → **Domain settings**
2. Click **"Add custom domain"**
3. Follow instructions to configure DNS

---

## 🔧 Troubleshooting

### Build Fails
- Check Node version (should be 18+)
- Run `npm install` to ensure all dependencies are installed
- Run `npm run build` locally to test

### 404 Errors on Refresh
- Make sure `netlify.toml` is in your project root
- The redirects configuration handles SPA routing

### Images Not Loading
- Ensure all images are in the `public` folder
- Check image paths start with `/` (e.g., `/profile_photo.jpg`)

---

## 📊 Monitor Your Site

After deployment, you can:
- View analytics at [Google Analytics](https://analytics.google.com/)
- Monitor deploys at [Netlify Dashboard](https://app.netlify.com/)
- Check site performance with Lighthouse

---

## 🎉 Your Portfolio is Live!

Share your portfolio:
- **Netlify URL**: `https://your-site-name.netlify.app`
- **Custom Domain**: (if configured)

Update your resume, LinkedIn, and GitHub with your new portfolio link!
