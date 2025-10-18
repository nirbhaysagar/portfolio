# Quick Start Guide

## 🚀 Getting Started in 3 Steps

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Start Development Server
```bash
npm run dev
```

### Step 3: Open in Browser
Navigate to `http://localhost:5173` (or the port shown in your terminal)

---

## 📝 Essential Customizations

### 1. Update Your Name (Hero Section)
**File:** `src/components/Hero.jsx`

```jsx
// Line 28 - Change "YOUR NAME"
<span className="hero-name glow">YOUR NAME</span>

// To your actual name
<span className="hero-name glow">John Doe</span>
```

### 2. Update Contact Information
**File:** `src/components/Contact.jsx`

```jsx
// Lines 33-42 - Update contact details
const contactInfo = [
  {
    icon: '📧',
    label: 'EMAIL',
    value: 'your.email@example.com',  // ← Change this
    link: 'mailto:your.email@example.com'
  },
  {
    icon: '📱',
    label: 'PHONE',
    value: '+1 (555) 123-4567',  // ← Change this
    link: 'tel:+15551234567'
  },
  {
    icon: '📍',
    label: 'LOCATION',
    value: 'Your City, Country',  // ← Change this
    link: '#'
  }
]
```

### 3. Add Your Social Media Links
**File:** `src/components/Contact.jsx`

```jsx
// Lines 46-61 - Update social links
const socialLinks = [
  {
    name: 'GitHub',
    icon: '💻',
    url: 'https://github.com/yourusername'  // ← Add your links
  },
  {
    name: 'LinkedIn',
    icon: '💼',
    url: 'https://linkedin.com/in/yourusername'
  },
  // Add more as needed
]
```

### 4. Update Skills
**File:** `src/components/Skills.jsx`

```jsx
// Lines 6-41 - Modify skill categories and levels
const skillCategories = [
  {
    title: 'FRONTEND',
    skills: [
      { name: 'React', level: 90 },      // ← Adjust levels (0-100)
      { name: 'JavaScript', level: 95 },
      { name: 'TypeScript', level: 85 },
      // Add or remove skills
    ]
  },
  // Add more categories
]
```

### 5. Add Your Projects
**File:** `src/components/Projects.jsx`

```jsx
// Lines 7-38 - Replace with your projects
const projects = [
  {
    id: 1,
    title: 'Your Project Name',
    description: 'Description of your project...',
    tech: ['React', 'Node.js', 'PostgreSQL'],
    image: '🛒',  // ← Change emoji
    liveUrl: 'https://your-project.com',
    githubUrl: 'https://github.com/yourusername/project',
    category: 'Full Stack'
  },
  // Add more projects
]
```

### 6. Update Work Experience
**File:** `src/components/Experience.jsx`

```jsx
// Lines 6-53 - Add your work history
const experiences = [
  {
    id: 1,
    year: '2024',
    title: 'Your Job Title',
    company: 'Company Name',
    description: 'What you did...',
    achievements: [
      'Achievement 1',
      'Achievement 2',
      'Achievement 3'
    ]
  },
  // Add more experiences
]
```

### 7. Update About Section
**File:** `src/components/About.jsx`

```jsx
// Lines 18-22 - Update description
<p className="about-description">
  Your personal description here...
</p>

// Lines 25-35 - Update statistics
<div className="about-stats">
  <div className="stat-item">
    <div className="stat-number">50+</div>  {/* ← Your number */}
    <div className="stat-label pixel-text">PROJECTS</div>
  </div>
  // Update other stats
</div>
```

---

## 🎨 Customize Colors

**File:** `src/index.css`

```css
:root {
  --bg-primary: #0a0a0a;        /* Main background */
  --bg-secondary: #1a1a1a;      /* Secondary background */
  --accent-teal: #00ffff;       /* Primary accent (cyan) */
  --accent-cyan: #00e5ff;       /* Secondary accent */
  --text-primary: #ffffff;      /* Main text */
  --text-secondary: #b0b0b0;    /* Secondary text */
  --border-color: #00ffff33;    /* Border color */
  --glow-color: #00ffff88;      /* Glow effect */
}
```

---

## 🖼️ Add Your Profile Image

1. Add your image to the `public/` folder
2. Update `src/components/Hero.jsx`:

```jsx
// Lines 57-61
<div className="portrait-placeholder">
  <img 
    src="/your-image.jpg" 
    alt="Your Name" 
    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
  />
</div>
```

---

## 📦 Build for Production

```bash
# Build the project
npm run build

# Preview the production build
npm run preview
```

The built files will be in the `dist/` folder.

---

## 🌐 Deploy Your Portfolio

### Option 1: Vercel (Recommended)
1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel`
3. Follow the prompts

### Option 2: Netlify
1. Build: `npm run build`
2. Drag and drop the `dist` folder to [Netlify](https://netlify.com)

### Option 3: GitHub Pages
1. Install: `npm install --save-dev gh-pages`
2. Add to `package.json` scripts:
   ```json
   "predeploy": "npm run build",
   "deploy": "gh-pages -d dist"
   ```
3. Run: `npm run deploy`

---

## 🔧 Form Submission Setup

The contact form currently shows an alert. To make it functional:

### Using EmailJS (Free)
1. Sign up at [EmailJS](https://www.emailjs.com/)
2. Install: `npm install emailjs-com`
3. Update `src/components/Contact.jsx`:

```jsx
import emailjs from 'emailjs-com'

const handleSubmit = async (e) => {
  e.preventDefault()
  try {
    await emailjs.sendForm(
      'YOUR_SERVICE_ID',
      'YOUR_TEMPLATE_ID',
      e.target,
      'YOUR_USER_ID'
    )
    alert('Message sent successfully!')
    setFormData({ name: '', email: '', subject: '', message: '' })
  } catch (error) {
    alert('Failed to send message')
  }
}
```

---

## 📱 Test Responsiveness

Your portfolio is fully responsive. Test it at different screen sizes:
- Desktop: 1200px+
- Tablet: 768px - 1199px
- Mobile: Below 768px
- Small Mobile: Below 480px

---

## 🎯 Key Features

✅ **Smooth Scrolling Navigation** - Click nav items to scroll to sections  
✅ **Animated Sections** - Fade-in animations on scroll  
✅ **Interactive Project Cards** - Hover effects with overlay  
✅ **Animated Skill Bars** - Progress bars animate on scroll  
✅ **Timeline Experience** - Visual timeline of work history  
✅ **Contact Form** - Ready for integration with backend  
✅ **Responsive Design** - Works on all devices  
✅ **Blade Runner Aesthetic** - Futuristic cyberpunk theme  

---

## 🆘 Troubleshooting

### Port Already in Use
```bash
# Kill the process on port 5173 (or your port)
# Windows:
netstat -ano | findstr :5173
taskkill /PID <PID> /F

# Mac/Linux:
lsof -ti:5173 | xargs kill -9
```

### Dependencies Not Installing
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Build Errors
```bash
# Update dependencies
npm update
npm run build
```

---

## 📚 Learn More

- [React Documentation](https://react.dev)
- [Vite Documentation](https://vitejs.dev)
- [Framer Motion](https://www.framer.com/motion/)

---

**Happy Coding! 🚀**

