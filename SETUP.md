# Quick Setup Guide

## 5-Minute Quick Start (Frontend Only)

```bash
# 1. Install dependencies
pnpm install

# 2. Create .env.local (optional, uses fallback)
echo "NEXT_PUBLIC_API_URL=http://localhost:5000" > .env.local

# 3. Start development server
pnpm dev

# 4. Open http://localhost:3000
```

Contact form will work with local fallback storage.

---

## Full Setup (Frontend + Backend)

### Step 1: Frontend Setup

```bash
# From project root
pnpm install
echo "NEXT_PUBLIC_API_URL=http://localhost:5000" > .env.local
pnpm dev
```

Frontend runs on `http://localhost:3000`

### Step 2: MongoDB Setup

1. Go to [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
2. Create free account
3. Create a new cluster
4. Click "Connect" and select "Drivers"
5. Copy your connection string (looks like):
   ```
   mongodb+srv://username:password@cluster.mongodb.net/portfolio?retryWrites=true&w=majority
   ```

### Step 3: Backend Setup

```bash
# Navigate to server directory
cd server

# Install dependencies
pnpm install

# Create .env file
cp .env.example .env

# Edit .env and add your MongoDB URI
# MONGODB_URI=mongodb+srv://...your connection string...
# PORT=5000
# FRONTEND_URL=http://localhost:3000

# Start backend server
pnpm dev
```

Backend runs on `http://localhost:5000`

### Step 4: Test Everything

1. Open http://localhost:3000
2. Fill out contact form
3. Submit
4. Check terminal logs for confirmation
5. Backend will save to MongoDB

---

## Environment Variables

### Frontend (.env.local)
```env
NEXT_PUBLIC_API_URL=http://localhost:5000
```

### Backend (server/.env)
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/portfolio?retryWrites=true&w=majority
FRONTEND_URL=http://localhost:3000
```

---

## Customization

### Change Your Name/Info
Edit `components/Hero.tsx` line 61:
```tsx
<motion.h1 className="text-7xl md:text-8xl font-bold mb-6 gradient-text">
  Your Name Here
</motion.h1>
```

### Change Colors
Edit `app/globals.css` around line 7:
```css
:root {
  --primary: #a855f7;    /* Purple */
  --secondary: #0ea5e9;  /* Blue */
  --accent: #06b6d4;     /* Cyan */
}
```

### Add/Edit Projects
Edit `components/Projects.tsx` - update the `projects` array with your projects.

### Add/Edit Experience
Edit `components/Experience.tsx` - update the `experiences` array.

---

## Common Issues

### Contact form sends but says "Failed"
- Check if backend is running (`pnpm dev` in /server)
- Check logs in both terminals for errors
- Form data is saved locally even if backend fails

### "Cannot find module" error
- Run `pnpm install` again
- Delete `node_modules` and `.next` folders
- Run `pnpm install` fresh

### Port already in use
- Frontend: Change port in `next.config.mjs`
- Backend: Change PORT in `server/.env`

### MongoDB connection error
- Verify connection string is correct
- Add your IP to MongoDB Atlas whitelist
- Check credentials in connection string

---

## Next Steps

1. **Deploy Frontend to Vercel**
   - Push to GitHub
   - Connect to Vercel
   - Set NEXT_PUBLIC_API_URL env var

2. **Deploy Backend**
   - Use Heroku, Railway, or AWS
   - Set MONGODB_URI and FRONTEND_URL

3. **Connect Your Domain**
   - Update FRONTEND_URL in backend
   - Add domain to CORS whitelist

4. **Add Real Data**
   - Update all components with your info
   - Add your projects
   - Add your experience
   - Update social links in Footer

---

## File Overview

| File | Purpose |
|------|---------|
| `app/page.tsx` | Main portfolio page |
| `components/Hero.tsx` | Landing section |
| `components/About.tsx` | Bio and stats |
| `components/Skills.tsx` | Tech skills |
| `components/Projects.tsx` | Project showcase |
| `components/Experience.tsx` | Work history |
| `components/Contact.tsx` | Contact form |
| `app/globals.css` | Dark theme & animations |
| `lib/api.ts` | Backend API client |
| `server/src/index.ts` | Express server |
| `server/src/models/Message.ts` | MongoDB schema |

---

## Running in Production

### Frontend (Vercel)
```bash
pnpm build
pnpm start
```

### Backend (Node.js Server)
```bash
cd server
pnpm build
pnpm start
```

---

Need help? Check README.md for detailed documentation.
