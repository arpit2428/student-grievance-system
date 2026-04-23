# GitHub & Render Deployment Guide

## Step 1: Push Project to GitHub

### 1.1 Initialize Git (if not already done)
```bash
cd grievance-system
git init
git add .
git commit -m "Initial commit: Student Grievance Management System"
```

### 1.2 Create GitHub Repository
1. Go to [GitHub.com](https://github.com) and login
2. Click **"New"** button (top left, after clicking your profile icon)
3. Repository name: `student-grievance-system`
4. Description: `Student Grievance Management System - MERN Stack`
5. **Do NOT** initialize with README (we already have one)
6. Click **"Create repository"**

### 1.3 Connect Local Repository to GitHub
```bash
# Replace USERNAME with your GitHub username
git remote add origin https://github.com/USERNAME/student-grievance-system.git
git branch -M main
git push -u origin main
```

You'll be prompted for authentication. Use:
- **GitHub Username** or email
- **Personal Access Token** (create at: Settings → Developer settings → Personal access tokens → Tokens (classic))

---

## Step 2: Deploy Backend to Render

### 2.1 Create Render Account
1. Go to [render.com](https://render.com)
2. Click **Sign Up** and choose **GitHub** for easiest setup
3. Authorize Render to access your GitHub account

### 2.2 Deploy Backend Service
1. Click **"New +"** → **"Web Service"**
2. **Connect Repository**: Select `student-grievance-system` repository
3. **Settings**:
   - Name: `grievance-backend`
   - Environment: `Node`
   - Build Command: `npm install`
   - Start Command: `npm start`
   - Instance Type: `Free` (or Starter)

4. **Environment Variables**: Click "Add Environment Variable" and add:
   ```
   MONGO_URI=mongodb+srv://dhruv:Dhruv1234@cluster0.k9mgphm.mongodb.net/?appName=Cluster0
   JWT_SECRET=your_super_secret_jwt_key_here_change_this_in_production
   PORT=5000
   FRONTEND_URL=https://grievance-frontend.onrender.com (update after frontend deployment)
   ```

5. Root Directory: `backend` (important!)
6. Click **"Create Web Service"**

**Wait for deployment** (5-10 minutes). You'll get a URL like: `https://grievance-backend.onrender.com`

### 2.3 Update Backend .env (Optional - for production)
After deployment, you may want to update the JWT_SECRET for production security:
1. In Render dashboard, go to your web service
2. Settings → Environment → Update `JWT_SECRET`
3. Service will auto-redeploy

---

## Step 3: Deploy Frontend to Render

### 3.1 Create Frontend Web Service
1. In Render dashboard, click **"New +"** → **"Web Service"**
2. **Settings**:
   - Name: `grievance-frontend`
   - Environment: `Node`
   - Build Command: `npm run build`
   - Start Command: `npx serve -s dist -l 3000`
   - Instance Type: `Free`

3. **Environment Variables**: Click "Add Environment Variable":
   ```
   VITE_API_URL=https://grievance-backend.onrender.com/api
   ```
   (Replace `grievance-backend` with your actual backend service name)

4. Root Directory: `frontend`
5. Click **"Create Web Service"**

**Wait for deployment**. You'll get a URL like: `https://grievance-frontend.onrender.com`

---

## Alternative: Deploy Frontend to Vercel (Recommended for Frontend)

### 3.2 Deploy Frontend to Vercel
1. Go to [vercel.com](https://vercel.com)
2. Click **"Add New..."** → **"Project"**
3. **Import Git Repository**: Select `student-grievance-system`
4. **Configure Project**:
   - Framework: `Vite`
   - Root Directory: `frontend`
   - Build Command: `npm run build`
   - Output Directory: `dist`

5. **Environment Variables**: Add:
   ```
   VITE_API_URL=https://grievance-backend.onrender.com/api
   ```

6. Click **"Deploy"**

You'll get a URL like: `https://grievance-frontend.vercel.app`

---

## Step 4: Update Backend CORS & Frontend API URL

### 4.1 Update Backend .env on Render
1. Go to [render.com](https://render.com) dashboard
2. Select `grievance-backend` service
3. Click **Settings** → **Environment**
4. Update `FRONTEND_URL`:
   ```
   FRONTEND_URL=https://grievance-frontend.onrender.com
   ```
   (or use Vercel URL if deployed there)
5. Click **Save** - service will auto-redeploy

### 4.2 Update Frontend .env on Vercel/Render
1. Go to Vercel/Render dashboard
2. Select frontend service
3. Update Environment Variable:
   ```
   VITE_API_URL=https://grievance-backend.onrender.com/api
   ```
4. Redeploy

---

## Step 5: Test Deployment

### 5.1 Test Backend Health
```
GET https://grievance-backend.onrender.com/api/health
```
Should return:
```json
{
  "success": true,
  "message": "Server is running"
}
```

### 5.2 Test Frontend
Visit: `https://grievance-frontend.onrender.com` (or Vercel URL)

Try:
1. Register a new student
2. Login
3. Submit a grievance
4. Search and edit grievances

---

## Troubleshooting

### Backend Not Starting
- Check logs in Render dashboard: **Logs** tab
- Verify MONGO_URI is correct
- Ensure all environment variables are set
- Check that root directory is set to `backend`

### Frontend Shows "Cannot GET /"
- Ensure start command is correct: `npx serve -s dist -l 3000`
- Or use `npm run build && npm run preview`
- Check that root directory is `frontend`

### CORS Errors
- Update `FRONTEND_URL` in backend `.env` on Render
- Should match frontend deployment URL exactly
- Backend will auto-redeploy with new CORS settings

### API 404 Errors
- Verify `VITE_API_URL` in frontend matches backend URL
- Check backend logs for errors
- Test backend health endpoint first

### Slow Initial Load
- Render free tier services sleep after 15 minutes of inactivity
- First request wakes them up (takes 30-60 seconds)
- Consider upgrading to Starter plan for better performance

---

## Updating Code After Deployment

### Push New Changes
```bash
cd grievance-system
git add .
git commit -m "Description of changes"
git push origin main
```

Render and Vercel automatically redeploy when you push to GitHub!

---

## Environment Variables Reference

### Backend (.env on Render)
| Variable | Value |
|----------|-------|
| `MONGO_URI` | Your MongoDB Atlas connection string |
| `JWT_SECRET` | Strong secret key for production |
| `PORT` | 5000 (set by Render) |
| `FRONTEND_URL` | https://your-frontend-url.com |

### Frontend (.env on Vercel/Render)
| Variable | Value |
|----------|-------|
| `VITE_API_URL` | https://your-backend.onrender.com/api |

---

## Security Checklist Before Production

- [ ] Change `JWT_SECRET` to a strong random string
- [ ] Enable HTTPS (automatic on Render/Vercel)
- [ ] Update MongoDB Atlas IP whitelist to allow Render IPs
- [ ] Use strong, unique passwords for all accounts
- [ ] Set `NODE_ENV=production` in backend (optional)
- [ ] Review CORS settings for production domain
- [ ] Monitor logs regularly for errors

---

## Need Help?

- **Render Support**: https://render.com/docs
- **Vercel Support**: https://vercel.com/docs
- **MongoDB Atlas**: https://docs.mongodb.com/atlas/
- **GitHub**: https://docs.github.com/

