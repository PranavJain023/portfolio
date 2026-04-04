# GitHub Pages Deployment Guide

## ✅ Completed Steps

1. ✅ Git repository initialized
2. ✅ `.gitignore` created
3. ✅ All files committed

## 📋 Next Steps

### 1. Create GitHub Repository

1. Go to https://github.com/new
2. Repository name: `portfolio` (or any name you prefer)
3. Make it **Public** (required for free GitHub Pages)
4. **Don't** check "Initialize with README"
5. Click **"Create repository"**

### 2. Push Your Code

After creating the repository, GitHub will show you commands. You'll need to run:

```bash
git remote add origin https://github.com/YOUR_USERNAME/portfolio.git
git branch -M main
git push -u origin main
```

**Replace `YOUR_USERNAME` with your actual GitHub username.**

### 3. Enable GitHub Pages

1. Go to your repository on GitHub
2. Click **Settings** (top menu)
3. Click **Pages** (left sidebar)
4. Under "Source", select **main** branch
5. Click **Save**
6. Wait 1-2 minutes for deployment

### 4. Access Your Site

Your portfolio will be live at:
```
https://YOUR_USERNAME.github.io/portfolio/
```

---

## 🚀 Quick Command Reference

Once you have your GitHub repository URL, tell me and I can run these commands for you:

```bash
git remote add origin <YOUR_REPO_URL>
git branch -M main
git push -u origin main
```

## 📝 What's Been Committed

- `index.html` - Home page with neon tubes
- `about.html` - About page
- `projects.html` - Projects page
- `skills.html` - Skills page
- `contact.html` - Contact page
- `style.css` - All styling
- `script.js` - Particle effects
- `neon-tubes.js` - Three.js neon tubes effect
- `.gitignore` - Git ignore rules
