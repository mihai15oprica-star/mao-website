# 🚀 Deployment Guide for MAO Website

## Quick Deploy Options

### 1. Vercel (Recommended - 5 minutes)

1. **Go to [vercel.com](https://vercel.com)** and sign up/login
2. **Click "New Project"**
3. **Import your GitHub repository** (push your code to GitHub first if needed)
4. **Vercel will auto-detect Next.js settings**
5. **Click "Deploy"** - Done! 🎉

**Your site will be live at:** `https://your-project-name.vercel.app`

### 2. Netlify (Alternative - 5 minutes)

1. **Go to [netlify.com](https://netlify.com)** and sign up/login
2. **Click "New site from Git"**
3. **Connect your GitHub repository**
4. **Build settings:**
   - Build command: `npm run build`
   - Publish directory: `.next`
5. **Click "Deploy site"**

### 3. Railway (Full-stack - 5 minutes)

1. **Go to [railway.app](https://railway.app)** and sign up/login
2. **Click "New Project"**
3. **Select "Deploy from GitHub repo"**
4. **Select your repository**
5. **Railway will auto-detect and deploy**

## Manual Deployment Steps

### Prerequisites
- Node.js 18+ installed
- Git repository with your code
- Account on your chosen platform

### Steps
1. **Push your code to GitHub**
2. **Connect your repository to your hosting platform**
3. **Configure build settings** (usually auto-detected)
4. **Deploy!**

## Environment Variables (Optional)

If you need environment variables, add these in your hosting platform:

```
NEXT_PUBLIC_SITE_URL=https://your-domain.com
NEXT_PUBLIC_GA_ID=your-google-analytics-id
```

## Custom Domain

After deployment:
1. **Go to your hosting platform's dashboard**
2. **Find "Custom Domains" or "Domain Settings"**
3. **Add your domain** (e.g., `mao.agency`)
4. **Update DNS records** as instructed

## Post-Deployment Checklist

- [ ] Website loads correctly
- [ ] All pages work (Home, Servicii, Contact)
- [ ] 3D animations work
- [ ] Forms submit properly
- [ ] Mobile responsive
- [ ] SSL certificate active
- [ ] Custom domain working (if applicable)

## Support

If you encounter issues:
- **Vercel**: Excellent Next.js support, handles React context issues automatically
- **Netlify**: Good for static sites, may need redirects for SPA
- **Railway**: Great for full-stack apps with API routes

## Performance Tips

Your website is already optimized with:
- ✅ Next.js 14 with App Router
- ✅ TypeScript for type safety
- ✅ Tailwind CSS for styling
- ✅ Framer Motion for animations
- ✅ Three.js for 3D graphics
- ✅ SEO optimization
- ✅ Core Web Vitals optimization

---

**Ready to deploy? Choose Vercel for the easiest experience!** 🚀

