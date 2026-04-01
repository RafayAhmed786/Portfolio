# Alex Johnson - Full Stack Developer Portfolio

A modern, production-ready MERN stack portfolio website featuring smooth animations, dark theme with neon gradients, and full-stack contact form functionality.

## Features

- **Modern Design**: Dark theme with neon purple, blue, and cyan gradients
- **Smooth Animations**: Framer Motion animations for hero, sections, and interactions
- **Fully Responsive**: Mobile-first design that works on all devices
- **Full Stack Contact Form**: Works with both Next.js fallback and Express backend
- **Database Integration**: MongoDB support for message persistence
- **Scroll Progress Indicator**: Visual feedback of page scroll position
- **Page Loader**: Animated loading screen on page entry
- **Accessibility**: Semantic HTML and proper ARIA attributes

## Project Structure

```
/vercel/share/v0-project/
├── app/
│   ├── api/
│   │   └── contact/route.ts         # Next.js API fallback route
│   ├── globals.css                   # Dark theme & custom animations
│   ├── layout.tsx                    # Root layout
│   └── page.tsx                      # Main portfolio page
├── components/
│   ├── Hero.tsx                      # Hero section with typing effect
│   ├── About.tsx                     # About section with stats
│   ├── Skills.tsx                    # Skills grid
│   ├── Projects.tsx                  # Featured projects
│   ├── Experience.tsx                # Work experience timeline
│   ├── Contact.tsx                   # Contact form
│   ├── Footer.tsx                    # Footer with social links
│   ├── ScrollProgress.tsx            # Scroll indicator
│   └── PageLoader.tsx                # Loading animation
├── lib/
│   ├── api.ts                        # API client for backend communication
│   └── utils.ts                      # Utility functions
├── server/
│   ├── src/
│   │   ├── index.ts                  # Express server entry point
│   │   ├── config/
│   │   │   └── db.ts                 # MongoDB connection
│   │   ├── models/
│   │   │   └── Message.ts            # Message schema
│   │   ├── routes/
│   │   │   └── contact.ts            # Contact API routes
│   │   └── middleware/
│   │       └── validation.ts         # Input validation
│   ├── package.json                  # Server dependencies
│   ├── tsconfig.json                 # TypeScript config
│   └── .env.example                  # Environment variables template
└── package.json                      # Frontend dependencies
```

## Getting Started

### Frontend Setup

1. **Install dependencies:**
   ```bash
   pnpm install
   ```

2. **Set environment variables:**
   Create `.env.local`:
   ```env
   NEXT_PUBLIC_API_URL=http://localhost:5000
   ```

3. **Run development server:**
   ```bash
   pnpm dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) to view the portfolio

### Backend Setup (Optional - for MongoDB persistence)

1. **Navigate to server directory:**
   ```bash
   cd server
   ```

2. **Install dependencies:**
   ```bash
   pnpm install
   ```

3. **Set up environment variables:**
   ```bash
   cp .env.example .env
   ```
   
   Fill in your MongoDB connection string:
   ```env
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/portfolio?retryWrites=true&w=majority
   PORT=5000
   FRONTEND_URL=http://localhost:3000
   ```

4. **Get MongoDB connection string:**
   - Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
   - Create a free account and cluster
   - Copy your connection string

5. **Run the backend server:**
   ```bash
   pnpm dev
   ```

6. The backend will be available at [http://localhost:5000](http://localhost:5000)

## How It Works

### Frontend
- Built with **Next.js 16** and **React 19**
- Styled with **Tailwind CSS** and custom CSS animations
- Animations powered by **Framer Motion**
- Form validation using **React Hook Form** and **Zod**
- Notifications with **Sonner** toast library

### Contact Form Flow
1. User fills out contact form on the portfolio
2. Form is validated client-side with Zod
3. Data is sent to the backend Express API
4. If backend is unavailable, data is stored locally via Next.js API fallback

### Backend
- **Express.js** server with TypeScript
- **MongoDB** database for persistent storage
- **Mongoose** ORM for schema validation
- CORS enabled for frontend communication
- Input validation with **Zod**
- Error handling and logging

### API Endpoints

#### Frontend Fallback (Next.js)
- `POST /api/contact` - Submit contact form (with MongoDB fallback)
- `GET /api/contact` - Get all messages (dev only)

#### Backend (Express)
- `POST /api/contact` - Submit contact form
- `GET /api/contact` - Get all messages
- `GET /api/contact/:id` - Get single message
- `DELETE /api/contact/:id` - Delete a message
- `GET /api/health` - Health check endpoint

## Customization

### Change Portfolio Content
Edit the data in each component:
- **Hero**: Update name and title in `components/Hero.tsx`
- **About**: Update bio and achievements in `components/About.tsx`
- **Projects**: Update project data in `components/Projects.tsx`
- **Experience**: Update work history in `components/Experience.tsx`
- **Contact**: Update contact info in `components/Contact.tsx`

### Modify Colors
Edit CSS variables in `app/globals.css`:
```css
:root {
  --background: #0a0a0a;      /* Dark background */
  --foreground: #f5f5f5;      /* Light text */
  --primary: #a855f7;         /* Purple */
  --secondary: #0ea5e9;       /* Blue */
  --accent: #06b6d4;          /* Cyan */
}
```

### Adjust Animations
Modify Framer Motion variants in each component's `containerVariants` and `itemVariants` objects.

## Deployment

### Deploy Frontend to Vercel
1. Push code to GitHub
2. Connect repository to [Vercel](https://vercel.com)
3. Set environment variables in Vercel dashboard
4. Deploy automatically on push

### Deploy Backend

**Option 1: Heroku** (easy, free tier available)
1. Create Heroku account
2. Deploy server using Heroku CLI
3. Add MongoDB Atlas connection string

**Option 2: AWS/Azure/DigitalOcean**
1. Set up a server instance
2. Install Node.js and MongoDB
3. Deploy backend application

**Option 3: Vercel Serverless Functions**
Convert Express routes to Next.js API routes for serverless deployment

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance

- Optimized images and lazy loading
- Smooth 60fps animations
- Fast page load with Next.js optimization
- Mobile-first responsive design

## Security

- CORS configuration for frontend origin
- Input validation on client and server
- Mongoose schema validation
- No sensitive data in environment variables

## Troubleshooting

### Contact form not sending
- Check if backend server is running on port 5000
- Verify `NEXT_PUBLIC_API_URL` environment variable
- Check browser console for error messages
- Form data will be stored locally if backend is unavailable

### MongoDB connection error
- Verify connection string in `.env`
- Ensure IP whitelist is configured in MongoDB Atlas
- Check MongoDB cluster is running
- Verify database user credentials

### Animations not working
- Ensure Framer Motion is installed: `pnpm install`
- Check browser console for JavaScript errors
- Verify CSS is loading correctly

## Technologies Used

**Frontend:**
- Next.js 16
- React 19
- TypeScript
- Tailwind CSS v4
- Framer Motion
- React Hook Form
- Zod
- Sonner

**Backend:**
- Express.js
- MongoDB
- Mongoose
- TypeScript
- CORS

**Development:**
- Node.js
- pnpm
- ESLint

## License

MIT License - feel free to use this portfolio as a template

## Support

For issues and questions:
1. Check the troubleshooting section above
2. Review component documentation in code
3. Check browser console for error messages
4. Verify environment variables are set correctly

---

Made with ❤️ by Alex Johnson
