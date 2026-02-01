# GitHub Repository Setup Guide

Follow these steps to push your code to GitHub:

## Step 1: Create a GitHub Repository

1. Go to [GitHub.com](https://github.com) and sign in
2. Click the **+** icon in the top right → **New repository**
3. Name your repository (e.g., `sweet-dreams-bakery` or `react-bakery-website`)
4. Choose **Public** or **Private**
5. **DO NOT** initialize with README, .gitignore, or license (we already have these)
6. Click **Create repository**

## Step 2: Connect Your Local Repository to GitHub

After creating the repo, GitHub will show you commands. Use these:

```bash
# Add the remote repository (replace YOUR_USERNAME and YOUR_REPO_NAME)
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git

# Or if you prefer SSH:
git remote add origin git@github.com:YOUR_USERNAME/YOUR_REPO_NAME.git
```

## Step 3: Make Your First Commit

```bash
# Commit all your files
git commit -m "Initial commit: Sweet Dreams Bakery React website"

# Push to GitHub
git branch -M main
git push -u origin main
```

## Step 4: Verify

Go to your GitHub repository page - you should see all your files!

## Future Updates

When you make changes:

```bash
# Stage your changes
git add .

# Commit with a message
git commit -m "Description of your changes"

# Push to GitHub
git push
```

## Optional: GitHub Actions for Docker

You can set up GitHub Actions to automatically build and push Docker images. Let me know if you want help with that!
